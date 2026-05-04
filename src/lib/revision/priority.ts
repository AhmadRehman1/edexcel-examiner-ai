import type { TopicRevision, UserTopicState, PriorityTopic, ConfidenceRating } from './types';

// Maps confidence → mastery contribution (inverted: low confidence = high priority)
const CONFIDENCE_WEIGHT: Record<ConfidenceRating, number> = {
  unrated:  40,
  red:      50,
  amber:    25,
  green:    5,
};

/**
 * Compute a ranked priority list for revision.
 * Score (0–100) weights:
 *   40% — student confidence (red = highest priority)
 *   25% — exam frequency (how often examiners test this)
 *   20% — weakness count from marked essays
 *   15% — Paper 3 synoptic weight (high-value compound returns)
 */
export function computePriorityList(
  topics: TopicRevision[],
  userStates: Record<string, UserTopicState>,
  targetPaper: 'all' | 'Paper 1' | 'Paper 2' | 'Paper 3' = 'all'
): PriorityTopic[] {
  const scored = topics
    .filter(t => targetPaper === 'all' || t.papers.includes(targetPaper as never))
    .map(t => {
      const state = userStates[t.id];
      const confidence: ConfidenceRating = state?.confidence ?? 'unrated';

      const confScore    = CONFIDENCE_WEIGHT[confidence];
      const freqScore    = (t.examFrequency / 5) * 25;
      const weakScore    = Math.min((state?.weaknessCount ?? 0) * 5, 20);
      const p3Score      = targetPaper === 'Paper 3' ? (t.paper3Weight / 5) * 15 : (t.paper3Weight / 5) * 5;

      const total = Math.min(Math.round(confScore + freqScore + weakScore + p3Score), 100);

      const reasons: string[] = [];
      if (confidence === 'red')    reasons.push('Rated red — you don\'t understand this yet');
      if (confidence === 'unrated') reasons.push('Never rated — unknown gap');
      if (confidence === 'amber')  reasons.push('Partial understanding — risky in an exam');
      if (t.examFrequency >= 4)    reasons.push(`High exam frequency (${t.examFrequency}/5) — likely to appear`);
      if (t.paper3Weight >= 4)     reasons.push('Critical Paper 3 synoptic topic');
      if ((state?.weaknessCount ?? 0) >= 3) reasons.push(`${state?.weaknessCount} recurring mistakes in marked essays`);

      const roi: PriorityTopic['estimatedROI'] =
        total >= 75 ? 'very high' :
        total >= 55 ? 'high' :
        total >= 35 ? 'medium' : 'low';

      return { topic: t, priorityScore: total, reasons, estimatedROI: roi };
    });

  return scored.sort((a, b) => b.priorityScore - a.priorityScore);
}

/** Single "what should I revise next?" recommendation with justification */
export function topRecommendation(priorityList: PriorityTopic[]): PriorityTopic | null {
  return priorityList[0] ?? null;
}

/** Return topics that are stopping the user from A* (score > 60 + not green) */
export function aStarBlockers(priorityList: PriorityTopic[], userStates: Record<string, UserTopicState>): PriorityTopic[] {
  return priorityList.filter(p => {
    const conf = userStates[p.topic.id]?.confidence ?? 'unrated';
    return p.priorityScore > 55 && conf !== 'green';
  }).slice(0, 8);
}
