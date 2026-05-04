export type MasteryLevel = 'weak' | 'improving' | 'strong' | 'exam_ready';
export type ConfidenceRating = 'red' | 'amber' | 'green' | 'unrated';
export type DiagramId =
  | 'ad_as' | 'supply_demand' | 'ppf' | 'monopoly' | 'monopolistic_competition'
  | 'oligopoly_kinked' | 'neg_externality' | 'pos_externality' | 'public_good'
  | 'labour_competitive' | 'labour_monopsony' | 'min_wage' | 'trade_union'
  | 'exchange_rate' | 'tariff' | 'lorenz_curve' | 'phillips_curve'
  | 'circular_flow' | 'multiplier' | 'cost_curves' | 'cost_push' | 'demand_pull'
  | 'buffer_stock' | 'price_discrimination' | 'contestable_market';

export interface TopicRevision {
  id: string;
  theme: 'Theme 1' | 'Theme 2' | 'Theme 3' | 'Theme 4';
  papers: ('Paper 1' | 'Paper 2' | 'Paper 3')[];
  title: string;
  examFrequency: 1 | 2 | 3 | 4 | 5;   // 5 = appears almost every year
  paper3Weight: 1 | 2 | 3 | 4 | 5;     // 5 = essential synoptic link
  diagramIds: DiagramId[];
  keyTerms: { term: string; definition: string }[];
  coreChain: string;                    // THE chain examiners need to see
  evaluationPoints: string[];           // 4-6 strong eval points
  commonMistakes: string[];             // what drops students to L2
  examTraps: string[];                  // what the question is really testing
  realWorldExamples: string[];          // examples that score marks
  howExaminersAskThis: string[];        // typical question stems
  synopticLinks: string[];              // micro↔macro connections for P3
  aStarApproach: string;               // what separates A from A*
  likelyAngles: string[];              // 25-marker question angles
}

// ── Runtime structures ──────────────────────────────────────────────────────

export interface UserTopicState {
  topicId: string;
  confidence: ConfidenceRating;
  masteryLevel: MasteryLevel;
  weaknessCount: number;          // from weakness_tracker
  lastSubmissionScore?: number;   // % from last submission touching this topic
}

export interface PriorityTopic {
  topic: TopicRevision;
  priorityScore: number;          // 0-100
  reasons: string[];              // why this is priority
  estimatedROI: 'very high' | 'high' | 'medium' | 'low';
}
