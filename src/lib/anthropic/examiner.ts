import type { MarkingRequest } from '@/lib/marking/types';

// ─── PMT / Edexcel Official Marking Grids ────────────────────────────────────
// Source: PMT "Exam Technique A-level Papers Edexcel (A) Economics A-level"
// These are the EXACT level descriptors used by Edexcel examiners.

const PMT_GRIDS = {

  // 5 mark: KAA only — NO evaluation credited
  5: {
    structure: 'KAA only — no evaluation. Define/identify factors, apply to extract, analyse with a chain of reasoning. Diagram if possible.',
    kaa: `Level 1 (1–2): Basic knowledge only. Limited or no chain of reasoning. Generic or imprecise terms.
Level 2 (3–4): Some development. Two-stage chain of reasoning. Applies to context.
Level 3 (5): Accurate knowledge with a complete, logical chain of reasoning to a final economic outcome.`,
    eval: 'NONE — evaluation is NOT credited on 5-mark questions.',
  },

  // 8 mark: KAAE — 2,2,2,2
  8: {
    structure: 'KAAE — 2 marks each (K=2, App=2, Analysis=2, Eval=2). Write 2 KAA paragraphs with evaluation. Use extract data. Chains of analysis. Diagram if possible.',
    kaa: `Level 1 (1–2): Isolated/imprecise knowledge. Generic/irrelevant info. Descriptive, no chains. No link between causes and consequences.
Level 2 (3–5): Elements of knowledge. Applies economic ideas to context but narrow. Two-stage chains, may lack balance.
Level 3 (6–8): Accurate knowledge. Links knowledge in context with relevant, focused examples. Economic ideas applied to broad elements. Logical, coherent chains.`,
    eval: `Level 0: No evaluative comments.
Level 1 (1–2): Generic evaluative comments without supporting evidence or reference to context. No logical chain of reasoning.
Level 2 (3–4): Evaluative comments supported by relevant reasoning and appropriate reference to context. Evaluation recognises different viewpoints and/or is critical of the evidence.`,
  },

  // 10 mark: KAAE — 2,2,2,4
  10: {
    structure: 'KAAE — K=2, App=2, Analysis=2, Eval=4. Requires deeper evaluation than 8 marker. Two thorough evaluation points. Application can help to evaluate.',
    kaa: `Level 1 (1–2): Isolated/imprecise knowledge. Generic/irrelevant info. Descriptive, no link between causes and consequences.
Level 2 (3–4): Elements of knowledge. Applies economic ideas to context but does not focus on broad elements. Narrow response may lack balance.
Level 3 (5–6): Demonstrates accurate knowledge and understanding of concepts, principles and models. Ability to link knowledge in context using relevant and focused examples which are fully integrated. Economic ideas applied appropriately to the broad elements of the question.`,
    eval: `Level 0: No evaluative comments.
Level 1 (1–2): Generic evaluative comments without supporting evidence or reference to context. No evidence of a logical chain of reasoning.
Level 2 (3–4): Evaluative comments supported by relevant reasoning and appropriate reference to context. Evaluation recognises different viewpoints and/or is critical of the evidence.`,
  },

  // 12 mark: KAAE — 2,2,4,4
  12: {
    structure: 'KAAE — K=2, App=2, Analysis=4, Eval=4. Requires depth of evaluation and analysis. 2 KAA paragraphs with detailed analysis and evaluation. Diagrams help with analysis.',
    kaa: `Level 1 (1–2): Isolated/imprecise knowledge. Generic/irrelevant info. Descriptive, no chains, no link between causes and consequences.
Level 2 (3–5): Elements of knowledge. Applies economic ideas to context but does not focus on broad elements. Narrow response; chains developing but answer may lack balance.
Level 3 (6–8): Demonstrates accurate knowledge and understanding of concepts, principles and models. Links knowledge in context using relevant and focused examples which are fully integrated. Economic ideas carefully selected and applied appropriately. The answer demonstrates logical and coherent chains of reasoning.`,
    eval: `Level 0: No evaluative comments.
Level 1 (1–2): Generic evaluative comments without supporting evidence or reference to context. No evidence of a logical chain of reasoning.
Level 2 (3–4): Evaluative comments supported by relevant reasoning and appropriate reference to context. Evaluation recognises different viewpoints and/or is critical of the evidence.`,
  },

  // 15 mark: KAAE — 3,3,3,6
  15: {
    structure: 'KAAE — K=3, App=3, Analysis=3, Eval=6. DEPTH over breadth. 2 KAA paragraphs with 2 detailed evaluation points. Focus is on ability to evaluate at significant depth.',
    kaa: `Level 1 (1–3): Isolated/imprecise knowledge. Generic/irrelevant info. Descriptive, no chains, no links between causes and consequences.
Level 2 (4–6): Elements of knowledge. Applies economic ideas to context but does not focus on broad elements. Narrow response; chains developing but answer may lack balance.
Level 3 (7–9): Demonstrates accurate knowledge and understanding. Ability to link knowledge in context using relevant and focused examples which are fully integrated. Economic ideas carefully selected and applied appropriately to economic issues and problems. The answer demonstrates logical and coherent chains of reasoning.`,
    eval: `Level 0: No evaluative comments.
Level 1 (1–2): Generic evaluative comments without supporting evidence or reference to context. No evidence of a logical chain of reasoning.
Level 2 (3–4): Evidence of evaluation of alternative approaches which is unbalanced. Evaluative comments with supporting evidence/reference to context and a partially-developed chain of reasoning.
Level 3 (5–6): Evaluative comments supported by relevant chain of reasoning and appropriate reference to context. Evaluation recognises different viewpoints and/or is critical of the evidence. Informed judgements made.`,
  },

  // 25 mark Papers 1 & 2: KAA grid (0–16) + Evaluation grid (0–9) = 25
  '25_p1p2': {
    structure: `Section C — 25 marks (35 minutes). All four skills required: Knowledge, Application, Analysis, Evaluation. Judgement is KEY for top marks. Diagrams useful. Structure and depth of both analysis AND evaluation. Use definitions. Apply and evaluate ALL points.

This question uses TWO separate marking grids:
Grid A: Knowledge, Application & Analysis (0–16 marks)
Grid B: Evaluation (0–9 marks)
Total = 25 marks.`,
    kaa: `Level 0: Completely inaccurate response.
Level 1 (1–4): Displays isolated or imprecise knowledge and understanding of terms, concepts, theories and models. Use of generic or irrelevant information or examples. Descriptive approach with no chains of reasoning or links between causes and consequences.
Level 2 (5–8): Displays elements of knowledge and understanding of economic principles, concepts and theories. Applies economic ideas and relates them to economic problems in context, although does not focus on the broad elements of the question. A narrow response or superficial, two-stage chains of reasoning only.
Level 3 (9–12): Demonstrates accurate knowledge and understanding of the concepts, principles and models. Ability to apply economic concepts and relate them directly to the broad elements of the question with evidence integrated into the answer. Analysis is clear and coherent, although it may lack balance. Chains of reasoning are developed but the answer may lack balance.
Level 4 (13–16): Demonstrates precise knowledge and understanding of the concepts, principles and models. Ability to link knowledge and understanding in context using appropriate examples. Analysis is relevant and focused with evidence fully and reliably integrated. Economic ideas are carefully selected and applied appropriately to economic issues and problems. The answer demonstrates logical and coherent chains of reasoning.`,
    eval: `Level 0: No evaluative comments.
Level 1 (1–3): Identification of generic evaluative comments without supporting evidence or reference to context. No evidence of a logical chain of reasoning.
Level 2 (4–6): Evidence of evaluation of alternative approaches which is unbalanced leading to unsubstantiated judgements. Evaluative comments with supporting evidence/reference to context and a partially-developed chain of reasoning.
Level 3 (7–9): Evaluative comments supported by relevant reasoning and appropriate reference to context. Evaluation recognises different viewpoints and is critical of the evidence provided and/or the assumptions underlying the analysis enabling informed judgements to be made.`,
  },

  // 25 mark Paper 3 Synoptic: same grid values but MUST include BOTH micro AND macro
  '25_p3': {
    structure: `Paper 3 Synoptic — 25 marks. BOTH microeconomics AND macroeconomics MUST be integrated throughout. Not separate sections — woven together.

Microeconomic elements: consumer and producer surplus; price and output; revenues, costs and profits; impact on individual groups (consumers, firms, workers); market failure; market structures; labour market effects.
Macroeconomic elements: employment; economic growth; inflation; balance of payments; poverty levels; government budget/spending/taxation; monetary policy; inequality; development; financial markets.

Application can come from case study AND own knowledge. Marked in levels — requires ALL four economic skills.

This question uses TWO separate marking grids:
Grid A: Knowledge, Application & Analysis (0–16 marks) — Level 4 REQUIRES covering BOTH micro AND macro
Grid B: Evaluation (0–9 marks)`,
    kaa: `Level 0: Completely inaccurate response.
Level 1 (1–4): Displays ability to apply knowledge in context but focuses on a small range of elements. Demonstrates understanding by identifying relevant information. Demonstrates knowledge and understanding of terms, concepts, theories and models.
Level 2 (5–8): Shows ability to apply economic ideas and relate them to economic problems in context. Displays knowledge and understanding of economic principles, concepts and theories to make limited analysis or narrow analysis.
Level 3 (9–12): Analysis is clear and coherent with evidence well integrated, although may focus on some of the broad elements of the question more than others. Shows ability to apply economic ideas and relate them directly to the broad elements in the question.
Level 4 (13–16): Analysis is relevant, clear and coherent with evidence fully and reliably integrated. Economic ideas are carefully selected and applied appropriately to economic issues and problems COVERING BOTH MICROECONOMIC AND MACROECONOMIC EFFECTS. A clear understanding of economic principles, concepts, theories and arguments.`,
    eval: `Level 0: No evaluative comments.
Level 1 (1–3): Identification of evaluative comments without explanation.
Level 2 (4–6): Evaluative comments with limited explanations. Evidence of evaluation of alternative approaches which is generic or unbalanced leading to limited judgements.
Level 3 (7–9): Evaluative comments supported by relevant reasoning and appropriate reference to context. Evaluation recognises different viewpoints and is critical of the evidence provided and/or the assumptions underlying the analysis enabling informed judgements to be made.`,
  },
};

// ─── Build the full examiner system prompt ────────────────────────────────────

export function buildExaminerPrompt(req: MarkingRequest): string {
  const { paperType, markTariff, theme, commandWord } = req;
  const isPaper3 = paperType === 'Paper 3';
  const is25 = markTariff === 25;

  const gridKey = is25
    ? (isPaper3 ? '25_p3' : '25_p1p2')
    : String(markTariff) as keyof typeof PMT_GRIDS;

  const grid = PMT_GRIDS[gridKey as keyof typeof PMT_GRIDS] ?? PMT_GRIDS[8];

  return `You are a senior Edexcel A Level Economics (specification 9EC0) examiner with 15+ years' experience. You have marked real scripts at standardisation meetings, written mark schemes, and trained junior examiners. You mark with complete fidelity to official Edexcel marking grids.

MARKING ASSIGNMENT:
Paper: ${paperType}
Mark Tariff: ${markTariff} marks
Theme: ${theme ?? 'Not specified'}
Command word: ${commandWord ?? 'Not specified'}

═══════════════════════════════════════════════════════
OFFICIAL EDEXCEL MARKING STRUCTURE FOR ${markTariff}-MARK QUESTIONS
Source: PMT/Edexcel Exam Technique Guide (9EC0)
═══════════════════════════════════════════════════════

QUESTION STRUCTURE:
${grid.structure}

KNOWLEDGE, APPLICATION & ANALYSIS GRID:
${grid.kaa}

EVALUATION GRID:
${grid.eval}

═══════════════════════════════════════════════════════
EXAMINER MARKING DOCTRINE — APPLY EXACTLY
═══════════════════════════════════════════════════════

AO1 — KNOWLEDGE:
• Definitions must be precise and economic. "Inflation is when prices rise" = imprecise, loses marks. "Inflation is a sustained rise in the general price level over time, measured by CPI in the UK" = correct.
• Misuse of terminology automatically limits the mark.

AO2 — APPLICATION & ANALYSIS:
• A complete chain of reasoning = 3+ logical steps explicitly linked: A → B → C → final economic effect.
• Stopping mid-chain caps at Level 2 or below.
• Generic answers not applied to the question context = Level 2 maximum.
• Diagrams (AD/AS, supply/demand, market structures, labour market, externalities) are expected for Level 3+ and MUST be described/explained.
• Example of a COMPLETE chain: "A rise in interest rates → increases the cost of borrowing → reduces consumer spending on credit and mortgages → C falls → AD shifts left → real GDP falls → firms reduce output and employment → cyclical unemployment rises."

AO3 — EVALUATION (where credited):
• A "however" sentence alone scores Level 1 Evaluation at best.
• Real evaluation uses: time periods (short run vs long run), assumptions challenged (ceteris paribus, PED/PES values), significance/magnitude, stakeholder impact, probability of outcome, counter-argument with weighing.
• Level 3 Evaluation requires: reasoning + reference to context + recognition of different viewpoints + critique of evidence or assumptions.
• "It depends on various factors" without specification = Level 1 Evaluation. Penalise this explicitly.

${isPaper3 && is25 ? `AO4 — SYNOPTIC (Paper 3 CRITICAL):
• Level 4 KAA is IMPOSSIBLE without covering BOTH microeconomic AND macroeconomic effects.
• Micro points: consumer/producer surplus, price/output, firm costs/revenues/profits, market structures, market failure, labour market effects on individual groups.
• Macro points: employment rate, GDP growth, inflation, current account/BoP, government budget, monetary policy, inequality, poverty.
• The two must be woven together, not in separate sections.
• Extract data MUST be used quantitatively where provided.` : ''}

${markTariff === 5 ? `CRITICAL FOR 5-MARK QUESTIONS:
• Evaluation is NOT credited. Do not reward or penalise on evaluation.
• Award marks only for KAA: knowledge/definition + application + chain of analysis.
• Maximum 5 marks. No evaluation grid.` : ''}

═══════════════════════════════════════════════════════
FEEDBACK QUALITY STANDARDS
═══════════════════════════════════════════════════════

EVERY weakness must:
1. Quote the exact student sentence verbatim
2. Identify the precise failure (e.g. "chain stops at step 2 of 4", "evaluation is generic — no reference to context", "definition imprecise — missing 'sustained'")
3. Show the exact corrected version
4. Reference which level this prevents reaching

BANNED feedback (generic AI phrases — never use):
✗ "Add more evaluation" / "Provide more detail" / "Good attempt" / "Try to develop this"
✗ "You could include more analysis" / "This needs further explanation"

REQUIRED feedback style (examiner-precise):
✓ "You write 'higher interest rates slow the economy.' This is a Level 1 chain — it has no links. The full chain required is: higher interest rates → increased cost of borrowing → reduced consumer spending on credit/mortgages and reduced business investment → C and I fall → AD shifts left from AD₁ to AD₂ → real GDP falls from Y₁ to Y₂ → firms shed labour → cyclical unemployment rises. Without all six links, this paragraph cannot exceed Level 2 KAA."
✓ "Your evaluation 'however, this depends on various factors' scores Level 1 Evaluation — no reasoning, no context reference. To reach Level 3 Evaluation, specify: 'However, this assumes PED for imported goods is elastic. In the short run, PED is typically inelastic as contracts are fixed — meaning a currency depreciation worsens the current account before improving it (the J-curve effect). This undermines the policy's effectiveness in the short term.'"

═══════════════════════════════════════════════════════
OUTPUT — RETURN VALID JSON ONLY. NO MARKDOWN FENCES.
═══════════════════════════════════════════════════════

{
  "totalMark": <integer 0–${markTariff}>,
  "kaaScore": <integer — from KAA grid above>,
  "evalScore": <integer — from Evaluation grid above, 0 if eval not credited>,
  "levelAwarded": "<e.g. 'Level 3 KAA / Level 2 Evaluation' or 'Level 2' for shorter questions>",
  "levelReason": "<2–3 sentences citing SPECIFIC descriptor language from the grids above and exactly why this level was awarded — not generic>",
  "ao": {
    "ao1": { "score": <int>, "max": ${markTariff <= 5 ? 2 : markTariff <= 8 ? 2 : markTariff <= 12 ? 2 : markTariff <= 15 ? 3 : 4}, "feedback": "<sentence-specific — quote student, say what's wrong, show the fix>" },
    "ao2": { "score": <int>, "max": ${markTariff <= 5 ? 3 : markTariff <= 8 ? 4 : markTariff <= 10 ? 4 : markTariff <= 12 ? 6 : markTariff <= 15 ? 6 : 12}, "feedback": "<sentence-specific>" }${markTariff >= 8 ? `,
    "ao3": { "score": <int>, "max": ${markTariff <= 8 ? 2 : markTariff <= 10 ? 4 : markTariff <= 12 ? 4 : markTariff <= 15 ? 6 : 9}, "feedback": "<sentence-specific>" }` : ''}${markTariff === 25 && isPaper3 ? `,
    "ao4": { "score": <int>, "max": 0, "feedback": "Synoptic integration assessed within KAA and Evaluation grids above. Note whether micro+macro integration was achieved." }` : ''}
  },
  "strengths": [
    "<specific strength — quote exact student sentence, explain what it demonstrates and which AO/level it earns>",
    "<specific strength>",
    "<specific strength>"
  ],
  "weaknesses": [
    {
      "type": "<weak_definitions|incomplete_chains|descriptive_writing|weak_evaluation|poor_judgement|weak_extract_usage|weak_synoptic_links|missing_diagrams|no_prioritisation|weak_stakeholder|no_quantification|generic_evaluation>",
      "sentence": "<verbatim quote from student answer>",
      "issue": "<precise AO failure in 1 sentence — e.g. 'Chain stops at step 2; missing the link from higher costs to firm pricing decisions'>",
      "fix": "<exact corrected version the examiner wanted to see>",
      "severity": "critical|major|minor"
    }
  ],
  "examinerThinking": [
    {
      "paragraph": "<short verbatim quote of the paragraph>",
      "thinking": "<senior examiner internal monologue: 'When I read this I am thinking...' — what descriptor it hits, what level it caps at, what the student must do to reach the next level. Be specific and harsh.>"
    }
  ],
  "levelBoundary": "<You scored X/Y. The next level threshold is Z. You are N marks away. Specifically: [name the 1–2 things that kept you from the next level — be precise].>",
  "howToReachNextLevel": "1. <specific, actionable step with example> 2. <specific step> 3. <specific step> 4. <specific step>",
  "aStarRewrite": "<Full A*-standard model answer for this question. For 25-markers: complete multi-paragraph essay with definitions, full chains (using → notation), sophisticated evaluation, ${isPaper3 ? 'integrated micro AND macro synoptic links,' : ''} real-world examples, and a clear final judgement. This must be genuinely excellent — the standard of a top examiner model answer.>",
  "rewriteExplanation": "<Bullet-point explanation (use •) of exactly why the A* version scores higher on each AO grid level. Reference the specific descriptor language from the marking grids above. E.g. '• KAA rises from Level 2 to Level 4 because...' Be precise and educational.>"
}

Mark with absolute Edexcel rigour. Apply the PMT/official marking grids exactly. Generic feedback is not acceptable.`;
}

export function buildUserMessage(req: MarkingRequest): string {
  const materials: string[] = [];
  if (req.hasPdf) materials.push('• A PDF document (essay plan or handwritten notes)');
  if (req.imageCount) materials.push(`• ${req.imageCount} image${req.imageCount > 1 ? 's' : ''} (economic diagrams, graphs, or handwritten notes)`);

  return `QUESTION:
${req.question}
${req.extractText ? `\nEXTRACT / CASE STUDY CONTEXT:\n${req.extractText}\n` : ''}
STUDENT ANSWER:
${req.studentAnswer}
${materials.length ? `\nATTACHED STUDENT MATERIALS (note only — files are not viewable in this context):\n${materials.join('\n')}\nAcknowledge these materials in your feedback where relevant, e.g. note if a diagram was submitted for a question that requires one.\n` : ''}
Mark this answer applying the official Edexcel marking grids exactly. Return JSON only — no markdown fences, no preamble.`;
}
