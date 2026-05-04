import type { MarkTariff, PaperType, Theme } from './types';

export const MARK_TARIFFS: MarkTariff[] = [4, 5, 8, 10, 12, 15, 25];

// AO allocations derived from real Edexcel 9EC0 mark schemes (2018–2025)
export const AO_ALLOCATIONS: Record<MarkTariff, { AO1: number; AO2: number; AO3: number; AO4: number }> = {
  4:  { AO1: 2, AO2: 2, AO3: 0, AO4: 0 },
  5:  { AO1: 2, AO2: 3, AO3: 0, AO4: 0 },
  8:  { AO1: 2, AO2: 3, AO3: 3, AO4: 0 },
  10: { AO1: 2, AO2: 4, AO3: 4, AO4: 0 },
  12: { AO1: 2, AO2: 4, AO3: 6, AO4: 0 },
  15: { AO1: 3, AO2: 5, AO3: 7, AO4: 0 },
  25: { AO1: 4, AO2: 6, AO3: 8, AO4: 7 },
};

// Real Edexcel level descriptors — verbatim from 9EC0 mark schemes
export const LEVEL_DESCRIPTORS: Record<
  MarkTariff,
  Record<string, { range: [number, number]; desc: string }>
> = {
  4: {
    L1: { range: [1, 2], desc: 'Isolated/imprecise knowledge or partial calculation. Generic terminology.' },
    L2: { range: [3, 4], desc: 'Accurate knowledge applied correctly. Calculation complete and accurate, or precise definition with example.' },
  },
  5: {
    L1: { range: [1, 2], desc: 'Basic knowledge. Limited or no chain of reasoning.' },
    L2: { range: [3, 4], desc: 'Some development. Two-stage chain of reasoning.' },
    L3: { range: [5, 5], desc: 'Accurate knowledge with logical, complete chain of reasoning to a final economic outcome.' },
  },
  8: {
    L1: { range: [1, 2], desc: 'Isolated knowledge. Generic information. Descriptive approach with no chains of reasoning.' },
    L2: { range: [3, 5], desc: 'Elements of knowledge. Some application but narrow. Superficial two-stage chains of reasoning.' },
    L3: { range: [6, 8], desc: 'Accurate knowledge. Direct application with evidence integrated. Logical, complete chains of reasoning.' },
  },
  10: {
    L1: { range: [1, 3], desc: 'Isolated knowledge. Generic. No chains of reasoning. No evaluation.' },
    L2: { range: [4, 6], desc: 'Elements of knowledge. Narrow application. Two-stage chains. Limited or unsupported evaluation.' },
    L3: { range: [7, 10], desc: 'Accurate knowledge. Direct application. Logical complete chains. Evaluation leading to a supported judgement.' },
  },
  12: {
    L1: { range: [1, 4], desc: 'Isolated knowledge. Generic. No chains. No evaluation.' },
    L2: { range: [5, 8], desc: 'Elements of knowledge. Narrow application. Two-stage chains. Limited evaluation, unsupported judgements.' },
    L3: { range: [9, 12], desc: 'Accurate knowledge. Evidence integrated. Logical chains. Evaluation with supported judgement on alternative approaches.' },
  },
  15: {
    L1: { range: [1, 5], desc: 'Generic. Descriptive. No chains of reasoning. No evaluation.' },
    L2: { range: [6, 10], desc: 'Some application. Two-stage chains. Limited evaluation. Unsupported judgements.' },
    L3: { range: [11, 15], desc: 'Accurate, integrated evidence. Logical complete chains. Evaluation with supported, prioritised judgement on alternative approaches.' },
  },
  25: {
    L1: { range: [1, 7], desc: 'Generic, often inaccurate. Descriptive. No chains of reasoning. No evaluation.' },
    L2: { range: [8, 14], desc: 'Some context but narrow. Superficial two-stage chains. Limited evaluation. Unbalanced or unsupported judgements.' },
    L3: { range: [15, 19], desc: 'Accurate, integrated context. Logical chains. Evaluation with reasoned judgement. Synoptic awareness on Paper 3.' },
    L4: { range: [20, 25], desc: 'Sophisticated knowledge. Excellent integrated context. Complete chains. Sophisticated, prioritised evaluation with strong final judgement. Strong synoptic integration on Paper 3.' },
  },
};

export const COMMAND_WORDS: Record<MarkTariff, string[]> = {
  4:  ['Calculate', 'Identify', 'Define', 'State'],
  5:  ['Calculate', 'Explain', 'With reference to'],
  8:  ['Explain', 'Examine', 'Analyse'],
  10: ['Examine', 'Assess', 'Analyse'],
  12: ['Assess', 'Discuss', 'Examine'],
  15: ['Discuss', 'Assess', 'Evaluate'],
  25: ['Evaluate', 'Discuss', 'To what extent', 'Assess'],
};

export const THEMES: Record<Theme, string> = {
  'Theme 1': 'Introduction to Markets and Market Failure',
  'Theme 2': 'The UK Economy — Performance and Policies',
  'Theme 3': 'Business Behaviour and the Labour Market',
  'Theme 4': 'A Global Perspective',
};

export const WEAKNESS_TYPES: Record<
  string,
  { label: string; ao: string; iconName: string }
> = {
  weak_definitions:    { label: 'Weak Definitions',             ao: 'AO1', iconName: 'BookMarked' },
  incomplete_chains:   { label: 'Incomplete Analysis Chains',   ao: 'AO2', iconName: 'Activity' },
  descriptive_writing: { label: 'Descriptive Writing',          ao: 'AO2', iconName: 'FileText' },
  weak_evaluation:     { label: 'Weak Evaluation',              ao: 'AO3', iconName: 'Target' },
  poor_judgement:      { label: 'Poor Final Judgement',         ao: 'AO3', iconName: 'Award' },
  weak_extract_usage:  { label: 'Weak Extract Usage',           ao: 'AO4', iconName: 'Quote' },
  weak_synoptic_links: { label: 'Weak Synoptic Links',          ao: 'AO4', iconName: 'Brain' },
  missing_diagrams:    { label: 'Missing Diagrams',             ao: 'AO2', iconName: 'BarChart3' },
  no_prioritisation:   { label: 'No Prioritisation',            ao: 'AO3', iconName: 'Crosshair' },
  weak_stakeholder:    { label: 'Weak Stakeholder Analysis',    ao: 'AO3', iconName: 'Eye' },
  no_quantification:   { label: 'No Quantitative Application',  ao: 'AO2', iconName: 'Hash' },
  generic_evaluation:  { label: 'Generic "However" Evaluation', ao: 'AO3', iconName: 'AlertTriangle' },
};

export const PAST_QUESTIONS = [
  { id: 1, year: 2024, paper: 'Paper 1' as PaperType, tariff: 25 as MarkTariff, theme: 'Theme 3', topic: 'Monopoly', commandWord: 'Evaluate', difficulty: 4,
    question: 'Evaluate the view that monopolies are always against the consumer interest. Refer to Extract C and your own knowledge.' },
  { id: 2, year: 2024, paper: 'Paper 2' as PaperType, tariff: 25 as MarkTariff, theme: 'Theme 4', topic: 'Exchange Rates', commandWord: 'Evaluate', difficulty: 5,
    question: 'Evaluate the likely macroeconomic effects of a significant depreciation of the pound on the UK economy.' },
  { id: 3, year: 2023, paper: 'Paper 3' as PaperType, tariff: 25 as MarkTariff, theme: 'Theme 3', topic: 'Globalisation & Competition', commandWord: 'Evaluate', difficulty: 5,
    question: 'Evaluate the view that increased global competition has been beneficial for UK consumers and producers. Refer to Extract A and the data in Figure 1.' },
  { id: 4, year: 2023, paper: 'Paper 1' as PaperType, tariff: 15 as MarkTariff, theme: 'Theme 3', topic: 'Labour Market', commandWord: 'Discuss', difficulty: 4,
    question: 'Discuss the likely impact of an increase in the National Living Wage on UK firms.' },
  { id: 5, year: 2023, paper: 'Paper 2' as PaperType, tariff: 15 as MarkTariff, theme: 'Theme 2', topic: 'Inflation', commandWord: 'Discuss', difficulty: 3,
    question: 'Discuss the likely effects of rising inflation on the UK economy.' },
  { id: 6, year: 2022, paper: 'Paper 3' as PaperType, tariff: 25 as MarkTariff, theme: 'Theme 3', topic: 'Government Intervention', commandWord: 'Evaluate', difficulty: 4,
    question: 'Evaluate the case for greater government intervention in the housing market. Refer to Extract B and your own knowledge.' },
  { id: 7, year: 2022, paper: 'Paper 1' as PaperType, tariff: 12 as MarkTariff, theme: 'Theme 1', topic: 'Market Failure', commandWord: 'Assess', difficulty: 3,
    question: 'Assess the use of indirect taxation as a method of correcting market failure.' },
  { id: 8, year: 2024, paper: 'Paper 2' as PaperType, tariff: 10 as MarkTariff, theme: 'Theme 2', topic: 'Fiscal Policy', commandWord: 'Examine', difficulty: 3,
    question: 'Examine the likely impact of expansionary fiscal policy on macroeconomic objectives.' },
  { id: 9, year: 2025, paper: 'Paper 1' as PaperType, tariff: 8 as MarkTariff, theme: 'Theme 3', topic: 'Costs & Revenues', commandWord: 'Explain', difficulty: 2,
    question: 'Explain why a firm may experience economies of scale.' },
  { id: 10, year: 2025, paper: 'Paper 2' as PaperType, tariff: 5 as MarkTariff, theme: 'Theme 2', topic: 'Macro Indicators', commandWord: 'Calculate', difficulty: 1,
    question: 'With reference to the data, calculate the percentage change in real GDP from 2022 to 2024.' },
  { id: 11, year: 2024, paper: 'Paper 1' as PaperType, tariff: 4 as MarkTariff, theme: 'Theme 1', topic: 'Elasticity', commandWord: 'Calculate', difficulty: 1,
    question: 'Calculate the price elasticity of demand using the data in Extract A.' },
  { id: 12, year: 2025, paper: 'Paper 3' as PaperType, tariff: 25 as MarkTariff, theme: 'Theme 1', topic: 'Market Failure & Macro Policy', commandWord: 'Evaluate', difficulty: 5,
    question: 'Evaluate the most appropriate policies the government should implement to reduce the negative externalities from carbon emissions whilst maintaining economic growth. Refer to Extract C.' },
  { id: 13, year: 2023, paper: 'Paper 1' as PaperType, tariff: 8 as MarkTariff, theme: 'Theme 1', topic: 'Demand & Supply', commandWord: 'Examine', difficulty: 2,
    question: 'Examine two factors that may cause a shift in the demand curve for electric vehicles.' },
  { id: 14, year: 2024, paper: 'Paper 2' as PaperType, tariff: 12 as MarkTariff, theme: 'Theme 4', topic: 'International Trade', commandWord: 'Assess', difficulty: 3,
    question: 'Assess the likely impact of protectionist policies on the UK economy.' },
];

export function gradeFromPercentage(pct: number): string {
  if (pct >= 80) return 'A*';
  if (pct >= 70) return 'A';
  if (pct >= 60) return 'B';
  if (pct >= 50) return 'C';
  if (pct >= 40) return 'D';
  return 'E';
}
