'use strict';
// Light-mode SVG diagrams for print — white bg, dark text, colour curves
// Each function returns an SVG string at 480×380 unless noted.

const NV = '#1e3a5f'; // navy
const BL = '#2563eb'; // blue
const RD = '#dc2626'; // red
const GN = '#059669'; // green
const AM = '#d97706'; // amber
const PU = '#7c3aed'; // purple
const GY = '#6b7280'; // grey
const LG = '#e5e7eb'; // light grey (gridlines)
const TK = '#111827'; // text dark

function axes(W, H, ox, oy, xLabel, yLabel) {
  return `
    <line x1="${ox}" y1="20" x2="${ox}" y2="${oy}" stroke="${TK}" stroke-width="1.5"/>
    <line x1="${ox}" y1="${oy}" x2="${W-10}" y2="${oy}" stroke="${TK}" stroke-width="1.5"/>
    <text x="${ox-10}" y="${H/2}" fill="${TK}" font-size="11" font-family="Arial,sans-serif"
          transform="rotate(-90,${ox-10},${H/2})" text-anchor="middle">${yLabel}</text>
    <text x="${W/2+20}" y="${oy+22}" fill="${TK}" font-size="11" font-family="Arial,sans-serif" text-anchor="middle">${xLabel}</text>
  `;
}

function dash(x1,y1,x2,y2) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${GY}" stroke-width="1" stroke-dasharray="4,3"/>`;
}

function label(x,y,txt,color=TK,size=10,anchor='middle') {
  return `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-family="Arial,sans-serif" text-anchor="${anchor}">${txt}</text>`;
}

function dot(x,y) { return `<circle cx="${x}" cy="${y}" r="4" fill="${TK}"/>` }

function wrap(W, H, inner, title='') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="background:#fff;font-family:Arial,sans-serif">
  <rect width="${W}" height="${H}" fill="#fff"/>
  ${title ? `<text x="${W/2}" y="16" fill="${NV}" font-size="11" font-weight="bold" font-family="Arial,sans-serif" text-anchor="middle">${title}</text>` : ''}
  ${inner}
  </svg>`;
}

// ─── Supply & Demand ──────────────────────────────────────────────────────────
function supplyDemand() {
  const W=420,H=360,ox=55,oy=H-45;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Quantity (Q)','Price (P)')}
    <line x1="${ox+20}" y1="40" x2="${W-30}" y2="${oy-20}" stroke="${BL}" stroke-width="2"/>
    ${label(W-28,oy-14,'D',BL,11,'start')}
    <line x1="${ox+20}" y1="${oy-20}" x2="${W-30}" y2="40" stroke="${RD}" stroke-width="2"/>
    ${label(W-28,44,'S',RD,11,'start')}
    ${dot((ox+W-30)/2,(oy-20+40)/2+10)}
    ${dash(ox,(oy-20+40)/2+10,(ox+W-30)/2,(oy-20+40)/2+10)}
    ${dash((ox+W-30)/2,(oy-20+40)/2+10,(ox+W-30)/2,oy)}
    ${label(ox-4,(oy-20+40)/2+14,'P*',TK,10,'end')}
    ${label((ox+W-30)/2,oy+14,'Q*',TK,10,'middle')}
  `,'Supply and Demand');
}

// ─── Negative Externality ─────────────────────────────────────────────────────
function negExternality() {
  const W=440,H=360,ox=55,oy=H-45;
  const Q1x=280,Q1y=155,Q2x=220,MSCy=105;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Quantity (Q)','Price / Cost')}
    <line x1="${ox+20}" y1="40" x2="${W-30}" y2="${oy-20}" stroke="${BL}" stroke-width="2"/>
    ${label(W-28,oy-14,'D=MPB',BL,10,'start')}
    <line x1="${ox+20}" y1="${oy-20}" x2="${W-30}" y2="55" stroke="${RD}" stroke-width="1.5"/>
    ${label(W-28,58,'MPC',RD,10,'start')}
    <line x1="${ox+20}" y1="${oy-40}" x2="${W-30}" y2="30" stroke="${GN}" stroke-width="2" stroke-dasharray="6,3"/>
    ${label(W-28,33,'MSC',GN,10,'start')}
    <polygon points="${Q2x},${oy} ${Q2x},${MSCy} ${Q1x},${Q1y}" fill="rgba(220,38,38,0.12)" stroke="${RD}" stroke-width="1"/>
    ${dot(Q1x,Q1y)} ${dot(Q2x,MSCy)}
    ${dash(ox,Q1y,Q1x,Q1y)} ${dash(Q1x,Q1y,Q1x,oy)}
    ${dash(ox,MSCy,Q2x,MSCy)} ${dash(Q2x,MSCy,Q2x,oy)}
    ${label(ox-4,Q1y+4,'Pm',TK,10,'end')}
    ${label(ox-4,MSCy+4,'P*',GN,10,'end')}
    ${label(Q1x,oy+14,'Qm',TK,10,'middle')}
    ${label(Q2x,oy+14,'Q*',GN,10,'middle')}
    ${label((Q1x+Q2x)/2+8,Q1y-8,'DWL',RD,9,'middle')}
  `,'Negative Externality (Production)');
}

// ─── Positive Externality ─────────────────────────────────────────────────────
function posExternality() {
  const W=440,H=360,ox=55,oy=H-45;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Quantity (Q)','Price / Benefit')}
    <line x1="${ox+20}" y1="${oy-20}" x2="${W-30}" y2="55" stroke="${RD}" stroke-width="2"/>
    ${label(W-28,58,'S=MPC',RD,10,'start')}
    <line x1="${ox+20}" y1="40" x2="${W-30}" y2="${oy-20}" stroke="${BL}" stroke-width="1.5"/>
    ${label(W-28,oy-14,'MPB',BL,10,'start')}
    <line x1="${ox+20}" y1="20" x2="${W-30}" y2="${oy-40}" stroke="${GN}" stroke-width="2" stroke-dasharray="6,3"/>
    ${label(W-28,oy-36,'MSB',GN,10,'start')}
    ${dot(255,180)} ${dot(310,155)}
    ${dash(ox,180,255,180)} ${dash(255,180,255,oy)}
    ${dash(ox,155,310,155)} ${dash(310,155,310,oy)}
    ${label(ox-4,184,'Pm',TK,10,'end')}
    ${label(ox-4,159,'P*',GN,10,'end')}
    ${label(255,oy+14,'Qm',TK,10,'middle')}
    ${label(310,oy+14,'Q*',GN,10,'middle')}
    <polygon points="${255},${oy} ${255},${180} ${310},${155} ${310},${oy}" fill="rgba(5,150,105,0.12)" stroke="${GN}" stroke-width="1"/>
    ${label(285,175,'DWL',GN,9,'middle')}
  `,'Positive Externality (Consumption)');
}

// ─── AD/AS ────────────────────────────────────────────────────────────────────
function adAs() {
  const W=480,H=380,ox=60,oy=H-50;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Real GDP (Y)','Price Level')}
    <line x1="295" y1="25" x2="295" y2="${oy}" stroke="${GN}" stroke-width="2" stroke-dasharray="7,3"/>
    ${label(300,38,'LRAS',GN,11,'start')}
    <path d="M ${ox+20} ${oy-70} Q 200 ${oy-100} 370 75" fill="none" stroke="${AM}" stroke-width="2"/>
    ${label(355,70,'SRAS',AM,11,'start')}
    <path d="M ${ox+30} 75 Q 210 ${oy-120} 390 ${oy-70}" fill="none" stroke="${BL}" stroke-width="2"/>
    ${label(375,oy-62,'AD',BL,11,'start')}
    ${dot(240,205)}
    ${dash(ox,205,240,205)} ${dash(240,205,240,oy)}
    ${label(ox-4,209,'P*',TK,10,'end')}
    ${label(240,oy+14,'Y*',TK,10,'middle')}
    ${label(297,oy+14,'Yfe',GN,10,'start')}
  `,'Aggregate Demand / Aggregate Supply');
}

// ─── Monopoly ────────────────────────────────────────────────────────────────
function monopoly() {
  const W=460,H=380,ox=55,oy=H-45;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Quantity (Q)','Price / Cost (£)')}
    <line x1="${ox+20}" y1="35" x2="${W-30}" y2="${oy-15}" stroke="${BL}" stroke-width="2"/>
    ${label(W-28,oy-10,'AR=D',BL,10,'start')}
    <line x1="${ox+20}" y1="35" x2="${(W-30+ox+20)/2}" y2="${oy-15}" stroke="${PU}" stroke-width="1.5"/>
    ${label((W-30+ox+20)/2+4,oy-10,'MR',PU,10,'start')}
    <path d="M ${ox+20} ${oy-30} Q 180 ${oy-80} 220 130 Q 260 80 ${W-40} 60" fill="none" stroke="${RD}" stroke-width="2"/>
    ${label(W-36,58,'MC',RD,10,'start')}
    <path d="M ${ox+20} ${oy-10} Q 180 ${oy-40} 280 100 Q 350 70 ${W-40} 50" fill="none" stroke="${AM}" stroke-width="1.5" stroke-dasharray="5,3"/>
    ${label(W-36,48,'AC',AM,10,'start')}
    ${dot(215,148)}
    ${dash(ox,100,215,100)} ${dash(215,100,215,oy)}
    ${dash(ox,148,215,148)}
    ${label(ox-4,104,'Pm',NV,10,'end')}
    ${label(ox-4,152,'AC',AM,10,'end')}
    ${label(215,oy+14,'Qm',TK,10,'middle')}
    <rect x="${ox}" y="100" width="${215-ox}" height="48" fill="rgba(30,58,95,0.10)" stroke="${NV}" stroke-width="0.5"/>
    ${label((215+ox)/2,128,'Supernormal profit',NV,9,'middle')}
  `,'Monopoly');
}

// ─── Monopsony Labour Market ──────────────────────────────────────────────────
function monopsony() {
  const W=500,H=390,ox=60,oy=H-50;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Quantity of Labour','Wage / Cost / MRP (£)')}
    <line x1="${ox+20}" y1="${oy-15}" x2="${W-50}" y2="70" stroke="${BL}" stroke-width="2"/>
    ${label(W-46,65,'ACL=S',BL,10,'start')}
    <line x1="${ox+20}" y1="${oy-15}" x2="${(W-50+ox+20)/2}" y2="70" stroke="${RD}" stroke-width="2"/>
    ${label((W-50+ox+20)/2+4,65,'MCL',RD,10,'start')}
    <line x1="${ox+20}" y1="65" x2="${W-50}" y2="${oy-15}" stroke="${GN}" stroke-width="2"/>
    ${label(W-46,oy-12,'MRP',GN,10,'start')}
    ${dot(215,210)}
    ${dash(ox,210,215,210)} ${dash(215,210,215,oy)}
    ${dash(ox,260,215,260)}
    ${label(ox-4,214,'MCL=MRP',RD,9,'end')}
    ${label(ox-4,264,'W_mono',RD,10,'end')}
    ${label(215,oy+14,'Q_mono',TK,10,'middle')}
    <circle cx="290" cy="168" r="3.5" fill="${GN}" stroke="${GN}"/>
    ${dash(ox,168,290,168)} ${dash(290,168,290,oy)}
    ${label(ox-4,172,'W_comp',GN,10,'end')}
    ${label(290,oy+14,'Q_comp',GN,10,'middle')}
    <polygon points="${215},${oy} ${215},${210} ${290},${168} ${290},${oy}" fill="rgba(220,38,38,0.10)" stroke="${RD}" stroke-width="0.5"/>
    ${label(255,270,'Exploitation gap',RD,8,'middle')}
    ${label(255,oy-10,'DWL',RD,8,'middle')}
  `,'Monopsony Labour Market');
}

// ─── Competitive Labour Market ────────────────────────────────────────────────
function labourCompetitive() {
  const W=440,H=360,ox=55,oy=H-45;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Quantity of Labour','Wage Rate (£)')}
    <line x1="${ox+20}" y1="${oy-20}" x2="${W-30}" y2="50" stroke="${BL}" stroke-width="2"/>
    ${label(W-28,48,'S=ACL=MCL',BL,10,'start')}
    <line x1="${ox+20}" y1="50" x2="${W-30}" y2="${oy-20}" stroke="${GN}" stroke-width="2"/>
    ${label(W-28,oy-14,'D=MRP',GN,10,'start')}
    ${dot((ox+W-30)/2,165)}
    ${dash(ox,165,(ox+W-30)/2,165)} ${dash((ox+W-30)/2,165,(ox+W-30)/2,oy)}
    ${label(ox-4,169,'W*',TK,10,'end')}
    ${label((ox+W-30)/2,oy+14,'Q*',TK,10,'middle')}
  `,'Competitive Labour Market');
}

// ─── Minimum Wage ─────────────────────────────────────────────────────────────
function minWage() {
  const W=440,H=360,ox=55,oy=H-45;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Quantity of Labour','Wage Rate (£)')}
    <line x1="${ox+20}" y1="${oy-20}" x2="${W-30}" y2="50" stroke="${BL}" stroke-width="2"/>
    ${label(W-28,48,'S',BL,10,'start')}
    <line x1="${ox+20}" y1="50" x2="${W-30}" y2="${oy-20}" stroke="${GN}" stroke-width="2"/>
    ${label(W-28,oy-14,'D=MRP',GN,10,'start')}
    ${dot(230,175)}
    ${dash(ox,175,230,175)} ${dash(230,175,230,oy)}
    ${label(230,oy+14,'Q*',TK,10,'middle')}
    <line x1="${ox}" y1="130" x2="${W-10}" y2="130" stroke="${RD}" stroke-width="2" stroke-dasharray="7,3"/>
    ${label(W-8,128,'NMW',RD,10,'start')}
    ${dash(ox,130,ox,130)}
    ${dot(195,130)} ${dot(285,130)}
    ${dash(195,130,195,oy)} ${dash(285,130,285,oy)}
    ${label(195,oy+14,'Qd',RD,10,'middle')}
    ${label(285,oy+14,'Qs',BL,10,'middle')}
    ${label((195+285)/2,118,'Unemployment',RD,9,'middle')}
    <line x1="195" y1="130" x2="285" y2="130" stroke="${RD}" stroke-width="3" stroke-linecap="round"/>
    ${label(ox-4,134,'W_min',RD,10,'end')}
    ${label(ox-4,179,'W*',TK,10,'end')}
  `,'Minimum Wage in Labour Market');
}

// ─── PPF ─────────────────────────────────────────────────────────────────────
function ppf() {
  const W=400,H=360,ox=55,oy=H-45;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Consumer Goods','Capital Goods')}
    <path d="M ${ox} 45 Q 200 60 ${W-30} ${oy}" fill="none" stroke="${NV}" stroke-width="2.5"/>
    ${label(W-28,oy-6,'PPF₁',NV,11,'start')}
    <path d="M ${ox} 25 Q 230 40 ${W-15} ${oy}" fill="none" stroke="${GN}" stroke-width="1.5" stroke-dasharray="6,3"/>
    ${label(W-13,oy-6,'PPF₂',GN,11,'start')}
    ${dot(190,145)} ${label(196,140,'A',NV,11,'start')}
    ${dot(150,185)} ${label(156,182,'B',NV,11,'start')}
    ${dot(130,220)} ${label(117,218,'C (inside — inefficient)',GY,9,'end')}
    ${dot(240,90)} ${label(246,88,'D (outside — unattainable)',GY,9,'start')}
    ${label(W/2,oy+22,'Growth → PPF shifts outward',GN,9,'middle')}
  `,'Production Possibility Frontier (PPF)');
}

// ─── Phillips Curve ───────────────────────────────────────────────────────────
function phillipsCurve() {
  const W=440,H=360,ox=55,oy=H-45;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Unemployment Rate (%)','Inflation Rate (%)')}
    <path d="M ${ox+20} 50 Q 130 100 180 160 Q 230 220 ${W-40} ${oy-20}" fill="none" stroke="${BL}" stroke-width="2.5"/>
    ${label(W-38,oy-14,'SRPC',BL,11,'start')}
    <path d="M 200 30 Q 200 160 200 ${oy-10}" fill="none" stroke="${RD}" stroke-width="2" stroke-dasharray="6,3"/>
    ${label(204,35,'LRPC',RD,11,'start')}
    ${label(204,oy-5,'(NAIRU)',RD,9,'start')}
    ${label(ox-4,oy-18,'0%',TK,9,'end')}
    ${label(ox-4,oy-58,'2%',TK,9,'end')}
    <line x1="${ox}" y1="${oy-58}" x2="${W-20}" y2="${oy-58}" stroke="${LG}" stroke-width="1"/>
    ${label(W/2,oy+20,'↑ Higher NAIRU = more structural unemployment',GY,9,'middle')}
  `,'Short-Run Phillips Curve');
}

// ─── Lorenz Curve ─────────────────────────────────────────────────────────────
function lorenzCurve() {
  const W=400,H=380,ox=55,oy=H-45;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Cumulative % of Population','Cumulative % of Income')}
    <line x1="${ox}" y1="${oy}" x2="${W-30}" y2="25" stroke="${GY}" stroke-width="1.5" stroke-dasharray="5,3"/>
    ${label(W-28,25,'Perfect equality',GY,9,'start')}
    <path d="M ${ox} ${oy} Q 200 ${oy-20} 250 200 Q 290 120 ${W-30} 25" fill="rgba(30,58,95,0.08)" stroke="${NV}" stroke-width="2.5"/>
    ${label(240,270,'Lorenz curve',NV,10,'middle')}
    <path d="M ${ox} ${oy} Q 200 ${oy-40} 240 230 Q 275 150 ${W-30} 25" fill="none" stroke="${GN}" stroke-width="1.5" stroke-dasharray="6,3"/>
    ${label(215,300,'More equal distribution',GN,9,'middle')}
    ${label(W/2,oy+22,'Gini = area A / (A+B)',TK,9,'middle')}
    ${label(205,180,'A',NV,12,'middle')}
    ${label(280,150,'B',GY,12,'middle')}
  `,'Lorenz Curve');
}

// ─── Exchange Rate ────────────────────────────────────────────────────────────
function exchangeRate() {
  const W=420,H=360,ox=55,oy=H-45;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Quantity of £','Exchange Rate (£/$)')}
    <line x1="${ox+20}" y1="40" x2="${W-30}" y2="${oy-20}" stroke="${BL}" stroke-width="2"/>
    ${label(W-28,oy-14,'D(£)',BL,10,'start')}
    <line x1="${ox+20}" y1="${oy-20}" x2="${W-30}" y2="40" stroke="${RD}" stroke-width="2"/>
    ${label(W-28,44,'S(£)',RD,10,'start')}
    ${dot(220,168)}
    ${dash(ox,168,220,168)} ${dash(220,168,220,oy)}
    ${label(ox-4,172,'e*',TK,10,'end')}
    ${label(220,oy+14,'Q*',TK,10,'middle')}
    <line x1="${ox+20}" y1="65" x2="${W-30}" y2="${oy-5}" stroke="${BL}" stroke-width="1.5" stroke-dasharray="5,3"/>
    ${label(W-28,oy,'D₂(£)',BL,9,'start')}
    ${dot(195,190)}
    ${label(ox-4,194,'e↓',RD,10,'end')}
    ${label(150,125,'Fall in demand →\ndepreciation',RD,9,'middle')}
  `,'Exchange Rate (Supply &amp; Demand for £)');
}

// ─── Tariff ───────────────────────────────────────────────────────────────────
function tariff() {
  const W=460,H=380,ox=55,oy=H-45;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Quantity','Price (£)')}
    <line x1="${ox+20}" y1="40" x2="${W-30}" y2="${oy-20}" stroke="${BL}" stroke-width="2"/>
    ${label(W-28,oy-14,'D',BL,10,'start')}
    <line x1="${ox+20}" y1="${oy-20}" x2="${W-30}" y2="40" stroke="${RD}" stroke-width="2"/>
    ${label(W-28,44,'S_domestic',RD,10,'start')}
    <line x1="${ox}" y1="160" x2="${W-10}" y2="160" stroke="${GN}" stroke-width="1.5"/>
    ${label(W-8,158,'Pw (world price)',GN,9,'start')}
    <line x1="${ox}" y1="130" x2="${W-10}" y2="130" stroke="${AM}" stroke-width="1.5" stroke-dasharray="5,3"/>
    ${label(W-8,128,'Pw+tariff',AM,9,'start')}
    ${dash(145,oy,145,160)} ${dash(265,oy,265,160)}
    ${dash(160,oy,160,130)} ${dash(250,oy,250,130)}
    ${label(145,oy+14,'Q_s1',TK,9,'middle')} ${label(265,oy+14,'Q_d1',TK,9,'middle')}
    ${label(160,oy+14,'Q_s2',AM,9,'middle')} ${label(250,oy+14,'Q_d2',AM,9,'middle')}
    <rect x="145" y="130" width="15" height="30" fill="rgba(220,38,38,0.15)"/>
    <rect x="250" y="130" width="15" height="30" fill="rgba(220,38,38,0.15)"/>
    ${label(200,148,'Govt revenue',AM,8,'middle')}
    ${label(W/2,oy+22,'Tariff raises domestic price → less imports',GY,9,'middle')}
  `,'Effect of a Tariff');
}

// ─── Price Discrimination ─────────────────────────────────────────────────────
function priceDiscrimination() {
  const W=440,H=360,ox=55,oy=H-45;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Quantity','Price (£)')}
    <line x1="${ox+20}" y1="30" x2="${W-30}" y2="${oy-15}" stroke="${BL}" stroke-width="2"/>
    ${label(W-28,oy-10,'AR=D',BL,10,'start')}
    <line x1="${ox+20}" y1="30" x2="${(W-30+ox+20)/2}" y2="${oy-15}" stroke="${PU}" stroke-width="1.5"/>
    ${label((W-30+ox+20)/2+4,oy-10,'MR',PU,10,'start')}
    <path d="M ${ox+20} ${oy-15} Q 180 ${oy-60} 220 140 Q 260 100 ${W-40} 90" fill="none" stroke="${RD}" stroke-width="2"/>
    ${label(W-36,88,'MC',RD,10,'start')}
    ${dot(210,155)}
    ${dash(ox,155,210,155)} ${dash(210,155,210,oy)}
    ${label(ox-4,159,'Ppc',NV,9,'end')}
    ${label(210,oy+14,'Qpc',NV,9,'middle')}
    ${dot(255,115)}
    ${dash(ox,115,255,115)} ${dash(255,115,255,oy)}
    ${label(ox-4,119,'Pmc',AM,9,'end')}
    ${label(255,oy+14,'Qmc',AM,9,'middle')}
    <polygon points="${ox},${oy} ${ox},30 ${(ox+255)/2},${(30+oy)/2}" fill="rgba(30,58,95,0.10)" stroke="${NV}" stroke-width="0.5"/>
    ${label(130,200,'CS converted\nto producer\nsurplus',NV,8,'middle')}
  `,'Price Discrimination');
}

// ─── Cost Curves ─────────────────────────────────────────────────────────────
function costCurves() {
  const W=460,H=360,ox=55,oy=H-45;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Output (Q)','Cost (£)')}
    <path d="M ${ox+20} ${oy-30} Q 150 ${oy-90} 200 135 Q 250 90 ${W-40} 60" fill="none" stroke="${RD}" stroke-width="2"/>
    ${label(W-36,58,'MC',RD,10,'start')}
    <path d="M ${ox+20} ${oy-10} Q 180 ${oy-50} 260 120 Q 330 80 ${W-40} 55" fill="none" stroke="${AM}" stroke-width="1.5" stroke-dasharray="5,3"/>
    ${label(W-36,53,'ATC',AM,10,'start')}
    <path d="M ${ox+20} ${oy-20} Q 180 ${oy-80} 300 100 Q 360 80 ${W-40} 70" fill="none" stroke="${BL}" stroke-width="1.5" stroke-dasharray="5,3"/>
    ${label(W-36,68,'AVC',BL,10,'start')}
    <line x1="${ox}" y1="150" x2="${W-10}" y2="150" stroke="${GN}" stroke-width="1.5"/>
    ${label(W-8,148,'AR=MR=P (competitive)',GN,9,'start')}
    ${dot(240,150)}
    ${dash(240,150,240,oy)}
    ${label(240,oy+14,'Q* (profit max)',TK,9,'middle')}
    ${label(W/2,oy+22,'MC = MR → profit maximising output',TK,9,'middle')}
  `,'Cost Curves (MC, ATC, AVC)');
}

// ─── Trade Union ─────────────────────────────────────────────────────────────
function tradeUnion() {
  const W=440,H=360,ox=55,oy=H-45;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Quantity of Labour','Wage Rate (£)')}
    <line x1="${ox+20}" y1="${oy-20}" x2="${W-30}" y2="50" stroke="${BL}" stroke-width="2"/>
    ${label(W-28,48,'S',BL,10,'start')}
    <line x1="${ox+20}" y1="50" x2="${W-30}" y2="${oy-20}" stroke="${GN}" stroke-width="2"/>
    ${label(W-28,oy-14,'D=MRP',GN,10,'start')}
    ${dot(230,175)} ${label(ox-4,179,'W*',TK,10,'end')}
    <line x1="${ox}" y1="125" x2="250" y2="125" stroke="${RD}" stroke-width="2.5"/>
    <line x1="250" y1="125" x2="${W-30}" y2="50" stroke="${RD}" stroke-width="2" stroke-dasharray="4,2"/>
    ${label(140,116,'W_TU (union wage)',RD,9,'middle')}
    ${dot(210,125)} ${dot(250,125)}
    ${dash(210,125,210,oy)} ${dash(250,125,250,oy)}
    ${label(210,oy+14,'Qd',RD,9,'middle')}
    ${label(250,oy+14,'Qs',BL,9,'middle')}
    ${label(230,108,'↑ Wage\n↓ Employment',RD,9,'middle')}
  `,'Trade Union in Labour Market');
}

// ─── Demand-pull inflation ────────────────────────────────────────────────────
function demandPull() {
  const W=480,H=380,ox=60,oy=H-50;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Real GDP (Y)','Price Level')}
    <line x1="295" y1="25" x2="295" y2="${oy}" stroke="${GN}" stroke-width="2" stroke-dasharray="7,3"/>
    ${label(300,38,'LRAS',GN,11,'start')}
    <path d="M ${ox+20} ${oy-70} Q 200 ${oy-100} 370 75" fill="none" stroke="${AM}" stroke-width="2"/>
    ${label(355,70,'SRAS',AM,11,'start')}
    <path d="M ${ox+30} 95" fill="none"/>
    <path d="M ${ox+30} 95 Q 200 ${oy-100} 380 ${oy-60}" fill="none" stroke="${BL}" stroke-width="2"/>
    ${label(366,oy-56,'AD₁',BL,11,'start')}
    <path d="M ${ox+60} 70 Q 240 ${oy-120} ${W-30} ${oy-80}" fill="none" stroke="${BL}" stroke-width="2" stroke-dasharray="5,3"/>
    ${label(W-28,oy-76,'AD₂',BL,11,'start')}
    ${dot(230,210)} ${dot(268,178)}
    ${dash(ox,210,230,210)} ${dash(ox,178,268,178)}
    ${label(ox-4,214,'P₁',TK,10,'end')} ${label(ox-4,182,'P₂',RD,10,'end')}
    ${label(230,oy+14,'Y₁',TK,10,'middle')} ${label(268,oy+14,'Y₂',RD,10,'middle')}
    ${label(W/2,22,'AD shifts right → demand-pull inflation',RD,9,'middle')}
  `,'Demand-Pull Inflation (AD/AS)');
}

// ─── Cost-push inflation ──────────────────────────────────────────────────────
function costPush() {
  const W=480,H=380,ox=60,oy=H-50;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Real GDP (Y)','Price Level')}
    <line x1="295" y1="25" x2="295" y2="${oy}" stroke="${GN}" stroke-width="2" stroke-dasharray="7,3"/>
    ${label(300,38,'LRAS',GN,11,'start')}
    <path d="M ${ox+20} ${oy-70} Q 200 ${oy-100} 370 75" fill="none" stroke="${AM}" stroke-width="2"/>
    ${label(355,70,'SRAS₁',AM,11,'start')}
    <path d="M ${ox+20} ${oy-100} Q 180 ${oy-120} 340 55" fill="none" stroke="${RD}" stroke-width="2" stroke-dasharray="5,3"/>
    ${label(326,50,'SRAS₂',RD,11,'start')}
    <path d="M ${ox+30} 95 Q 200 ${oy-100} 380 ${oy-60}" fill="none" stroke="${BL}" stroke-width="2"/>
    ${label(366,oy-56,'AD',BL,11,'start')}
    ${dot(230,210)} ${dot(195,175)}
    ${dash(ox,210,230,210)} ${dash(ox,175,195,175)}
    ${label(ox-4,214,'P₁',TK,10,'end')} ${label(ox-4,179,'P₂',RD,10,'end')}
    ${label(230,oy+14,'Y₁',TK,10,'middle')} ${label(195,oy+14,'Y₂',RD,10,'middle')}
    ${label(W/2,22,'SRAS shifts left → cost-push inflation + lower output',RD,9,'middle')}
  `,'Cost-Push Inflation (AD/AS)');
}

// ─── Multiplier ───────────────────────────────────────────────────────────────
function multiplier() {
  const W=460,H=360,ox=55,oy=H-45;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'National Income (Y)','Aggregate Expenditure (AE)')}
    <line x1="${ox}" y1="${oy}" x2="${W-20}" y2="30" stroke="${GY}" stroke-width="1" stroke-dasharray="4,3"/>
    ${label(W-18,32,'45° line',GY,9,'start')}
    <line x1="${ox+20}" y1="${oy-60}" x2="${W-30}" y2="80" stroke="${BL}" stroke-width="2"/>
    ${label(W-28,78,'AE₁',BL,11,'start')}
    <line x1="${ox+20}" y1="${oy-100}" x2="${W-30}" y2="40" stroke="${BL}" stroke-width="2" stroke-dasharray="5,3"/>
    ${label(W-28,38,'AE₂',BL,11,'start')}
    ${dot(220,190)} ${dot(270,150)}
    ${dash(220,190,220,oy)} ${dash(270,150,270,oy)}
    ${label(220,oy+14,'Y₁',TK,10,'middle')} ${label(270,oy+14,'Y₂',TK,10,'middle')}
    <line x1="220" y1="${oy+28}" x2="270" y2="${oy+28}" stroke="${GN}" stroke-width="1.5" marker-end="url(#arrow)"/>
    ${label(245,oy+38,'ΔY > ΔI (multiplier effect)',GN,9,'middle')}
    ${label(W/2,22,'k = 1/(1-MPC) = 1/MPW',NV,10,'middle')}
  `,'The Multiplier Effect');
}

// ─── Oligopoly / Kinked demand ────────────────────────────────────────────────
function oligopolyKinked() {
  const W=440,H=360,ox=55,oy=H-45;
  return wrap(W,H,`
    ${axes(W,H,ox,oy,'Quantity','Price (£)')}
    <path d="M ${ox+20} 30 L 220 150 L ${W-30} ${oy-20}" fill="none" stroke="${BL}" stroke-width="2.5"/>
    ${label(W-28,oy-14,'AR (kinked)',BL,11,'start')}
    <path d="M ${ox+20} 30 L 200 ${oy-30}" fill="none" stroke="${PU}" stroke-width="1.5"/>
    <path d="M 240 210 L ${W-30} ${oy-20}" fill="none" stroke="${PU}" stroke-width="1.5"/>
    ${label(W-28,oy-12,'MR',PU,10,'start')}
    <line x1="${ox}" y1="150" x2="${W-10}" y2="150" stroke="${GY}" stroke-width="1" stroke-dasharray="3,3"/>
    ${label(W-8,148,'P*',TK,9,'end')}
    ${dot(220,150)}
    ${dash(220,150,220,oy)}
    ${label(220,oy+14,'Q*',TK,10,'middle')}
    <line x1="220" y1="170" x2="220" y2="210" stroke="${RD}" stroke-width="4"/>
    ${label(235,192,'Discontinuous\nMR range',RD,8,'start')}
    ${label(W/2,22,'Price rigidity: rivals match cuts, not rises',GY,9,'middle')}
  `,'Oligopoly — Kinked Demand Curve');
}

// ─── Public Good ─────────────────────────────────────────────────────────────
function publicGood() {
  const W=440,H=360,ox=55,oy=H-45;
  return wrap(W,H,`
    <rect width="${W}" height="${H}" fill="#fff"/>
    ${label(W/2,30,'Public Good — Market Failure',NV,13,'middle')}
    <rect x="${ox}" y="55" width="${W-ox-20}" height="55" rx="6" fill="#eff6ff" stroke="${NV}" stroke-width="1"/>
    ${label(W/2,78,'NON-RIVAL',NV,11,'middle')}
    ${label(W/2,98,'Consumption by one person does not reduce',TK,9,'middle')}
    ${label(W/2,112,'availability to others (e.g. street lighting)',GY,9,'middle')}
    <rect x="${ox}" y="125" width="${W-ox-20}" height="55" rx="6" fill="#fef2f2" stroke="${RD}" stroke-width="1"/>
    ${label(W/2,148,'NON-EXCLUDABLE',RD,11,'middle')}
    ${label(W/2,168,'Impossible to prevent non-payers from',TK,9,'middle')}
    ${label(W/2,182,'consuming the good → free rider problem',GY,9,'middle')}
    <rect x="${ox}" y="195" width="${W-ox-20}" height="55" rx="6" fill="#f0fdf4" stroke="${GN}" stroke-width="1"/>
    ${label(W/2,218,'FREE RIDER PROBLEM',GN,11,'middle')}
    ${label(W/2,238,'No profit motive to provide → private market',TK,9,'middle')}
    ${label(W/2,252,'provides ZERO → complete market failure',RD,9,'middle')}
    <rect x="${ox}" y="265" width="${W-ox-20}" height="40" rx="6" fill="#fffbeb" stroke="${AM}" stroke-width="1"/>
    ${label(W/2,283,'SOLUTION:',AM,10,'middle')}
    ${label(W/2,297,'Government provision funded by taxation',TK,9,'middle')}
  `);
}

module.exports = {
  supply_demand:       supplyDemand,
  neg_externality:     negExternality,
  pos_externality:     posExternality,
  ad_as:               adAs,
  monopoly:            monopoly,
  labour_monopsony:    monopsony,
  labour_competitive:  labourCompetitive,
  min_wage:            minWage,
  ppf:                 ppf,
  phillips_curve:      phillipsCurve,
  lorenz_curve:        lorenzCurve,
  exchange_rate:       exchangeRate,
  tariff:              tariff,
  price_discrimination: priceDiscrimination,
  cost_curves:         costCurves,
  trade_union:         tradeUnion,
  demand_pull:         demandPull,
  cost_push:           costPush,
  multiplier:          multiplier,
  oligopoly_kinked:    oligopolyKinked,
  public_good:         publicGood,
};
