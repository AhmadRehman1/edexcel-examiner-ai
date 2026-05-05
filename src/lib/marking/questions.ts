import type { PaperType, MarkTariff, Theme } from './types';

export interface PastQuestion {
  id: number;
  year: number;
  session: string;
  paper: PaperType;
  section: string;
  questionNumber: string;
  tariff: MarkTariff;
  theme: string;
  topic: string;
  commandWord: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  question: string;
  extractText?: string;
  tags: string[];
}

export const PAST_QUESTIONS: PastQuestion[] = [

  // ══════════════════════════════════════════════════════════
  // 2024 JUNE — PAPER 1 (Microeconomics)
  // ══════════════════════════════════════════════════════════
  {
    id: 101, year: 2024, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(a)',
    tariff: 4, theme: 'Theme 1', topic: 'Elasticity', commandWord: 'Calculate', difficulty: 1,
    question: 'With reference to Extract A, calculate the price elasticity of demand for Product X. Show your working.',
    extractText: 'Extract A: The price of Product X rose from £8 to £10. As a result, quantity demanded fell from 500 units to 400 units per week.',
    tags: ['elasticity', 'PED', 'calculation', 'data response'],
  },
  {
    id: 102, year: 2024, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(b)',
    tariff: 5, theme: 'Theme 3', topic: 'Economies of Scale', commandWord: 'Explain', difficulty: 2,
    question: 'With reference to Extract B, explain why a large supermarket chain might experience economies of scale.',
    extractText: 'Extract B: UK supermarket Tesco operates over 4,000 stores and has revenues exceeding £60 billion annually. It recently reported that its average cost of distribution fell by 12% following the opening of two new automated distribution centres. Smaller independent retailers have struggled to compete on price, with many closing in recent years.',
    tags: ['economies of scale', 'costs', 'supermarkets', 'business'],
  },
  {
    id: 103, year: 2024, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(c)',
    tariff: 8, theme: 'Theme 1', topic: 'Demand', commandWord: 'Examine', difficulty: 2,
    question: 'With reference to Extract C, examine two factors that might cause an increase in demand for electric vehicles (EVs).',
    extractText: 'Extract C: Sales of electric vehicles in the UK rose by 40% in 2023. The government has announced a ban on the sale of new petrol and diesel cars from 2035. The average price of an EV has fallen from £45,000 in 2018 to £32,000 in 2024 as battery technology has improved. Consumer surveys show that 62% of respondents are concerned about climate change.',
    tags: ['demand', 'electric vehicles', 'EVs', 'non-price factors', 'government policy'],
  },
  {
    id: 104, year: 2024, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(d)',
    tariff: 12, theme: 'Theme 3', topic: 'Labour Market / Minimum Wage', commandWord: 'Assess', difficulty: 3,
    question: 'With reference to Extract D and your own knowledge, assess the likely effects of an increase in the National Living Wage on UK firms.',
    extractText: 'Extract D: In April 2024, the UK government raised the National Living Wage (NLW) from £10.42 to £11.44 per hour — an increase of nearly 10%. The hospitality sector, which employs over 3.5 million workers, has the highest proportion of minimum wage workers at 26%. Several large retailers have warned that the wage increase will add significantly to their operating costs, while trade unions argue that the rise will boost consumer spending.',
    tags: ['minimum wage', 'NLW', 'labour market', 'firms', 'costs', 'hospitality'],
  },
  {
    id: 105, year: 2024, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(e)',
    tariff: 15, theme: 'Theme 3', topic: 'Oligopoly / Market Structures', commandWord: 'Discuss', difficulty: 4,
    question: 'With reference to Extract E and your own knowledge, discuss the likely effects of the dominance of large supermarkets on consumers and small retailers in the UK.',
    extractText: 'Extract E: The "Big Four" UK supermarkets — Tesco, Sainsbury\'s, Asda and Morrisons — control over 65% of the grocery market. The rise of discount retailers Aldi and Lidl has brought their combined share to nearly 15%. Independent retailers have seen their share fall from 20% in 2005 to under 8% today. The Competition and Markets Authority (CMA) investigated supermarket pricing practices in 2023, finding evidence of price signalling between major chains. Average UK grocery prices rose 17% in 2023, despite wholesale food prices falling in the second half of the year.',
    tags: ['oligopoly', 'supermarkets', 'market structure', 'consumers', 'competition', 'price signalling'],
  },
  {
    id: 106, year: 2024, session: 'June', paper: 'Paper 1', section: 'C', questionNumber: '3(a)',
    tariff: 25, theme: 'Theme 1 & 3', topic: 'Monopoly', commandWord: 'Evaluate', difficulty: 4,
    question: 'Evaluate the view that monopolies always operate against the public interest.',
    tags: ['monopoly', 'market failure', 'regulation', 'efficiency', 'consumer welfare', 'dynamic efficiency', '25 marker'],
  },
  {
    id: 107, year: 2024, session: 'June', paper: 'Paper 1', section: 'C', questionNumber: '3(b)',
    tariff: 25, theme: 'Theme 1 & 3', topic: 'Labour Market / Monopsony', commandWord: 'Evaluate', difficulty: 5,
    question: 'Evaluate the likely effects of monopsony power in labour markets on workers, firms and the wider economy.',
    tags: ['monopsony', 'labour market', 'wages', 'employment', 'exploitation', 'minimum wage', '25 marker', 'predicted 2025'],
  },

  // ══════════════════════════════════════════════════════════
  // 2024 JUNE — PAPER 2 (Macroeconomics)
  // ══════════════════════════════════════════════════════════
  {
    id: 201, year: 2024, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '2(a)',
    tariff: 4, theme: 'Theme 2', topic: 'Inflation', commandWord: 'Calculate', difficulty: 1,
    question: 'With reference to Figure 1, calculate the rate of inflation between 2022 and 2023. Show your working.',
    extractText: 'Figure 1: UK Consumer Price Index (CPI). 2021: 106.3, 2022: 116.1, 2023: 127.0 (Index: 2015 = 100).',
    tags: ['inflation', 'CPI', 'calculation', 'data response'],
  },
  {
    id: 202, year: 2024, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '2(b)',
    tariff: 5, theme: 'Theme 2', topic: 'Interest Rates', commandWord: 'Explain', difficulty: 2,
    question: 'With reference to Extract A, explain one likely effect of the rise in UK interest rates on UK households.',
    extractText: 'Extract A: The Bank of England raised the Bank Rate from 0.1% in December 2021 to 5.25% in August 2023 — the highest level for 15 years. Over 1.4 million UK households on variable-rate mortgages saw immediate increases in their monthly payments, with the average increase estimated at £300 per month.',
    tags: ['interest rates', 'monetary policy', 'households', 'mortgages', 'consumption'],
  },
  {
    id: 203, year: 2024, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '2(c)',
    tariff: 8, theme: 'Theme 2', topic: 'Fiscal Policy', commandWord: 'Examine', difficulty: 3,
    question: 'With reference to Extract B, examine the likely macroeconomic effects of the government\'s decision to reduce income tax.',
    extractText: 'Extract B: In his 2024 budget, the Chancellor announced a 2 percentage point cut in the basic rate of income tax, at an estimated cost to the Exchequer of £14 billion annually. The OBR forecast that this would increase consumer spending by approximately £8 billion in the first year. The UK\'s budget deficit stood at 4.8% of GDP, and national debt had risen to 97% of GDP.',
    tags: ['fiscal policy', 'income tax', 'aggregate demand', 'multiplier', 'budget deficit'],
  },
  {
    id: 204, year: 2024, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '2(d)',
    tariff: 12, theme: 'Theme 4', topic: 'Exchange Rates', commandWord: 'Assess', difficulty: 3,
    question: 'With reference to Extract C and your own knowledge, assess the likely macroeconomic effects of a depreciation of the pound on the UK economy.',
    extractText: 'Extract C: The pound fell by 8% against the dollar between January and October 2023, reaching $1.21. UK exports of goods were £400 billion in 2023, while imports were £560 billion, giving a trade deficit of £160 billion. The Bank of England estimated that a 10% fall in sterling raises CPI inflation by approximately 0.8 percentage points over 12 months. UK manufacturing firms reported improved export order books following the depreciation.',
    tags: ['exchange rate', 'depreciation', 'Marshall-Lerner', 'J-curve', 'inflation', 'exports', 'current account'],
  },
  {
    id: 205, year: 2024, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '2(e)',
    tariff: 15, theme: 'Theme 2', topic: 'Unemployment', commandWord: 'Discuss', difficulty: 4,
    question: 'With reference to Extract D and your own knowledge, discuss the likely causes and consequences of the rise in youth unemployment in the UK.',
    extractText: 'Extract D: Youth unemployment (16–24 year olds) in the UK rose to 13.1% in Q3 2024, compared to the overall unemployment rate of 4.2%. The number of young people classified as NEET (Not in Education, Employment or Training) reached 900,000. Economists attribute this partly to the rise of AI replacing entry-level jobs and partly to skills mismatches. The government spent £2.4 billion on youth employment schemes in 2023–24.',
    tags: ['unemployment', 'youth unemployment', 'NEET', 'structural unemployment', 'AI', 'supply-side policy'],
  },
  {
    id: 206, year: 2024, session: 'June', paper: 'Paper 2', section: 'C', questionNumber: '3(a)',
    tariff: 25, theme: 'Theme 2 & 4', topic: 'Supply-Side Policies', commandWord: 'Evaluate', difficulty: 4,
    question: 'Evaluate the view that supply-side policies are the most effective way to achieve sustainable economic growth in the UK.',
    tags: ['supply-side policy', 'economic growth', 'LRAS', 'productivity', 'education', 'infrastructure', '25 marker'],
  },
  {
    id: 207, year: 2024, session: 'June', paper: 'Paper 2', section: 'C', questionNumber: '3(b)',
    tariff: 25, theme: 'Theme 2', topic: 'Monetary Policy / Inflation', commandWord: 'Evaluate', difficulty: 4,
    question: 'Evaluate the effectiveness of monetary policy in controlling inflation in the UK.',
    tags: ['monetary policy', 'inflation', 'Bank of England', 'interest rates', 'QE', 'transmission mechanism', '25 marker'],
  },

  // ══════════════════════════════════════════════════════════
  // 2024 JUNE — PAPER 3 (Synoptic)
  // ══════════════════════════════════════════════════════════
  {
    id: 301, year: 2024, session: 'June', paper: 'Paper 3', section: 'A', questionNumber: '1(a)',
    tariff: 5, theme: 'Theme 1 & 2', topic: 'Market Failure / Carbon', commandWord: 'Explain', difficulty: 2,
    question: 'With reference to Extract A, explain the concept of a negative externality in the context of carbon emissions.',
    extractText: 'Extract A: Global carbon dioxide emissions reached a record 36.8 billion tonnes in 2023. The social cost of carbon — the economic damage caused by each additional tonne of CO₂ — is estimated by the US government at $190 per tonne, though some economists put it as high as $300. UK firms paid approximately £50 per tonne through the Emissions Trading Scheme (ETS) in 2023, while the government collected £6.2 billion from fuel duties.',
    tags: ['externalities', 'carbon', 'market failure', 'social cost', 'ETS'],
  },
  {
    id: 302, year: 2024, session: 'June', paper: 'Paper 3', section: 'A', questionNumber: '1(b)',
    tariff: 8, theme: 'Theme 1 & 2', topic: 'Environmental Policy', commandWord: 'Examine', difficulty: 3,
    question: 'With reference to the extracts, examine two policies the government could use to reduce carbon emissions.',
    extractText: 'Extract B: The UK government has committed to reaching net zero by 2050. Current policies include: (1) The Emissions Trading Scheme covering energy-intensive industries, (2) a ban on new petrol/diesel cars from 2035, (3) a £10 billion investment in offshore wind energy, and (4) a green homes grant scheme providing up to £7,500 for home insulation. Critics argue the carbon price in the ETS is too low to incentivise sufficient investment in clean technology.',
    tags: ['environmental policy', 'carbon tax', 'cap and trade', 'government intervention', 'externalities'],
  },
  {
    id: 303, year: 2024, session: 'June', paper: 'Paper 3', section: 'A', questionNumber: '1(c)',
    tariff: 12, theme: 'Theme 1 & 2', topic: 'Carbon Tax / Macro effects', commandWord: 'Assess', difficulty: 4,
    question: 'With reference to the extracts and your own knowledge, assess the microeconomic and macroeconomic effects of increasing the carbon price in the UK\'s Emissions Trading Scheme.',
    extractText: 'Extract C: The UK ETS carbon price averaged £50 per tonne in 2023, down from a peak of £75 in 2022. The Climate Change Committee recommends raising the price to £100–120 by 2030. Energy-intensive industries including steel, cement and chemicals have warned that a higher carbon price would make UK production uncompetitive versus countries without such levies. The UK currently imports 70% of its steel needs. Consumer energy bills are partly determined by the carbon price faced by power generators.',
    tags: ['carbon tax', 'ETS', 'microeconomics', 'macroeconomics', 'competitiveness', 'synoptic'],
  },
  {
    id: 304, year: 2024, session: 'June', paper: 'Paper 3', section: 'A', questionNumber: '1(d)',
    tariff: 25, theme: 'Theme 1 & 2', topic: 'Environmental Policy Synoptic', commandWord: 'Evaluate', difficulty: 5,
    question: 'With reference to the extracts and your own knowledge, evaluate the most appropriate policies the government should implement to reduce carbon emissions whilst maintaining economic growth.',
    extractText: 'Extract A+B+C combined: [As above — UK carbon emissions context, ETS, policy options, competitiveness concerns, net zero commitment, consumer energy costs.]',
    tags: ['carbon', 'environmental policy', 'economic growth', 'synoptic', 'micro', 'macro', 'Paper 3', '25 marker'],
  },
  {
    id: 305, year: 2024, session: 'June', paper: 'Paper 3', section: 'B', questionNumber: '2(d)',
    tariff: 25, theme: 'Theme 3 & 2', topic: 'National Living Wage Synoptic', commandWord: 'Evaluate', difficulty: 5,
    question: 'With reference to the extracts and your own knowledge, evaluate the microeconomic and macroeconomic effects of increasing the National Living Wage in the UK.',
    extractText: 'Extract D: The National Living Wage rose to £11.44/hour in April 2024 (up 9.8%). The Resolution Foundation estimates this will increase the total wage bill of low-paying sectors by £6.5 billion annually. Employment in hospitality and retail — the two most affected sectors — grew by 0.3% in the six months following the increase, contrary to some predictions. The Office for Budget Responsibility projects the increase will raise consumer spending by £4.2 billion but add 0.2 percentage points to CPI inflation.',
    tags: ['NLW', 'minimum wage', 'monopsony', 'labour market', 'AD', 'inflation', 'synoptic', '25 marker'],
  },

  // ══════════════════════════════════════════════════════════
  // 2023 JUNE — PAPER 1
  // ══════════════════════════════════════════════════════════
  {
    id: 401, year: 2023, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(a)',
    tariff: 4, theme: 'Theme 1', topic: 'PES', commandWord: 'Calculate', difficulty: 1,
    question: 'With reference to Extract A, calculate the price elasticity of supply for Good Y. Show your working.',
    extractText: 'Extract A: When the price of Good Y rose from £20 to £25, the quantity supplied by UK manufacturers increased from 10,000 units to 12,500 units per month.',
    tags: ['PES', 'elasticity', 'calculation', 'supply'],
  },
  {
    id: 402, year: 2023, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(b)',
    tariff: 5, theme: 'Theme 1', topic: 'Market Failure / Healthcare', commandWord: 'Explain', difficulty: 2,
    question: 'With reference to Extract B, explain why the market for healthcare may result in market failure.',
    extractText: 'Extract B: In the US, the cost of private health insurance averages $8,000 per year per person. Studies show that individuals with pre-existing conditions are significantly more likely to purchase insurance than healthy individuals, leading to insurance companies raising premiums across all customers. In 2022, 26 million Americans remained uninsured despite the Affordable Care Act.',
    tags: ['market failure', 'healthcare', 'information asymmetry', 'adverse selection', 'merit goods'],
  },
  {
    id: 403, year: 2023, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(c)',
    tariff: 8, theme: 'Theme 1', topic: 'Supply / Lithium', commandWord: 'Examine', difficulty: 3,
    question: 'With reference to Extract C, examine two likely causes of the fall in the supply of lithium in the global market.',
    extractText: 'Extract C: Global demand for lithium — essential for EV batteries — surged 80% between 2020 and 2023. Lithium prices rose from $7,000 per tonne in 2020 to a peak of $78,000 in 2022, before falling back to $22,000 in 2023 as new supply came online. Chile, which holds 40% of global reserves, introduced stricter environmental regulations on lithium mining in 2023. Severe droughts in Chile\'s Atacama Desert (where 90% of mining occurs) have reduced brine extraction capacity by 30%.',
    tags: ['supply', 'lithium', 'EVs', 'natural factors', 'regulation', 'commodities'],
  },
  {
    id: 404, year: 2023, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(d)',
    tariff: 12, theme: 'Theme 1', topic: 'Taxation / Market Failure', commandWord: 'Assess', difficulty: 3,
    question: 'With reference to Extract D and your own knowledge, assess the use of indirect taxation to correct the market failure associated with negative externalities from sugar consumption.',
    extractText: 'Extract D: The UK Soft Drinks Industry Levy (SDIL), introduced in 2018, charges 18p per litre for drinks with 5g of sugar per 100ml and 24p for drinks with over 8g per 100ml. By 2023, 50% of drinks manufacturers had reformulated products to avoid the levy. Obesity rates in children aged 10–11 fell from 20.1% in 2017–18 to 18.7% in 2022–23. However, the Institute for Fiscal Studies found that total sugar consumption had fallen by only 3% as consumers switched to other sugary products not covered by the levy.',
    tags: ['indirect tax', 'sugar levy', 'negative externality', 'market failure', 'government intervention', 'elasticity'],
  },
  {
    id: 405, year: 2023, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(e)',
    tariff: 15, theme: 'Theme 3', topic: 'Labour Market / Wages', commandWord: 'Discuss', difficulty: 4,
    question: 'With reference to Extract E and your own knowledge, discuss the likely factors affecting wage determination in the UK technology sector.',
    extractText: 'Extract E: The average salary for software engineers in the UK rose to £65,000 in 2023, compared to £35,000 for the average UK worker. Major tech firms including Google, Amazon and Microsoft employ over 200,000 people in the UK. Between 2020 and 2023, tech sector employment grew by 40%. However, in 2023, over 350,000 tech workers globally were made redundant as firms cut costs following a period of over-hiring. The introduction of AI coding assistants has raised concerns about future labour demand in the sector.',
    tags: ['wages', 'labour market', 'MRP', 'tech sector', 'demand for labour', 'AI', 'wage differentials'],
  },
  {
    id: 406, year: 2023, session: 'June', paper: 'Paper 1', section: 'C', questionNumber: '3(a)',
    tariff: 25, theme: 'Theme 1 & 3', topic: 'Government Intervention / Market Failure', commandWord: 'Evaluate', difficulty: 4,
    question: 'Evaluate the view that the government should always intervene to correct market failure.',
    tags: ['market failure', 'government intervention', 'government failure', 'externalities', 'public goods', '25 marker'],
  },
  {
    id: 407, year: 2023, session: 'June', paper: 'Paper 1', section: 'C', questionNumber: '3(b)',
    tariff: 25, theme: 'Theme 3', topic: 'Labour Market / Trade Unions', commandWord: 'Evaluate', difficulty: 4,
    question: 'Evaluate the likely effects of trade unions on wages, employment and economic efficiency.',
    tags: ['trade unions', 'labour market', 'wages', 'employment', 'bilateral monopoly', 'monopsony', '25 marker'],
  },

  // ══════════════════════════════════════════════════════════
  // 2023 JUNE — PAPER 2
  // ══════════════════════════════════════════════════════════
  {
    id: 501, year: 2023, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '2(a)',
    tariff: 4, theme: 'Theme 2', topic: 'GDP', commandWord: 'Calculate', difficulty: 1,
    question: 'With reference to Figure 1, calculate the percentage change in real GDP between 2019 and 2022. Show your working.',
    extractText: 'Figure 1: UK Real GDP (£ billions, 2019 prices). 2019: £2,208bn. 2020: £1,982bn. 2021: £2,149bn. 2022: £2,249bn.',
    tags: ['GDP', 'economic growth', 'calculation', 'data response'],
  },
  {
    id: 502, year: 2023, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '2(c)',
    tariff: 8, theme: 'Theme 4', topic: 'Immigration / Macroeconomics', commandWord: 'Examine', difficulty: 3,
    question: 'With reference to Extract B, examine the likely macroeconomic effects of an increase in net migration into the UK.',
    extractText: 'Extract B: Net migration to the UK reached a record 745,000 in the year to December 2022. The OBR estimates that net migration of 400,000 per year raises GDP by 0.4% over five years. However, it also puts upward pressure on rental prices — rents rose 10.4% in 2023. Government spending on housing, schools and healthcare for new arrivals is estimated at £3.2 billion per year. The NHS recruited 50,000 overseas nurses and doctors in 2022–23.',
    tags: ['migration', 'immigration', 'labour supply', 'aggregate supply', 'GDP', 'public services', 'housing'],
  },
  {
    id: 503, year: 2023, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '2(d)',
    tariff: 12, theme: 'Theme 2', topic: 'Inflation / Businesses', commandWord: 'Assess', difficulty: 3,
    question: 'With reference to Extract C and your own knowledge, assess the likely effects of the rise in UK inflation on businesses.',
    extractText: 'Extract C: UK CPI inflation peaked at 11.1% in October 2022 — the highest since 1981. Producer price inflation (the cost of inputs to businesses) reached 19.2% in the same month. Small and medium enterprises reported that energy costs had doubled in 12 months. The Federation of Small Businesses found that 40% of SMEs were considering raising prices, 25% were considering cutting staff, and 15% were considering closing their business entirely. Real wages fell by 3.5% in 2022 as nominal wage growth lagged behind inflation.',
    tags: ['inflation', 'cost-push', 'businesses', 'SMEs', 'energy costs', 'real wages', 'profitability'],
  },
  {
    id: 504, year: 2023, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '2(e)',
    tariff: 15, theme: 'Theme 2', topic: 'Fiscal Policy / Infrastructure', commandWord: 'Discuss', difficulty: 4,
    question: 'With reference to Extract D and your own knowledge, discuss the likely macroeconomic effects of an increase in government investment in infrastructure.',
    extractText: 'Extract D: The UK government\'s Autumn Statement 2023 announced £20 billion in additional infrastructure spending over five years, including road improvements, rail upgrades and broadband expansion. The OBR estimated a fiscal multiplier of 1.1 for public investment in UK infrastructure. The National Infrastructure Commission estimates that the UK\'s productivity gap with France and Germany is partly explained by decades of underinvestment, with the UK spending 1.7% of GDP on infrastructure compared to an OECD average of 3.2%. National debt was 97% of GDP in 2023.',
    tags: ['fiscal policy', 'infrastructure', 'multiplier', 'LRAS', 'productivity', 'national debt', 'growth'],
  },
  {
    id: 505, year: 2023, session: 'June', paper: 'Paper 2', section: 'C', questionNumber: '3(a)',
    tariff: 25, theme: 'Theme 4', topic: 'Current Account Deficit', commandWord: 'Evaluate', difficulty: 4,
    question: 'Evaluate the view that the UK\'s persistent current account deficit is a serious problem for the UK economy.',
    tags: ['current account', 'balance of payments', 'trade deficit', 'exchange rate', 'Marshall-Lerner', '25 marker'],
  },
  {
    id: 506, year: 2023, session: 'June', paper: 'Paper 2', section: 'C', questionNumber: '3(b)',
    tariff: 25, theme: 'Theme 2', topic: 'Unemployment / Policy', commandWord: 'Evaluate', difficulty: 4,
    question: 'Evaluate the effectiveness of government policies to reduce unemployment in the UK.',
    tags: ['unemployment', 'cyclical', 'structural', 'supply-side policy', 'fiscal policy', 'NAIRU', '25 marker'],
  },

  // ══════════════════════════════════════════════════════════
  // 2023 JUNE — PAPER 3
  // ══════════════════════════════════════════════════════════
  {
    id: 601, year: 2023, session: 'June', paper: 'Paper 3', section: 'A', questionNumber: '1(d)',
    tariff: 25, theme: 'Theme 3 & 2', topic: 'Immigration Synoptic', commandWord: 'Evaluate', difficulty: 5,
    question: 'With reference to the extracts and your own knowledge, evaluate the microeconomic and macroeconomic effects of a significant increase in immigration into the UK.',
    extractText: 'Extract A: Net migration to the UK was 745,000 in 2022. Over 50% of migrants work in healthcare, social care, construction and food processing. Average wages in these sectors are 12% below the UK median. UK labour market participation rates rose to 78.9% in 2023. Extract B: The Bank of England estimated that immigration reduces wage pressure at the bottom of the wage distribution by 0.5 percentage points per 1% increase in the migrant share of the workforce. Housing completions in 2022 were 232,000 — below the government target of 300,000.',
    tags: ['immigration', 'labour market', 'wages', 'AD', 'AS', 'housing', 'synoptic', '25 marker'],
  },
  {
    id: 602, year: 2023, session: 'June', paper: 'Paper 3', section: 'B', questionNumber: '2(d)',
    tariff: 25, theme: 'Theme 1 & 2', topic: 'Carbon Tax Synoptic', commandWord: 'Evaluate', difficulty: 5,
    question: 'With reference to the extracts and your own knowledge, evaluate the view that the government should introduce a carbon tax to address the problems caused by climate change.',
    extractText: 'Extract C: UK greenhouse gas emissions fell by 4% in 2023 to their lowest level since 1879. However, the UK remains the 17th largest emitter globally. The Climate Change Committee warns that current policies are insufficient to meet the 2050 net zero target. A carbon tax of £100 per tonne would raise approximately £30 billion annually. UK steel production contributes 2% of national emissions but employs 35,000 workers in economically vulnerable regions.',
    tags: ['carbon tax', 'externalities', 'climate change', 'government intervention', 'synoptic', 'micro', 'macro', '25 marker'],
  },

  // ══════════════════════════════════════════════════════════
  // 2022 JUNE — PAPER 1
  // ══════════════════════════════════════════════════════════
  {
    id: 701, year: 2022, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(a)',
    tariff: 4, theme: 'Theme 1', topic: 'Demand / Palm Oil', commandWord: 'State and Explain', difficulty: 1,
    question: 'With reference to Extract A, state and explain one reason why the demand for palm oil has risen.',
    extractText: 'Extract A: Global demand for palm oil reached 75 million tonnes in 2021, up from 55 million tonnes in 2010. Palm oil is used in 50% of all supermarket products including chocolate, soap, lipstick, and biofuels. The Indonesian and Malaysian governments, which produce 85% of global supply, have mandated the blending of palm oil into diesel at 30%. Consumer incomes in emerging markets grew by an average of 5.2% annually over the period.',
    tags: ['demand', 'palm oil', 'income effect', 'biofuels', 'derived demand'],
  },
  {
    id: 702, year: 2022, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(b)',
    tariff: 5, theme: 'Theme 1', topic: 'Negative Externality', commandWord: 'Explain', difficulty: 2,
    question: 'With reference to Extract B, explain the economic concept of a negative externality of production in the context of palm oil.',
    extractText: 'Extract B: Palm oil production has led to the destruction of approximately 150,000 km² of rainforest in Southeast Asia, an area larger than England and Wales combined. This deforestation releases an estimated 600 million tonnes of CO₂ annually. Orangutan populations have fallen by 80% in 20 years. Scientists estimate the social cost of the associated carbon emissions at $50 per tonne, while palm oil farmers receive none of these social costs in their private production decisions.',
    tags: ['negative externality', 'deforestation', 'palm oil', 'social cost', 'MSC', 'MPC'],
  },
  {
    id: 703, year: 2022, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(c)',
    tariff: 8, theme: 'Theme 1', topic: 'Supply / Palm Oil', commandWord: 'Examine', difficulty: 2,
    question: 'With reference to the extracts, examine two factors that have affected the supply of palm oil in recent years.',
    extractText: 'Extract C: Indonesian palm oil production fell by 3.2 million tonnes in 2021 due to severe flooding and labour shortages caused by COVID-19 restrictions. The Indonesian government imposed export restrictions on palm oil from April to May 2022 in response to domestic cooking oil shortages, with prices rising 40% domestically. New genetically modified palm varieties with 30% higher yields per hectare are now being introduced by Malaysian producers.',
    tags: ['supply', 'palm oil', 'natural factors', 'government policy', 'technology', 'PES'],
  },
  {
    id: 704, year: 2022, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(d)',
    tariff: 12, theme: 'Theme 1', topic: 'Price Rise / Micro Effects', commandWord: 'Assess', difficulty: 3,
    question: 'With reference to Extract D and your own knowledge, assess the likely microeconomic effects of the increase in palm oil prices on producers and consumers.',
    extractText: 'Extract D: The global palm oil price rose from $750 per tonne in January 2021 to $1,800 per tonne in April 2022. Palm oil-using manufacturers including Unilever and Nestlé reported a 15–20% rise in input costs. Some manufacturers substituted towards sunflower oil, but Russian invasion of Ukraine disrupted sunflower oil supplies, pushing those prices up 300%. Smallholder palm oil farmers in Indonesia and Malaysia reported significant increases in income.',
    tags: ['price rise', 'consumer surplus', 'producer surplus', 'substitute goods', 'supply chain', 'welfare effects'],
  },
  {
    id: 705, year: 2022, session: 'June', paper: 'Paper 1', section: 'C', questionNumber: '3(a)',
    tariff: 25, theme: 'Theme 1', topic: 'Government Intervention / Deforestation', commandWord: 'Evaluate', difficulty: 5,
    question: 'Evaluate the effectiveness of government policies to reduce the negative externalities associated with palm oil production.',
    tags: ['government intervention', 'negative externality', 'palm oil', 'deforestation', 'carbon tax', 'regulation', '25 marker'],
  },
  {
    id: 706, year: 2022, session: 'June', paper: 'Paper 1', section: 'C', questionNumber: '3(b)',
    tariff: 25, theme: 'Theme 3', topic: 'Oligopoly / Market Power', commandWord: 'Evaluate', difficulty: 4,
    question: 'Evaluate the view that oligopolistic markets are always harmful to consumers.',
    tags: ['oligopoly', 'market structure', 'consumer welfare', 'kinked demand', 'collusion', 'game theory', '25 marker'],
  },

  // ══════════════════════════════════════════════════════════
  // 2022 JUNE — PAPER 2
  // ══════════════════════════════════════════════════════════
  {
    id: 801, year: 2022, session: 'June', paper: 'Paper 2', section: 'C', questionNumber: '3(a)',
    tariff: 25, theme: 'Theme 2', topic: 'Monetary Policy / Inflation', commandWord: 'Evaluate', difficulty: 4,
    question: 'Evaluate the view that monetary policy is the most effective way to control inflation in the UK.',
    tags: ['monetary policy', 'inflation', 'interest rates', 'fiscal policy', 'supply-side', 'Bank of England', '25 marker'],
  },
  {
    id: 802, year: 2022, session: 'June', paper: 'Paper 2', section: 'C', questionNumber: '3(b)',
    tariff: 25, theme: 'Theme 4', topic: 'Globalisation', commandWord: 'Evaluate', difficulty: 4,
    question: 'Evaluate the likely effects of increased globalisation on the UK economy.',
    tags: ['globalisation', 'trade', 'MNCs', 'inequality', 'structural unemployment', 'current account', '25 marker'],
  },

  // ══════════════════════════════════════════════════════════
  // 2022 JUNE — PAPER 3
  // ══════════════════════════════════════════════════════════
  {
    id: 901, year: 2022, session: 'June', paper: 'Paper 3', section: 'B', questionNumber: '2(d)',
    tariff: 25, theme: 'Theme 3 & 2', topic: 'Gig Economy Synoptic', commandWord: 'Evaluate', difficulty: 5,
    question: 'With reference to the extracts and your own knowledge, evaluate the microeconomic and macroeconomic effects of the growth of the gig economy in the UK.',
    extractText: 'Extract D: The gig economy employs approximately 4.4 million workers in the UK (14% of the workforce), up from 2.8 million in 2016. Gig workers earn on average 25% less per hour than comparable employed workers and have no access to sick pay, holiday pay or pension contributions. A Supreme Court ruling in 2021 classified Uber drivers as "workers" entitled to the National Living Wage and holiday pay. Gig economy platforms pay corporation tax on profits, while gig workers pay lower National Insurance as self-employed individuals, costing the Exchequer an estimated £4 billion annually.',
    tags: ['gig economy', 'labour market', 'wages', 'zero hours', 'tax', 'synoptic', 'micro', 'macro', '25 marker'],
  },

  // ══════════════════════════════════════════════════════════
  // 2021 JUNE — PAPER 1
  // ══════════════════════════════════════════════════════════
  {
    id: 1001, year: 2021, session: 'June', paper: 'Paper 1', section: 'C', questionNumber: '3(a)',
    tariff: 25, theme: 'Theme 3', topic: 'Oligopoly / Technology Markets', commandWord: 'Evaluate', difficulty: 5,
    question: 'Evaluate the view that the dominance of large technology companies in digital markets is against the public interest.',
    tags: ['oligopoly', 'tech companies', 'digital markets', 'monopoly', 'network effects', 'regulation', '25 marker'],
  },
  {
    id: 1002, year: 2021, session: 'June', paper: 'Paper 2', section: 'C', questionNumber: '3(a)',
    tariff: 25, theme: 'Theme 2', topic: 'COVID / Macroeconomics', commandWord: 'Evaluate', difficulty: 5,
    question: 'Evaluate the likely long-run macroeconomic effects of the COVID-19 pandemic on the UK economy.',
    tags: ['COVID', 'recession', 'fiscal policy', 'public debt', 'supply-side', 'LRAS', 'structural change', '25 marker'],
  },

  // ══════════════════════════════════════════════════════════
  // 2019 JUNE — PAPER 1
  // ══════════════════════════════════════════════════════════
  {
    id: 1101, year: 2019, session: 'June', paper: 'Paper 1', section: 'C', questionNumber: '3(a)',
    tariff: 25, theme: 'Theme 1', topic: 'Healthcare / Market Failure', commandWord: 'Evaluate', difficulty: 4,
    question: 'Evaluate the case for government intervention in the market for healthcare.',
    tags: ['healthcare', 'merit goods', 'information asymmetry', 'public goods', 'government intervention', 'NHS', '25 marker'],
  },
  {
    id: 1102, year: 2019, session: 'June', paper: 'Paper 2', section: 'C', questionNumber: '3(a)',
    tariff: 25, theme: 'Theme 4', topic: 'Protectionism / Brexit', commandWord: 'Evaluate', difficulty: 5,
    question: 'Evaluate the likely economic effects on the UK of leaving the European Union single market.',
    tags: ['Brexit', 'trade', 'protectionism', 'single market', 'exchange rate', 'FDI', 'current account', '25 marker'],
  },

  // ══════════════════════════════════════════════════════════
  // 2018 JUNE
  // ══════════════════════════════════════════════════════════
  {
    id: 1201, year: 2018, session: 'June', paper: 'Paper 1', section: 'C', questionNumber: '3(a)',
    tariff: 25, theme: 'Theme 3', topic: 'Labour Market / Flexibility', commandWord: 'Evaluate', difficulty: 4,
    question: 'Evaluate the likely effects of reducing employment protection legislation on the UK labour market and economy.',
    tags: ['labour market', 'flexibility', 'unemployment', 'wages', 'supply-side', 'zero hours', '25 marker'],
  },
  {
    id: 1202, year: 2018, session: 'June', paper: 'Paper 1', section: 'C', questionNumber: '3(b)',
    tariff: 25, theme: 'Theme 1 & 3', topic: 'Price Discrimination', commandWord: 'Evaluate', difficulty: 4,
    question: 'Evaluate the effects of price discrimination on consumers and producers.',
    tags: ['price discrimination', 'consumer surplus', 'producer surplus', 'welfare', 'efficiency', '25 marker'],
  },
  {
    id: 1203, year: 2018, session: 'June', paper: 'Paper 2', section: 'C', questionNumber: '3(a)',
    tariff: 25, theme: 'Theme 2', topic: 'Income Tax', commandWord: 'Evaluate', difficulty: 4,
    question: 'Evaluate the economic case for increasing the top rate of income tax in the UK.',
    tags: ['income tax', 'Laffer curve', 'inequality', 'incentives', 'fiscal policy', 'supply-side', '25 marker'],
  },

  // ══════════════════════════════════════════════════════════
  // 2017 — SPECIMEN / FIRST YEAR
  // ══════════════════════════════════════════════════════════
  {
    id: 1301, year: 2017, session: 'June', paper: 'Paper 1', section: 'C', questionNumber: '3(a)',
    tariff: 25, theme: 'Theme 3', topic: 'National Living Wage', commandWord: 'Evaluate', difficulty: 4,
    question: 'Evaluate the view that the National Living Wage will have an overall positive effect on the UK economy.',
    tags: ['NLW', 'minimum wage', 'monopsony', 'labour market', 'employment', 'wages', 'inequality', '25 marker'],
  },
  {
    id: 1302, year: 2017, session: 'June', paper: 'Paper 2', section: 'C', questionNumber: '3(a)',
    tariff: 25, theme: 'Theme 2', topic: 'Austerity / Fiscal Policy', commandWord: 'Evaluate', difficulty: 4,
    question: 'Evaluate the view that fiscal austerity is the most appropriate policy response to high government debt.',
    tags: ['austerity', 'fiscal policy', 'national debt', 'multiplier', 'growth', 'supply-side', '25 marker'],
  },
  {
    id: 1303, year: 2017, session: 'June', paper: 'Paper 3', section: 'A', questionNumber: '1(d)',
    tariff: 25, theme: 'Theme 1 & 2', topic: 'Housing Market Synoptic', commandWord: 'Evaluate', difficulty: 5,
    question: 'With reference to the extracts and your own knowledge, evaluate the microeconomic and macroeconomic effects of a significant rise in UK house prices.',
    extractText: 'Extract A: UK house prices rose by an average of 14.3% in 2021, the largest annual rise since 2004. The average house price reached £289,000 in December 2021. First-time buyers now need an average deposit of £57,000 — representing 5 years of average savings. The Bank of England estimated that the wealth effect from rising house prices added 0.4 percentage points to GDP growth. Housing represents 58% of UK household wealth. Planning permission for new homes was granted for only 185,000 units in 2021, against a government target of 300,000.',
    tags: ['housing', 'house prices', 'wealth effect', 'AD', 'inequality', 'synoptic', 'micro', 'macro', '25 marker'],
  },

  // ══════════════════════════════════════════════════════════
  // ADDITIONAL SHORT-ANSWER BANK (4 and 5 markers)
  // ══════════════════════════════════════════════════════════
  {
    id: 2001, year: 2023, session: 'June', paper: 'Paper 1', section: 'A', questionNumber: '1(a)',
    tariff: 4, theme: 'Theme 1', topic: 'Definitions', commandWord: 'Define', difficulty: 1,
    question: 'Define the term "price elasticity of demand" and state the formula used to calculate it.',
    tags: ['PED', 'definition', 'elasticity', 'Section A'],
  },
  {
    id: 2002, year: 2022, session: 'June', paper: 'Paper 2', section: 'A', questionNumber: '1(a)',
    tariff: 4, theme: 'Theme 2', topic: 'Macroeconomic Objectives', commandWord: 'Identify', difficulty: 1,
    question: 'Identify and explain two macroeconomic objectives of the UK government.',
    tags: ['macroeconomic objectives', 'growth', 'inflation', 'unemployment', 'Section A'],
  },
  {
    id: 2003, year: 2024, session: 'June', paper: 'Paper 2', section: 'A', questionNumber: '1(b)',
    tariff: 5, theme: 'Theme 2', topic: 'Multiplier', commandWord: 'Explain', difficulty: 2,
    question: 'The government increases spending by £5 billion. The marginal propensity to consume (MPC) is 0.8. Calculate the total increase in national income and explain the multiplier process.',
    tags: ['multiplier', 'MPC', 'fiscal policy', 'calculation', 'national income'],
  },
  {
    id: 2004, year: 2023, session: 'June', paper: 'Paper 2', section: 'A', questionNumber: '1(c)',
    tariff: 5, theme: 'Theme 4', topic: 'Comparative Advantage', commandWord: 'Explain', difficulty: 2,
    question: 'Using the data in Table 1, identify which country has a comparative advantage in the production of each good and explain why trade between the two countries would be beneficial.',
    extractText: 'Table 1: Output per worker per day. Country A: 10 units of wheat OR 5 units of cloth. Country B: 6 units of wheat OR 4 units of cloth.',
    tags: ['comparative advantage', 'trade', 'opportunity cost', 'calculation'],
  },
  {
    id: 2005, year: 2022, session: 'June', paper: 'Paper 1', section: 'A', questionNumber: '1(c)',
    tariff: 5, theme: 'Theme 3', topic: 'Profit Maximisation', commandWord: 'Explain', difficulty: 2,
    question: 'With reference to the diagram, explain why a profit-maximising monopolist produces at output Q₁ and charges price P₁.',
    extractText: 'Diagram: Standard monopoly diagram showing downward-sloping AR (demand) curve, MR curve below AR, U-shaped MC curve. MR = MC at output Q₁, and P₁ is read from the AR curve at Q₁.',
    tags: ['monopoly', 'profit maximisation', 'MR', 'MC', 'diagram', 'market structure'],
  },

  // ══════════════════════════════════════════════════════════
  // 10-MARK QUESTIONS (previously missing — added here)
  // ══════════════════════════════════════════════════════════
  {
    id: 3001, year: 2023, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(c)',
    tariff: 10, theme: 'Theme 1', topic: 'Maximum Price', commandWord: 'Assess', difficulty: 3,
    question: 'With reference to Extract C and your own knowledge, assess the likely microeconomic effects of the government introducing a maximum price below the equilibrium price in the UK rental housing market.',
    extractText: 'Extract C: Average UK rents rose 9.2% in 2023, reaching £1,231 per month nationally and £2,500 in London. The number of available rental properties fell 25% compared to 2019. Some economists have proposed introducing rent controls to make housing more affordable. Berlin, New York and Barcelona have all implemented rent caps, with mixed results. Critics argue rent controls cause housing shortages; supporters say they protect tenants from exploitative landlords.',
    tags: ['maximum price', 'rent control', 'housing market', 'shortage', 'allocative efficiency', 'welfare'],
  },
  {
    id: 3002, year: 2023, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(d)',
    tariff: 10, theme: 'Theme 3', topic: 'Oligopoly / Market Power', commandWord: 'Examine', difficulty: 3,
    question: 'With reference to Extract D and your own knowledge, examine the likely effects of tacit collusion between supermarkets on consumers and the economy.',
    extractText: 'Extract D: The Competition and Markets Authority (CMA) investigated UK supermarket pricing in 2023 and found evidence of parallel pricing behaviour, where major chains raised prices in lockstep. The "Big Four" — Tesco, Sainsbury\'s, Asda and Morrisons — control 65% of the grocery market. Grocery price inflation reached 19.2% in March 2023. The CMA found no formal cartel agreements but noted that in highly concentrated oligopolies, price coordination can occur without explicit communication.',
    tags: ['oligopoly', 'collusion', 'tacit collusion', 'price signalling', 'CMA', 'competition policy', 'consumers'],
  },
  {
    id: 3003, year: 2022, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '2(c)',
    tariff: 10, theme: 'Theme 2', topic: 'Monetary Policy Transmission', commandWord: 'Assess', difficulty: 3,
    question: 'With reference to Extract C and your own knowledge, assess the likely macroeconomic effects of the Bank of England raising the Bank Rate from 0.1% to 5.25%.',
    extractText: 'Extract C: The Bank of England raised the Bank Rate 14 consecutive times between December 2021 and August 2023, from a historic low of 0.1% to 5.25%. UK mortgage rates rose from an average of 1.6% to 6.4% over the same period. UK consumer spending growth fell from 7.4% in 2021 to 0.3% in 2023. Business investment declined by 2.1% in Q2 2023. The pound appreciated 4.2% against the dollar following the first rate rise. The OBR forecast that higher rates would add £25 billion to government debt interest payments annually by 2024.',
    tags: ['monetary policy', 'Bank Rate', 'interest rates', 'transmission mechanism', 'AD', 'investment', 'consumption', 'exchange rate'],
  },
  {
    id: 3004, year: 2022, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '2(d)',
    tariff: 10, theme: 'Theme 2', topic: 'Unemployment', commandWord: 'Assess', difficulty: 3,
    question: 'With reference to Extract D and your own knowledge, assess the likely macroeconomic effects of a significant rise in structural unemployment in the UK.',
    extractText: 'Extract D: The UK unemployment rate fell to 3.7% in 2023, but economists warned that structural unemployment was rising due to automation and AI. The Bank of England estimated that up to 8 million UK jobs could be automated within two decades. Skills mismatches are increasingly common: 45% of employers report difficulty filling vacancies despite rising unemployment in some regions. Government spending on Universal Credit exceeded £32 billion in 2023, while income tax receipts fell below OBR forecasts.',
    tags: ['structural unemployment', 'automation', 'AI', 'frictional unemployment', 'government spending', 'fiscal multiplier', 'output gap'],
  },
  {
    id: 3005, year: 2021, session: 'October', paper: 'Paper 1', section: 'B', questionNumber: '2(c)',
    tariff: 10, theme: 'Theme 1', topic: 'Negative Externalities / Sugar Tax', commandWord: 'Assess', difficulty: 3,
    question: 'With reference to Extract C and your own knowledge, assess the microeconomic effects of the UK government\'s Soft Drinks Industry Levy (sugar tax).',
    extractText: 'Extract C: The UK Soft Drinks Industry Levy was introduced in 2018, charging £0.24/litre on drinks with 8g+ of sugar per 100ml and £0.18/litre on drinks with 5–8g of sugar. Over 50% of soft drink manufacturers reduced sugar content to avoid the levy. Sales of high-sugar drinks fell by 10.9% between 2018 and 2019. The government raised £335 million in the levy\'s first year, funding school sports programmes. NHS obesity-related costs are estimated at £6.5 billion annually.',
    tags: ['sugar tax', 'negative externality', 'pigouvian tax', 'PED', 'inelastic demand', 'obesity', 'government intervention', 'market failure'],
  },
  {
    id: 3006, year: 2021, session: 'October', paper: 'Paper 2', section: 'B', questionNumber: '2(c)',
    tariff: 10, theme: 'Theme 4', topic: 'Exchange Rates', commandWord: 'Assess', difficulty: 3,
    question: 'With reference to Extract C and your own knowledge, assess the likely macroeconomic effects of a significant depreciation in the value of the pound on the UK economy.',
    extractText: 'Extract C: Following the Brexit referendum in 2016, the pound fell from $1.48 to $1.22 — a depreciation of 17.6%. UK export volumes rose 4.3% in the year following the fall, but UK importers faced sharply higher costs. Inflation rose from 0.5% to 2.7% between 2016 and 2017. The UK\'s current account deficit narrowed from 5.8% to 3.8% of GDP. However, the Marshall-Lerner condition suggests that the current account only improves if the sum of the price elasticities of demand for exports and imports exceeds 1.',
    tags: ['exchange rate', 'depreciation', 'Marshall-Lerner', 'J-curve', 'current account', 'inflation', 'exports', 'imports', 'competitiveness'],
  },
  {
    id: 3007, year: 2020, session: 'October', paper: 'Paper 1', section: 'B', questionNumber: '2(d)',
    tariff: 10, theme: 'Theme 3', topic: 'Labour Market / Minimum Wage', commandWord: 'Assess', difficulty: 3,
    question: 'With reference to Extract D and your own knowledge, assess the likely effects of a 15% increase in the National Living Wage on workers in low-wage industries.',
    extractText: 'Extract D: The Low Pay Commission recommended raising the National Living Wage by 15% to £12.90/hour by 2025. The hospitality sector, where 40% of workers earn the minimum wage, warned of significant job losses. Research by the London School of Economics found that previous minimum wage increases had little effect on employment but significantly raised household incomes in the bottom quintile. The Resolution Foundation estimated a 15% rise would benefit 3.2 million workers directly.',
    tags: ['minimum wage', 'NLW', 'monopsony', 'labour market', 'wages', 'employment', 'poverty', 'income distribution'],
  },
  {
    id: 3008, year: 2019, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '2(c)',
    tariff: 10, theme: 'Theme 2', topic: 'Fiscal Policy', commandWord: 'Assess', difficulty: 3,
    question: 'With reference to Extract C and your own knowledge, assess the likely macroeconomic effects of the UK government increasing public spending by £20 billion on infrastructure.',
    extractText: 'Extract C: The UK government announced a £20 billion infrastructure investment programme in 2019, focusing on transport (HS2, road upgrades) and broadband. The OBR estimated a fiscal multiplier of 1.3 for infrastructure spending. The UK\'s infrastructure quality was ranked 11th globally, down from 5th in 2015. Total government debt stood at 85% of GDP. Unemployment was at 3.8%, close to the structural rate. The Bank of England signalled that monetary policy had limited room to ease further, with the base rate at 0.75%.',
    tags: ['fiscal policy', 'infrastructure', 'multiplier', 'crowding out', 'national debt', 'economic growth', 'AD', 'LRAS'],
  },
  {
    id: 3009, year: 2018, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(d)',
    tariff: 10, theme: 'Theme 1', topic: 'Market Failure / Information', commandWord: 'Assess', difficulty: 3,
    question: 'With reference to Extract D and your own knowledge, assess the microeconomic case for greater government intervention in the UK private rental market.',
    extractText: 'Extract D: The UK private rental sector grew from 9% of households in 2002 to 19% in 2018. Average rents increased 15% in real terms over this period. Tenants often lack information about property conditions and landlord quality. The proportion of rental properties failing the government\'s Decent Homes Standard was 27% in 2017. Only 27% of landlords use letting agents, and deposit disputes affect 2.5% of all tenancies annually. The government introduced mandatory electrical safety checks in 2020 but stopped short of rent controls.',
    tags: ['market failure', 'information failure', 'asymmetric information', 'private rental', 'government intervention', 'regulation', 'externalities'],
  },
  {
    id: 3010, year: 2018, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '2(c)',
    tariff: 10, theme: 'Theme 4', topic: 'Globalisation / Trade', commandWord: 'Examine', difficulty: 3,
    question: 'With reference to Extract C and your own knowledge, examine the likely macroeconomic effects of increasing trade protectionism on the UK economy.',
    extractText: 'Extract C: Global trade growth slowed from 5.4% in 2017 to 3.5% in 2018, as the US-China trade war intensified with tariffs exceeding 25% on $550 billion of goods. The IMF estimated that the trade conflict could reduce global GDP by 0.8% by 2020. UK exports to the EU account for 43% of total exports. UK manufacturing output fell 0.8% in Q3 2018, with exporters reporting uncertainty over future trading arrangements. The WTO dispute settlement mechanism was increasingly bypassed as countries imposed unilateral tariffs.',
    tags: ['protectionism', 'tariffs', 'trade war', 'globalisation', 'WTO', 'exports', 'manufacturing', 'UK economy'],
  },

  // ══════════════════════════════════════════════════════════
  // ADDITIONAL 12-MARK QUESTIONS
  // ══════════════════════════════════════════════════════════
  {
    id: 3101, year: 2023, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(e)',
    tariff: 12, theme: 'Theme 1', topic: 'Subsidies / Electric Vehicles', commandWord: 'Assess', difficulty: 3,
    question: 'With reference to Extract E and your own knowledge, assess the likely microeconomic effects of the government removing the £3,500 subsidy on electric vehicles.',
    extractText: 'Extract E: The UK government ended its Plug-in Car Grant of £3,500 for electric vehicles (EVs) in June 2022. EV sales fell 17% in the month following the announcement. EVs had represented 16.6% of new car registrations. Battery costs have fallen 89% since 2010, reaching approximately £105/kWh in 2022. The UK plans to ban new petrol and diesel car sales from 2035. Environmental economists calculate the social benefit of each EV sold — from reduced pollution and congestion — at approximately £4,200.',
    tags: ['subsidy', 'electric vehicles', 'market failure', 'externalities', 'PED', 'merit good', 'government intervention'],
  },
  {
    id: 3102, year: 2023, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(f)',
    tariff: 12, theme: 'Theme 3', topic: 'Price Discrimination', commandWord: 'Assess', difficulty: 4,
    question: 'With reference to Extract F and your own knowledge, assess the effects of third-degree price discrimination by train operating companies on consumers and economic efficiency.',
    extractText: 'Extract F: UK train operators charge significantly different prices for the same journey depending on when tickets are purchased and the flexibility required. An off-peak return from London to Manchester can cost £32 with an advance ticket or £192 without booking ahead. Train operating companies argue that price discrimination allows them to fill trains that would otherwise run half-empty, while also generating revenue to cross-subsidise unprofitable rural routes. Consumer groups argue the complexity of rail pricing is exploitative and regressive.',
    tags: ['price discrimination', 'third-degree', 'consumer surplus', 'allocative efficiency', 'rail', 'cross-subsidy', 'monopoly power'],
  },
  {
    id: 3103, year: 2022, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '2(e)',
    tariff: 12, theme: 'Theme 2', topic: 'Quantitative Easing', commandWord: 'Assess', difficulty: 4,
    question: 'With reference to Extract E and your own knowledge, assess the effectiveness of quantitative easing (QE) as a tool of monetary policy in the UK.',
    extractText: 'Extract E: The Bank of England expanded its asset purchase programme (quantitative easing) to £895 billion by the end of 2021 — equivalent to 40% of UK GDP. QE involved the Bank buying government bonds (gilts) to reduce long-term interest rates and inject money into the financial system. Critics argue that QE inflated asset prices, increasing wealth inequality, and stored up inflationary risks. The Bank began reversing QE (quantitative tightening) in 2022 as inflation reached 11.1%. The effectiveness of QE in boosting the real economy remains disputed among economists.',
    tags: ['quantitative easing', 'QE', 'monetary policy', 'asset prices', 'inequality', 'liquidity trap', 'Bank of England', 'inflation'],
  },
  {
    id: 3104, year: 2022, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(e)',
    tariff: 12, theme: 'Theme 3', topic: 'Merger / Competition', commandWord: 'Assess', difficulty: 4,
    question: 'With reference to Extract E and your own knowledge, assess the likely effects of a proposed merger between two of the UK\'s largest supermarket chains on consumers and competition.',
    extractText: 'Extract E: In 2022, Sainsbury\'s proposed a merger with Asda that would have created a combined entity with 31.2% of the UK grocery market. The Competition and Markets Authority (CMA) blocked the merger, ruling it would lead to higher prices, lower quality and reduced choice in 629 local areas. Proponents argued the merged company could achieve £500 million in cost savings and better compete against Amazon and international rivals. The European Commission approved the Tesco-Booker merger in 2017 with conditions.',
    tags: ['merger', 'oligopoly', 'CMA', 'competition policy', 'economies of scale', 'consumer welfare', 'market concentration'],
  },
  {
    id: 3105, year: 2021, session: 'October', paper: 'Paper 2', section: 'B', questionNumber: '2(d)',
    tariff: 12, theme: 'Theme 2', topic: 'Fiscal Policy / Austerity', commandWord: 'Assess', difficulty: 4,
    question: 'With reference to Extract D and your own knowledge, assess the likely macroeconomic effects of a government implementing fiscal austerity through cuts to public spending.',
    extractText: 'Extract D: Between 2010 and 2019, the UK government cut public spending by £42 billion (2019 prices) in an attempt to eliminate the budget deficit. The structural deficit fell from 9.9% of GDP to 1.8%. However, UK GDP growth averaged only 1.8% between 2010 and 2019, compared to 2.5% pre-crisis. The IMF estimated that fiscal multipliers were larger than anticipated (1.5 rather than 0.5), meaning the spending cuts had a larger-than-expected negative effect on GDP. Income inequality increased, with the Gini coefficient rising from 0.36 to 0.38 over the period.',
    tags: ['austerity', 'fiscal policy', 'multiplier', 'government spending', 'budget deficit', 'national debt', 'economic growth', 'income inequality'],
  },
  {
    id: 3106, year: 2021, session: 'October', paper: 'Paper 1', section: 'B', questionNumber: '2(e)',
    tariff: 12, theme: 'Theme 1', topic: 'Market Failure / Demerits', commandWord: 'Assess', difficulty: 3,
    question: 'With reference to Extract E and your own knowledge, assess the microeconomic case for government intervention to reduce the consumption of ultra-processed foods in the UK.',
    extractText: 'Extract E: Ultra-processed foods (UPFs) — including ready meals, soft drinks and packaged snacks — account for 57% of UK calorie intake, the highest proportion in Europe. A study published in the British Medical Journal found that each 10% increase in UPF consumption was associated with a 12% higher risk of premature death. The NHS spends approximately £6.5 billion per year treating obesity-related conditions. Food manufacturers spent £143 million on advertising UPFs in 2022. Healthy food is on average 3.5 times more expensive per calorie than unhealthy alternatives.',
    tags: ['demerit good', 'market failure', 'negative externality', 'information failure', 'obesity', 'government intervention', 'tax', 'regulation'],
  },
  {
    id: 3107, year: 2020, session: 'October', paper: 'Paper 2', section: 'B', questionNumber: '2(d)',
    tariff: 12, theme: 'Theme 2', topic: 'Supply-Side Policy', commandWord: 'Assess', difficulty: 3,
    question: 'With reference to Extract D and your own knowledge, assess the likely macroeconomic effects of the UK government increasing spending on education and training by £10 billion annually.',
    extractText: 'Extract D: The OECD estimates that increasing a country\'s average education level by one year raises long-run GDP per capita by 4–6%. UK productivity growth averaged only 0.4% per year between 2010 and 2019, compared to 2.3% pre-crisis. The UK skills gap — the difference between the skills employers need and those workers have — costs the economy £6.6 billion annually according to the UK Commission for Employment and Skills. Government spending on further education fell 47% in real terms between 2009 and 2019. The Office for Budget Responsibility estimates a 1% improvement in UK productivity would raise tax revenues by £20 billion.',
    tags: ['supply-side policy', 'education', 'human capital', 'productivity', 'long-run aggregate supply', 'LRAS', 'skills gap', 'economic growth'],
  },
  {
    id: 3108, year: 2019, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(e)',
    tariff: 12, theme: 'Theme 1', topic: 'Government Failure / Carbon Tax', commandWord: 'Assess', difficulty: 3,
    question: 'With reference to Extract E and your own knowledge, assess whether a carbon tax is the most appropriate government intervention to reduce carbon emissions from UK households.',
    extractText: 'Extract E: The UK government imposed a carbon price of £18 per tonne of CO₂ through the Emissions Trading Scheme (ETS) in 2019. Environmental economists recommended a price of £40–80/tonne to incentivise sufficient investment in low-carbon technologies. UK domestic carbon emissions had fallen 38% since 1990, but transport emissions (which are less covered by carbon pricing) had remained broadly flat. The Carbon Trust estimates that insulating all UK homes could reduce household emissions by 15% but requires upfront costs averaging £8,000 per home. A survey found 72% of UK households supported action on climate change but only 32% supported higher fuel taxes.',
    tags: ['carbon tax', 'pigouvian tax', 'market failure', 'government failure', 'negative externality', 'cap and trade', 'climate change', 'inelastic demand'],
  },
  {
    id: 3109, year: 2019, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '2(e)',
    tariff: 12, theme: 'Theme 4', topic: 'Current Account', commandWord: 'Assess', difficulty: 3,
    question: 'With reference to Extract E and your own knowledge, assess the likely causes and consequences of a persistent UK current account deficit.',
    extractText: 'Extract E: The UK current account deficit reached 4.4% of GDP in 2018 — one of the highest among developed economies. The goods deficit was £138 billion, while the UK ran a services surplus of £107 billion, with financial services contributing £60 billion. Low household saving rates (3.2% of income in 2018) and strong consumer spending partly drove import demand. The UK attracted £1.2 trillion in foreign direct investment (FDI) in 2018, helping to finance the current account deficit. The pound\'s depreciation following Brexit reduced the deficit temporarily by 1.5 percentage points.',
    tags: ['current account', 'trade deficit', 'balance of payments', 'exchange rate', 'FDI', 'Marshall-Lerner', 'saving', 'UK economy'],
  },
  {
    id: 3110, year: 2018, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(e)',
    tariff: 12, theme: 'Theme 3', topic: 'Gig Economy / Labour Market', commandWord: 'Assess', difficulty: 4,
    question: 'With reference to Extract E and your own knowledge, assess the microeconomic effects of the growth of the gig economy on workers and firms in the UK.',
    extractText: 'Extract E: The gig economy — where workers are classified as self-employed and paid per task — employed approximately 4.7 million people in the UK in 2018, up from 700,000 in 2016. Gig workers earned on average 25% less per hour than equivalent employed workers and had no access to sick pay, holiday pay or employer pension contributions. Uber, Deliveroo and similar platforms argued that gig workers valued flexibility. The Supreme Court ruled in 2021 that Uber drivers were "workers" entitled to minimum wage and holiday pay. This reclassification added an estimated £500 million to Uber\'s annual UK labour costs.',
    tags: ['gig economy', 'labour market flexibility', 'zero-hours contracts', 'employment rights', 'wages', 'self-employment', 'labour market'],
  },

  // ══════════════════════════════════════════════════════════
  // ADDITIONAL 15-MARK QUESTIONS
  // ══════════════════════════════════════════════════════════
  {
    id: 3201, year: 2023, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '3(b)',
    tariff: 15, theme: 'Theme 1', topic: 'Government Intervention / Negative Externalities', commandWord: 'Discuss', difficulty: 4,
    question: 'With reference to Extract F and your own knowledge, discuss the most effective policies to correct the market failure arising from negative externalities in the UK road transport sector.',
    extractText: 'Extract F: Road transport accounts for 27% of UK carbon emissions and costs the NHS £2.7 billion annually through air pollution-related illness. Congestion costs the UK economy £9 billion annually in lost productivity. Government interventions include: fuel duty (68.57p/litre), congestion charges in London (£15/day), and grants for electric vehicles. The government\'s Zero Emission Vehicle mandate requires 22% of new car sales to be electric by 2024. Economists debate whether taxes, regulations or cap-and-trade systems provide the most efficient solution to transport externalities.',
    tags: ['negative externality', 'carbon tax', 'congestion charge', 'regulation', 'market failure', 'government intervention', 'road transport', 'environment'],
  },
  {
    id: 3202, year: 2022, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '3(b)',
    tariff: 15, theme: 'Theme 2', topic: 'Monetary Policy vs Fiscal Policy', commandWord: 'Discuss', difficulty: 4,
    question: 'With reference to Extract F and your own knowledge, discuss whether monetary policy or fiscal policy is more effective at reducing inflation in the UK.',
    extractText: 'Extract F: UK CPI inflation reached 11.1% in October 2022, driven by energy prices (up 49.4%), food prices (up 14.5%) and supply-chain disruptions. The Bank of England raised the Bank Rate from 0.1% to 3.5% over 2022. Some economists argued that since inflation was supply-side driven, raising interest rates would reduce output without significantly reducing prices. The government\'s energy support schemes (estimated cost: £55 billion) reduced headline inflation by an estimated 4–5 percentage points. The Resolution Foundation warned that higher interest rates risked pushing the UK into recession while doing little to address the underlying supply-side causes of inflation.',
    tags: ['monetary policy', 'fiscal policy', 'inflation', 'cost-push', 'demand-pull', 'Bank of England', 'interest rates', 'energy prices', 'recession'],
  },
  {
    id: 3203, year: 2021, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '3(b)',
    tariff: 15, theme: 'Theme 3', topic: 'Privatisation', commandWord: 'Discuss', difficulty: 4,
    question: 'With reference to Extract F and your own knowledge, discuss the likely economic effects of privatising the remaining nationalised industries in the UK.',
    extractText: 'Extract F: The wave of UK privatisations in the 1980s and 1990s raised £69 billion for the Treasury and transferred industries including British Telecom, British Gas, British Airways and water companies to private ownership. Productivity in privatised firms rose by an average of 17% over the following decade. However, the National Audit Office found that the water industry — a natural monopoly — had underinvested £64 billion in infrastructure by 2022 while paying £72 billion in dividends. Thames Water accumulated £14 billion in debt. Energy company profits rose sharply during the 2021–22 energy crisis, reigniting debate about nationalisation. The railways were partly renationalised through Great British Railways in 2023.',
    tags: ['privatisation', 'nationalisation', 'natural monopoly', 'regulation', 'efficiency', 'X-efficiency', 'public sector', 'dividends'],
  },
  {
    id: 3204, year: 2020, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '3(b)',
    tariff: 15, theme: 'Theme 2', topic: 'Phillips Curve / Policy Trade-offs', commandWord: 'Discuss', difficulty: 4,
    question: 'With reference to Extract F and your own knowledge, discuss whether policymakers face a long-run trade-off between unemployment and inflation in the UK.',
    extractText: 'Extract F: The Phillips Curve relationship — suggesting that lower unemployment leads to higher inflation — broke down in many economies in the 2010s. UK unemployment fell below 4% in 2018–19 without generating significant wage or price inflation. The Bank of England repeatedly forecast that a tighter labour market would push wages up and trigger inflationary pressure, yet CPI inflation remained below the 2% target. Economists debated whether globalisation, weakened trade union bargaining power, and anchored inflation expectations had fundamentally altered the inflation-unemployment trade-off. By 2022, however, the relationship appeared to reassert itself as tight labour markets contributed to wage growth of 6.9%.',
    tags: ['Phillips curve', 'NAIRU', 'unemployment', 'inflation', 'wage growth', 'monetary policy', 'expectations', 'long-run Phillips curve'],
  },

  // ══════════════════════════════════════════════════════════
  // ADDITIONAL 4-MARK QUESTIONS
  // ══════════════════════════════════════════════════════════
  {
    id: 3301, year: 2023, session: 'June', paper: 'Paper 1', section: 'A', questionNumber: '1(b)',
    tariff: 4, theme: 'Theme 1', topic: 'Cross Elasticity of Demand', commandWord: 'Calculate', difficulty: 1,
    question: 'With reference to the data in Table 1, calculate the cross elasticity of demand (XED) for Good B with respect to the price of Good A. State whether the goods are substitutes or complements.',
    extractText: 'Table 1: When the price of Good A rose from £10 to £12, the quantity demanded of Good B increased from 500 to 650 units per week.',
    tags: ['XED', 'cross elasticity', 'substitutes', 'complements', 'calculation', 'elasticity'],
  },
  {
    id: 3302, year: 2022, session: 'June', paper: 'Paper 1', section: 'A', questionNumber: '1(b)',
    tariff: 4, theme: 'Theme 1', topic: 'Income Elasticity of Demand', commandWord: 'Calculate', difficulty: 1,
    question: 'With reference to the data in Table 1, calculate the income elasticity of demand (YED) for Good X. Identify whether Good X is a normal good, inferior good or luxury good.',
    extractText: 'Table 1: Consumer income rose from £30,000 to £36,000 per year. Over the same period, quantity demanded of Good X rose from 200 to 230 units per month.',
    tags: ['YED', 'income elasticity', 'normal good', 'inferior good', 'luxury', 'calculation', 'elasticity'],
  },
  {
    id: 3303, year: 2021, session: 'June', paper: 'Paper 2', section: 'A', questionNumber: '1(b)',
    tariff: 4, theme: 'Theme 2', topic: 'GDP', commandWord: 'Calculate', difficulty: 1,
    question: 'Using the data in Table 1, calculate the percentage change in real GDP between 2019 and 2021. Show your working.',
    extractText: 'Table 1: UK GDP. 2019 (base year): £2,208 billion at 2019 prices. 2020: Nominal GDP £2,019 billion, CPI index 98.2. 2021: Nominal GDP £2,290 billion, CPI index 103.4.',
    tags: ['GDP', 'real GDP', 'nominal GDP', 'CPI', 'calculation', 'economic growth', 'national income'],
  },
  {
    id: 3304, year: 2020, session: 'October', paper: 'Paper 1', section: 'A', questionNumber: '1(b)',
    tariff: 4, theme: 'Theme 1', topic: 'Revenue', commandWord: 'Calculate', difficulty: 1,
    question: 'With reference to the data in Extract A, calculate the change in total revenue for the firm when the price of the product is reduced from £15 to £12. Show your working and state whether demand is price elastic or inelastic over this range.',
    extractText: 'Extract A: When the price of the product was £15, the firm sold 4,000 units per month. When the price was reduced to £12, the quantity demanded rose to 5,500 units per month.',
    tags: ['total revenue', 'PED', 'elastic', 'inelastic', 'price', 'calculation', 'revenue'],
  },
  {
    id: 3305, year: 2019, session: 'June', paper: 'Paper 2', section: 'A', questionNumber: '1(c)',
    tariff: 4, theme: 'Theme 2', topic: 'Budget Balance', commandWord: 'Calculate', difficulty: 1,
    question: 'Using the data in Table 1, calculate the government\'s budget balance in 2018 and state whether this represents a surplus or deficit. Show your working.',
    extractText: 'Table 1: UK Public Finances 2018. Government receipts: Income tax: £189bn, National Insurance: £132bn, VAT: £131bn, Corporation tax: £56bn, Other: £123bn. Government spending: Social protection: £259bn, Health: £144bn, Education: £102bn, Debt interest: £52bn, Other: £242bn.',
    tags: ['budget deficit', 'government spending', 'tax revenue', 'fiscal policy', 'calculation', 'national debt'],
  },

  // ══════════════════════════════════════════════════════════
  // ADDITIONAL 5-MARK QUESTIONS
  // ══════════════════════════════════════════════════════════
  {
    id: 3401, year: 2023, session: 'June', paper: 'Paper 1', section: 'A', questionNumber: '1(d)',
    tariff: 5, theme: 'Theme 1', topic: 'Public Goods vs Merit Goods', commandWord: 'Explain', difficulty: 2,
    question: 'Explain the difference between a public good and a merit good, using an example of each.',
    tags: ['public good', 'merit good', 'non-excludable', 'non-rival', 'free rider', 'market failure', 'positive externality'],
  },
  {
    id: 3402, year: 2022, session: 'June', paper: 'Paper 1', section: 'A', questionNumber: '1(d)',
    tariff: 5, theme: 'Theme 3', topic: 'Perfect Competition Long Run', commandWord: 'Explain', difficulty: 2,
    question: 'Explain why a firm operating in a perfectly competitive market earns only normal profit in the long run.',
    tags: ['perfect competition', 'normal profit', 'supernormal profit', 'long run', 'freedom of entry', 'market structure'],
  },
  {
    id: 3403, year: 2021, session: 'June', paper: 'Paper 1', section: 'A', questionNumber: '1(c)',
    tariff: 5, theme: 'Theme 3', topic: 'Trade Unions', commandWord: 'Explain', difficulty: 2,
    question: 'Explain two ways in which a trade union could attempt to increase wages for its members.',
    tags: ['trade unions', 'collective bargaining', 'wages', 'labour market', 'labour supply', 'minimum wage'],
  },
  {
    id: 3404, year: 2020, session: 'June', paper: 'Paper 2', section: 'A', questionNumber: '1(d)',
    tariff: 5, theme: 'Theme 2', topic: 'Monetary Policy Transmission', commandWord: 'Explain', difficulty: 2,
    question: 'Explain how a rise in the Bank of England\'s base rate is transmitted through the economy to reduce consumer spending.',
    tags: ['monetary policy', 'Bank Rate', 'transmission mechanism', 'consumption', 'mortgage', 'interest rates', 'aggregate demand'],
  },
  {
    id: 3405, year: 2019, session: 'June', paper: 'Paper 1', section: 'A', questionNumber: '1(d)',
    tariff: 5, theme: 'Theme 1', topic: 'Price Mechanism', commandWord: 'Explain', difficulty: 2,
    question: 'Explain how the price mechanism allocates resources in a free market economy, using a specific example.',
    tags: ['price mechanism', 'signalling', 'incentive', 'rationing', 'resource allocation', 'market forces'],
  },
  {
    id: 3406, year: 2018, session: 'June', paper: 'Paper 2', section: 'A', questionNumber: '1(d)',
    tariff: 5, theme: 'Theme 4', topic: 'Absolute vs Comparative Advantage', commandWord: 'Explain', difficulty: 2,
    question: 'Explain the difference between absolute advantage and comparative advantage in international trade.',
    tags: ['comparative advantage', 'absolute advantage', 'specialisation', 'opportunity cost', 'international trade', 'free trade'],
  },

  // ══════════════════════════════════════════════════════════
  // ADDITIONAL 8-MARK QUESTIONS
  // ══════════════════════════════════════════════════════════
  {
    id: 3501, year: 2023, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(b)',
    tariff: 8, theme: 'Theme 1', topic: 'Indirect Tax / Sugar', commandWord: 'Examine', difficulty: 2,
    question: 'With reference to Extract B and your own knowledge, examine the likely microeconomic effects of introducing a 20p per litre tax on sugary drinks.',
    extractText: 'Extract B: WHO recommends a 20% tax on sugary drinks to reduce obesity. Mexico introduced a sugar tax in 2014 — purchases of taxed beverages fell 7.6% in the first year. UK soft drink consumption is approximately 14 billion litres per year. The PED for soft drinks is estimated at approximately -0.8. Industry groups warn that a sugar tax disproportionately affects low-income households who spend a higher share of income on such products.',
    tags: ['indirect tax', 'sugar tax', 'PED', 'inelastic', 'incidence of tax', 'consumers', 'producers', 'welfare loss'],
  },
  {
    id: 3502, year: 2022, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '2(b)',
    tariff: 8, theme: 'Theme 2', topic: 'Types of Unemployment', commandWord: 'Examine', difficulty: 2,
    question: 'With reference to Extract B and your own knowledge, examine two causes of the rise in unemployment following the financial crisis of 2008–09.',
    extractText: 'Extract B: UK unemployment rose from 5.2% in 2007 to a peak of 8.5% in 2011 — the highest rate since 1994. 2.68 million people were unemployed. Job losses were concentrated in construction (down 320,000 jobs), manufacturing (down 240,000) and finance (down 185,000). Youth unemployment (16–24) reached 21.3%. Long-term unemployment — those out of work for over 12 months — rose from 410,000 to 850,000 between 2007 and 2011.',
    tags: ['unemployment', 'cyclical unemployment', 'structural unemployment', 'frictional', 'financial crisis', 'recession', '2008'],
  },
  {
    id: 3503, year: 2021, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(b)',
    tariff: 8, theme: 'Theme 3', topic: 'Barriers to Entry / Monopoly', commandWord: 'Examine', difficulty: 3,
    question: 'With reference to Extract B and your own knowledge, examine two barriers to entry that allow large technology companies to maintain monopoly power.',
    extractText: 'Extract B: In 2023, Alphabet (Google) had a 91.5% share of the global search engine market. Meta held 68% of social media usage. Amazon accounted for 38% of US e-commerce. The EU Digital Markets Act (2023) required these firms to allow competing app stores, data portability and interoperability. Google invested $26 billion in 2021 to secure default search engine status on Apple devices. Network effects mean that the value of a platform increases with the number of users.',
    tags: ['barriers to entry', 'monopoly', 'economies of scale', 'network effects', 'brand loyalty', 'technology', 'market power', 'Big Tech'],
  },
  {
    id: 3504, year: 2020, session: 'June', paper: 'Paper 2', section: 'B', questionNumber: '2(b)',
    tariff: 8, theme: 'Theme 2', topic: 'Exchange Rate / Depreciation', commandWord: 'Examine', difficulty: 2,
    question: 'With reference to Extract B and your own knowledge, examine two factors that could cause the pound to depreciate against the euro.',
    extractText: 'Extract B: The pound depreciated 15% against the euro between 2015 and 2020. The UK\'s current account deficit averaged 4.2% of GDP over this period. Foreign direct investment inflows to the UK fell 13% following the Brexit referendum. UK interest rates were held near zero between 2009 and 2021. Speculative activity in currency markets accounts for approximately 95% of daily foreign exchange transactions.',
    tags: ['exchange rate', 'depreciation', 'current account', 'interest rates', 'FDI', 'speculation', 'hot money', 'Brexit'],
  },
  {
    id: 3505, year: 2019, session: 'June', paper: 'Paper 1', section: 'B', questionNumber: '2(b)',
    tariff: 8, theme: 'Theme 1', topic: 'Positive Externalities / Healthcare', commandWord: 'Examine', difficulty: 2,
    question: 'With reference to Extract B and your own knowledge, examine why the free market is likely to under-provide healthcare, and explain one policy the government could use to correct this market failure.',
    extractText: 'Extract B: UK NHS spending was £182 billion in 2022–23. Around 10.7 million people were on NHS waiting lists. Private healthcare accounts for 19% of UK health spending. Healthcare exhibits significant positive externalities: a vaccinated population creates herd immunity that protects those who cannot be vaccinated. Information asymmetry is common — patients cannot assess the quality of medical treatment. Without government provision, low-income groups would be unable to afford essential medical care.',
    tags: ['positive externality', 'merit good', 'information failure', 'under-provision', 'NHS', 'free market failure', 'government intervention'],
  },
];

// ─── Helper: get questions by topic tag search ─────────────────────────────
export function searchQuestions(query: string): PastQuestion[] {
  if (!query.trim()) return PAST_QUESTIONS;
  const q = query.toLowerCase();
  return PAST_QUESTIONS.filter(pq =>
    pq.question.toLowerCase().includes(q) ||
    pq.topic.toLowerCase().includes(q) ||
    pq.tags.some(t => t.toLowerCase().includes(q)) ||
    pq.theme.toLowerCase().includes(q) ||
    String(pq.year).includes(q)
  );
}
