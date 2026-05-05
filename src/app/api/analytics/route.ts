import { NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase/server';
import { gradeFromPercentage } from '@/lib/marking/constants';

export async function GET() {
  try {
    const supabase = await createServiceClient();

    const [{ data: submissions }, { data: weaknesses }] = await Promise.all([
      supabase
        .from('submissions')
        .select('id, percentage, grade_equivalent, paper_type, theme, mark_tariff, ao1_score, ao1_max, ao2_score, ao2_max, ao3_score, ao3_max, created_at')
        .is('user_id', null)
        .order('created_at', { ascending: true }),
      supabase
        .from('weakness_tracker')
        .select('weakness_type, occurrences, severity')
        .is('user_id', null)
        .order('occurrences', { ascending: false })
        .limit(6),
    ]);

    const subs = submissions ?? [];

    if (subs.length === 0) {
      return NextResponse.json({
        trend: [], byTheme: [], byPaper: [], gradeDistribution: [],
        aoAverages: { ao1: null, ao2: null, ao3: null },
        weaknesses: weaknesses ?? [],
        predictedGrade: null, totalSubmissions: 0, avgScore: null,
        improvementTrend: 'insufficient data',
      });
    }

    const byMonth: Record<string, { sum: number; count: number }> = {};
    for (const s of subs) {
      const month = s.created_at.slice(0, 7);
      if (!byMonth[month]) byMonth[month] = { sum: 0, count: 0 };
      byMonth[month].sum += s.percentage ?? 0;
      byMonth[month].count++;
    }
    const trend = Object.entries(byMonth).sort(([a], [b]) => a.localeCompare(b))
      .map(([month, { sum, count }]) => ({ month, avg: parseFloat((sum / count).toFixed(1)), count }));

    const themeMap: Record<string, { sum: number; count: number }> = {};
    for (const s of subs) {
      const k = s.theme ?? 'Unknown';
      if (!themeMap[k]) themeMap[k] = { sum: 0, count: 0 };
      themeMap[k].sum += s.percentage ?? 0; themeMap[k].count++;
    }
    const byTheme = Object.entries(themeMap).map(([theme, { sum, count }]) => ({ theme, avg: parseFloat((sum / count).toFixed(1)), count }));

    const paperMap: Record<string, { sum: number; count: number }> = {};
    for (const s of subs) {
      const k = s.paper_type ?? 'Unknown';
      if (!paperMap[k]) paperMap[k] = { sum: 0, count: 0 };
      paperMap[k].sum += s.percentage ?? 0; paperMap[k].count++;
    }
    const byPaper = Object.entries(paperMap).map(([paper, { sum, count }]) => ({ paper, avg: parseFloat((sum / count).toFixed(1)), count }));

    const gradeCounts: Record<string, number> = {};
    for (const s of subs) { const g = s.grade_equivalent ?? 'U'; gradeCounts[g] = (gradeCounts[g] ?? 0) + 1; }
    const gradeDistribution = ['A*', 'A', 'B', 'C', 'D', 'E'].map(g => ({ grade: g, count: gradeCounts[g] ?? 0 }));

    const aoSums = { ao1: 0, ao2: 0, ao3: 0 };
    const aoCounts = { ao1: 0, ao2: 0, ao3: 0 };
    for (const s of subs) {
      if (s.ao1_score != null && s.ao1_max) { aoSums.ao1 += (s.ao1_score / s.ao1_max) * 100; aoCounts.ao1++; }
      if (s.ao2_score != null && s.ao2_max) { aoSums.ao2 += (s.ao2_score / s.ao2_max) * 100; aoCounts.ao2++; }
      if (s.ao3_score != null && s.ao3_max) { aoSums.ao3 += (s.ao3_score / s.ao3_max) * 100; aoCounts.ao3++; }
    }
    const aoAverages = {
      ao1: aoCounts.ao1 > 0 ? parseFloat((aoSums.ao1 / aoCounts.ao1).toFixed(1)) : null,
      ao2: aoCounts.ao2 > 0 ? parseFloat((aoSums.ao2 / aoCounts.ao2).toFixed(1)) : null,
      ao3: aoCounts.ao3 > 0 ? parseFloat((aoSums.ao3 / aoCounts.ao3).toFixed(1)) : null,
    };

    const recent5  = [...subs].reverse().slice(0, 5);
    const recentAvg = recent5.reduce((s, r) => s + (r.percentage ?? 0), 0) / recent5.length;
    const predictedGrade = gradeFromPercentage(recentAvg);
    const avgScore = parseFloat((subs.reduce((s, r) => s + (r.percentage ?? 0), 0) / subs.length).toFixed(1));

    let improvementTrend = 'stable';
    if (subs.length >= 6) {
      const firstAvg = subs.slice(0, 3).reduce((s, r) => s + (r.percentage ?? 0), 0) / 3;
      const lastAvg  = subs.slice(-3).reduce((s, r) => s + (r.percentage ?? 0), 0) / 3;
      if (lastAvg - firstAvg > 5) improvementTrend = 'improving';
      if (firstAvg - lastAvg > 5) improvementTrend = 'declining';
    }

    return NextResponse.json({ trend, byTheme, byPaper, gradeDistribution, aoAverages, weaknesses: weaknesses ?? [], predictedGrade, totalSubmissions: subs.length, avgScore, improvementTrend });
  } catch {
    return NextResponse.json({ trend: [], byTheme: [], byPaper: [], gradeDistribution: [], aoAverages: { ao1: null, ao2: null, ao3: null }, weaknesses: [], predictedGrade: null, totalSubmissions: 0, avgScore: null, improvementTrend: 'insufficient data' });
  }
}
