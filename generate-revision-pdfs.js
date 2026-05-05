#!/usr/bin/env node
'use strict';
const fs      = require('fs');
const path    = require('path');
const vm      = require('vm');
const sharp   = require('sharp');
const PDFDoc  = require('pdfkit');
const DIAGRAMS = require('./revision-diagrams');

// ─── Colors ───────────────────────────────────────────────────────────────────
const NV = '#1e3a5f';  // navy
const AM = '#d97706';  // amber
const GN = '#059669';  // green
const RD = '#dc2626';  // red
const PU = '#7c3aed';  // purple
const DK = '#111827';  // dark text
const MD = '#374151';  // mid text
const MU = '#6b7280';  // muted
const BG = '#f8fafc';  // light bg for boxes
const LN = '#e2e8f0';  // border lines

// ─── Parse TS theme file ─────────────────────────────────────────────────────
function parseTheme(file) {
  let c = fs.readFileSync(file, 'utf8');
  c = c.replace(/import type[^\n]+\n/, '');
  c = c.replace(/export const \w+:\s*\w+(?:\[\])?\s*=/, 'module.exports =');
  const ctx = { module: { exports: [] }, require };
  try { vm.runInNewContext(c, ctx); } catch(e) { console.error('Parse error', file, e.message); }
  return ctx.module.exports || [];
}

// ─── SVG → PNG buffer ────────────────────────────────────────────────────────
async function svgToPng(svgStr, w = 480, h = 360) {
  const buf = Buffer.from(svgStr, 'utf8');
  return sharp(buf).resize(w * 2, h * 2).png().toBuffer();
}

// ─── Diagram PNG cache ───────────────────────────────────────────────────────
const DIAGRAM_CACHE = {};
async function getDiagramPng(id) {
  if (DIAGRAM_CACHE[id]) return DIAGRAM_CACHE[id];
  const fn = DIAGRAMS[id];
  if (!fn) return null;
  const svg = fn();
  const buf = await svgToPng(svg, 480, 360);
  DIAGRAM_CACHE[id] = buf;
  return buf;
}

// ─── Layout helpers ──────────────────────────────────────────────────────────
const ML = 52, MR = 52, MT = 50, MB = 50;
function pageW(doc) { return doc.page.width - ML - MR; }
function remaining(doc) { return doc.page.height - MB - doc.y; }

function needRoom(doc, px) {
  if (remaining(doc) < px) doc.addPage();
}

function hRule(doc, color = LN, w = 0.5) {
  doc.moveTo(ML, doc.y)
     .lineTo(doc.page.width - MR, doc.y)
     .strokeColor(color).lineWidth(w).stroke();
}

function sectionTitle(doc, text, color = NV) {
  needRoom(doc, 40);
  doc.moveDown(0.5);
  doc.fontSize(8).font('Helvetica-Bold')
     .fillColor(color)
     .text(text.toUpperCase(), ML, doc.y, { characterSpacing: 1.2 });
  hRule(doc, color, 0.75);
  doc.moveDown(0.25);
}

function bullet(doc, text, color = MU, indent = 12) {
  needRoom(doc, 22);
  const W = pageW(doc) - indent;
  const yStart = doc.y;
  doc.fontSize(9.5).font('Helvetica').fillColor(color)
     .text('•', ML, yStart, { width: indent });
  doc.fontSize(9.5).font('Helvetica').fillColor(MD)
     .text(text, ML + indent, yStart, { width: W });
  doc.moveDown(0.15);
}

function numberedItem(doc, n, text) {
  needRoom(doc, 22);
  const W = pageW(doc) - 18;
  const yStart = doc.y;
  doc.fontSize(9.5).font('Helvetica-Bold').fillColor(NV)
     .text(`${n}.`, ML, yStart, { width: 16 });
  doc.fontSize(9.5).font('Helvetica').fillColor(MD)
     .text(text, ML + 18, yStart, { width: W });
  doc.moveDown(0.15);
}

function coloredBox(doc, text, bgHex, borderHex, labelText = null, labelColor = null) {
  needRoom(doc, 50);
  const W = pageW(doc);
  doc.save();
  // Measure height
  const labelH = labelText ? 14 : 0;
  doc.fontSize(9.5).font('Helvetica');
  const textH = doc.heightOfString(text, { width: W - 24 });
  const boxH  = textH + labelH + 18;
  const yTop  = doc.y;
  // Background
  doc.roundedRect(ML, yTop, W, boxH, 4).fillColor(bgHex).fill();
  // Left accent bar
  doc.rect(ML, yTop, 3, boxH).fillColor(borderHex).fill();
  // Label
  if (labelText) {
    doc.fontSize(7.5).font('Helvetica-Bold').fillColor(labelColor || borderHex)
       .text(labelText.toUpperCase(), ML + 10, yTop + 7, { characterSpacing: 0.8 });
  }
  // Body
  doc.fontSize(9.5).font('Helvetica').fillColor(DK)
     .text(text, ML + 10, yTop + labelH + 9, { width: W - 24 });
  doc.y = yTop + boxH + 6;
  doc.restore();
}

function keyTermsTable(doc, terms) {
  const W = pageW(doc);
  const colT = Math.round(W * 0.3);
  const colD = W - colT - 8;
  // Header
  needRoom(doc, 24);
  const hY = doc.y;
  doc.rect(ML, hY, W, 18).fillColor(NV).fill();
  doc.fontSize(8).font('Helvetica-Bold').fillColor('#fff')
     .text('TERM', ML + 6, hY + 5, { width: colT - 6 });
  doc.fontSize(8).font('Helvetica-Bold').fillColor('#fff')
     .text('DEFINITION', ML + colT + 4, hY + 5, { width: colD });
  doc.y = hY + 18;

  terms.forEach((kt, i) => {
    needRoom(doc, 20);
    const rowY = doc.y;
    doc.fontSize(9).font('Helvetica');
    const h = Math.max(doc.heightOfString(kt.definition, { width: colD - 4 }) + 8, 20);
    const bg = i % 2 === 0 ? '#f8fafc' : '#fff';
    doc.rect(ML, rowY, W, h).fillColor(bg).fill();
    doc.moveTo(ML, rowY).lineTo(ML + W, rowY).strokeColor(LN).lineWidth(0.4).stroke();
    doc.fillColor(NV).font('Helvetica-Bold').fontSize(9)
       .text(kt.term, ML + 6, rowY + 4, { width: colT - 6 });
    doc.fillColor(MD).font('Helvetica').fontSize(9)
       .text(kt.definition, ML + colT + 4, rowY + 4, { width: colD - 4 });
    doc.y = rowY + h;
  });
  doc.moveDown(0.4);
}

// ─── Cover page ───────────────────────────────────────────────────────────────
function drawCover(doc, num, title, subtitle, count) {
  const W = doc.page.width, H = doc.page.height;
  doc.rect(0, 0, W, H).fillColor(NV).fill();
  doc.rect(0, H * 0.58, W, 5).fillColor(AM).fill();
  doc.rect(0, H * 0.585, W, H * 0.415).fillColor('#162d4a').fill();

  // Big E
  doc.fillColor('rgba(255,255,255,0.07)').circle(W / 2, H * 0.28, 72).fill();
  doc.fillColor('#fff').font('Helvetica-Bold').fontSize(56)
     .text('E', W / 2 - 18, H * 0.28 - 35);

  doc.fillColor(AM).font('Helvetica-Bold').fontSize(12)
     .text(`THEME ${num}`, 0, H * 0.42, { align: 'center', characterSpacing: 4 });

  doc.fillColor('#fff').font('Helvetica-Bold').fontSize(30)
     .text(title, 70, H * 0.48, { align: 'center', width: W - 140 });

  doc.fillColor('rgba(255,255,255,0.6)').font('Helvetica').fontSize(14)
     .text(subtitle, 70, H * 0.545, { align: 'center', width: W - 140 });

  doc.fillColor('rgba(255,255,255,0.4)').font('Helvetica').fontSize(10)
     .text(`${count} topics covered  ·  Edexcel A Level Economics 9EC0`, 0, H * 0.63, { align: 'center' });

  doc.fillColor('rgba(255,255,255,0.25)').font('Helvetica').fontSize(8.5)
     .text('Economics Examiner  ·  For revision and practice only. Not affiliated with Pearson or Edexcel.', 0, H - 50, { align: 'center' });
}

// ─── Table of contents ────────────────────────────────────────────────────────
function drawTOC(doc, topics) {
  doc.addPage();
  doc.fontSize(22).font('Helvetica-Bold').fillColor(NV).text('Contents', ML, MT);
  doc.moveDown(0.3);
  hRule(doc, NV, 1);
  doc.moveDown(0.5);

  topics.forEach((t, i) => {
    needRoom(doc, 18);
    const high = t.examFrequency >= 4;
    doc.fontSize(9.5)
       .font(high ? 'Helvetica-Bold' : 'Helvetica')
       .fillColor(high ? NV : MD)
       .text(`${i + 1}.  ${t.title}`, ML, doc.y, { width: pageW(doc) - 50, continued: true });
    if (high) doc.fillColor(AM).text('  ★', { continued: false });
    else doc.text('', { continued: false });
    doc.y += 1;
  });
  doc.moveDown(0.5);
  doc.fontSize(8.5).fillColor(MU)
     .text('★ = high exam frequency (4–5/5)', ML);
}

// ─── Single topic ─────────────────────────────────────────────────────────────
async function drawTopic(doc, topic, n, total) {
  doc.addPage();

  // ── Header ──
  const HH = 52;
  doc.rect(0, 0, doc.page.width, HH).fillColor(NV).fill();
  doc.fillColor('#fff').font('Helvetica-Bold').fontSize(17)
     .text(topic.title, ML, 14, { width: doc.page.width - ML - MR - 90 });
  doc.fillColor('rgba(255,255,255,0.45)').font('Helvetica').fontSize(8.5)
     .text(`${n} / ${total}`, doc.page.width - MR - 50, 20, { width: 50, align: 'right' });
  doc.y = HH + 10;

  // ── Meta ──
  const freq = topic.examFrequency || 1;
  const stars = '★'.repeat(Math.min(5, freq)) + '☆'.repeat(Math.max(0, 5 - freq));
  doc.fontSize(9).font('Helvetica-Bold').fillColor(AM)
     .text(`${stars}  Exam frequency: ${freq}/5`, ML, doc.y, { continued: true });
  if (topic.id === 't3_monopsony') {
    doc.fillColor(RD).text('   ⚡ PREDICTED 2025/26', { continued: false });
  } else doc.text('', { continued: false });
  doc.fontSize(8.5).font('Helvetica').fillColor(MU)
     .text(`${topic.theme}  ·  ${(topic.papers || []).join(' · ')}`, ML);
  doc.moveDown(0.4);

  // ── Key Terms ──
  if (topic.keyTerms?.length) {
    sectionTitle(doc, 'Key Terms & Definitions');
    keyTermsTable(doc, topic.keyTerms);
  }

  // ── Core Chain ──
  if (topic.coreChain) {
    sectionTitle(doc, 'Core Analysis Chain');
    coloredBox(doc, topic.coreChain, '#eff6ff', NV, 'Follow this chain — show every link for Level 3/4', NV);
    doc.moveDown(0.3);
  }

  // ── Diagrams ──
  if (topic.diagramIds?.length) {
    const diags = topic.diagramIds.filter(id => DIAGRAMS[id]);
    if (diags.length) {
      sectionTitle(doc, 'Diagrams');
      for (const id of diags) {
        const png = await getDiagramPng(id);
        if (!png) continue;
        needRoom(doc, 220);
        const W = pageW(doc);
        const H = Math.round(W * 0.75);
        doc.image(png, ML, doc.y, { width: W, height: H });
        doc.y += H + 6;
        doc.fontSize(8).fillColor(MU).font('Helvetica-Oblique')
           .text(id.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()), ML, doc.y, { align: 'center', width: W });
        doc.moveDown(0.4);
      }
    }
  }

  // ── Evaluation Points ──
  if (topic.evaluationPoints?.length) {
    sectionTitle(doc, 'Evaluation Points', GN);
    topic.evaluationPoints.forEach((p, i) => numberedItem(doc, i + 1, p));
    doc.moveDown(0.3);
  }

  // ── A* Approach ──
  if (topic.aStarApproach) {
    sectionTitle(doc, 'A* Approach', AM);
    coloredBox(doc, topic.aStarApproach, '#fffbeb', AM, 'What top candidates do differently', AM);
    doc.moveDown(0.3);
  }

  // ── Exam Traps ──
  if (topic.examTraps?.length) {
    sectionTitle(doc, 'Exam Traps', RD);
    topic.examTraps.forEach(t => {
      coloredBox(doc, t, '#fef2f2', RD);
      doc.moveDown(0.15);
    });
    doc.moveDown(0.2);
  }

  // ── Common Mistakes ──
  if (topic.commonMistakes?.length) {
    sectionTitle(doc, 'Common Mistakes', RD);
    topic.commonMistakes.forEach(m => bullet(doc, m, RD));
    doc.moveDown(0.3);
  }

  // ── Real-World Examples ──
  if (topic.realWorldExamples?.length) {
    sectionTitle(doc, 'Real-World Examples', GN);
    topic.realWorldExamples.forEach(e => bullet(doc, e, GN));
    doc.moveDown(0.3);
  }

  // ── Paper 3 Synoptic Links ──
  if (topic.synopticLinks?.length) {
    sectionTitle(doc, 'Paper 3 Synoptic Links', PU);
    topic.synopticLinks.forEach(l => bullet(doc, l, PU));
    doc.moveDown(0.3);
  }

  // ── How Examiners Ask This ──
  if (topic.howExaminersAskThis?.length) {
    sectionTitle(doc, 'How Examiners Ask This');
    topic.howExaminersAskThis.forEach(q => {
      needRoom(doc, 18);
      doc.fontSize(9.5).font('Helvetica-Oblique').fillColor('#475569')
         .text(q, ML + 8, doc.y, { width: pageW(doc) - 8 });
      doc.moveDown(0.2);
    });
    doc.moveDown(0.2);
  }

  // ── Likely Essay Angles ──
  if (topic.likelyAngles?.length) {
    sectionTitle(doc, 'Likely Essay Question Angles', AM);
    topic.likelyAngles.forEach(a => {
      needRoom(doc, 18);
      doc.fontSize(9.5).font('Helvetica-Bold').fillColor(AM).text('?', ML, doc.y, { width: 12 });
      const y0 = doc.y - 10;
      doc.fontSize(9.5).font('Helvetica-Oblique').fillColor(MD)
         .text(a, ML + 14, y0, { width: pageW(doc) - 14 });
      doc.moveDown(0.2);
    });
  }
}

// ─── Footers ──────────────────────────────────────────────────────────────────
function addFooters(doc, themeNum, title) {
  const range = doc.bufferedPageRange();
  for (let i = range.start + 1; i < range.start + range.count; i++) {
    doc.switchToPage(i);
    const H = doc.page.height, W = doc.page.width;
    doc.moveTo(ML, H - 36).lineTo(W - MR, H - 36)
       .strokeColor(LN).lineWidth(0.5).stroke();
    doc.fontSize(7.5).font('Helvetica').fillColor('#94a3b8')
       .text(`Theme ${themeNum}: ${title}  ·  Edexcel 9EC0  ·  Economics Examiner`, ML, H - 28, { width: W - ML - MR - 30 });
    doc.fontSize(7.5).font('Helvetica').fillColor('#94a3b8')
       .text(String(i), W - MR - 24, H - 28, { width: 24, align: 'right' });
  }
}

// ─── Main ─────────────────────────────────────────────────────────────────────
const BASE = path.join(__dirname, 'src', 'lib', 'revision', 'content');
const OUT  = path.join(__dirname, 'revision-pdfs');
fs.mkdirSync(OUT, { recursive: true });

const THEMES = [
  { file: 'theme1.ts', num: 1, title: 'Introduction to Markets',  subtitle: 'Market Failure & Government Intervention'   },
  { file: 'theme2.ts', num: 2, title: 'The UK Economy',           subtitle: 'Performance, Policies & Macroeconomics'     },
  { file: 'theme3.ts', num: 3, title: 'Business Behaviour',       subtitle: 'Labour Market & Market Structures'          },
  { file: 'theme4.ts', num: 4, title: 'A Global Perspective',     subtitle: 'Trade, Development & the Global Economy'    },
];

(async () => {
  for (const { file, num, title, subtitle } of THEMES) {
    const topics = parseTheme(path.join(BASE, file));
    if (!topics.length) { console.error(`No topics: ${file}`); continue; }

    const outPath = path.join(OUT, `Theme-${num}-${title.replace(/\s+/g, '-')}.pdf`);
    const doc = new PDFDoc({
      size: 'A4',
      margins: { top: MT, bottom: MB, left: ML, right: MR },
      autoFirstPage: false,
      bufferPages: true,
      info: {
        Title:   `Theme ${num}: ${title} — Edexcel 9EC0`,
        Author:  'Economics Examiner',
        Subject: 'Edexcel A Level Economics Revision Notes',
      },
    });

    const stream = fs.createWriteStream(outPath);
    doc.pipe(stream);

    // Cover
    doc.addPage();
    drawCover(doc, num, title, subtitle, topics.length);

    // TOC
    drawTOC(doc, topics);

    // Topics
    for (let i = 0; i < topics.length; i++) {
      await drawTopic(doc, topics[i], i + 1, topics.length);
    }

    // Footers
    addFooters(doc, num, title);

    doc.end();
    await new Promise((res, rej) => {
      stream.on('finish', () => {
        const size = (fs.statSync(outPath).size / 1024).toFixed(0);
        console.log(`✓  Theme ${num}  (${topics.length} topics, ${size} KB)  →  ${outPath}`);
        res();
      });
      stream.on('error', rej);
    });
  }
  console.log('\nAll done. PDFs saved to revision-pdfs/');
})();
