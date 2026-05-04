import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { groq, GROQ_MODEL } from '@/lib/groq/client';
import { buildExaminerPrompt, buildUserMessage } from '@/lib/anthropic/examiner';
import { createServiceClient, getCurrentUser } from '@/lib/supabase/server';
import { gradeFromPercentage } from '@/lib/marking/constants';
import type { MarkingResult, MarkingRequest } from '@/lib/marking/types';

const schema = z.object({
  question:      z.string().min(10),
  extractText:   z.string().optional(),
  studentAnswer: z.string().min(20),
  paperType:     z.enum(['Paper 1', 'Paper 2', 'Paper 3']),
  markTariff:    z.union([z.literal(4), z.literal(5), z.literal(8), z.literal(10), z.literal(12), z.literal(15), z.literal(25)]),
  theme:         z.enum(['Theme 1', 'Theme 2', 'Theme 3', 'Theme 4']).optional(),
  commandWord:   z.string().optional(),
  hasPdf:        z.boolean().optional(),
  imageCount:    z.number().int().min(0).optional(),
  pdfPath:       z.string().optional().nullable(),
  imagePaths:    z.array(z.string()).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request', details: parsed.error.flatten() }, { status: 400 });
    }

    const supabase = await createServiceClient();
    const markReq: MarkingRequest = {
      question:      parsed.data.question,
      extractText:   parsed.data.extractText,
      studentAnswer: parsed.data.studentAnswer,
      paperType:     parsed.data.paperType,
      markTariff:    parsed.data.markTariff,
      theme:         parsed.data.theme,
      commandWord:   parsed.data.commandWord,
      hasPdf:        parsed.data.hasPdf ?? false,
      imageCount:    parsed.data.imageCount ?? 0,
    };
    const systemPrompt = buildExaminerPrompt(markReq);
    const userMessage = buildUserMessage(markReq);

    const response = await groq.chat.completions.create({
      model: GROQ_MODEL,
      temperature: 0.3,
      max_tokens: 4000,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user',   content: userMessage },
      ],
    });
    const rawText = (response.choices[0]?.message?.content ?? '').trim();
    const cleaned = rawText.replace(/^```json\s*|\s*```$/g, '').trim();

    let result: MarkingResult;
    try {
      result = JSON.parse(cleaned);
    } catch {
      const match = cleaned.match(/\{[\s\S]*\}/);
      if (!match) throw new Error('Examiner response could not be parsed');
      result = JSON.parse(match[0]);
    }

    const pct = (result.totalMark / markReq.markTariff) * 100;
    const grade = gradeFromPercentage(pct);

    const { data: submission, error: insertError } = await supabase
      .from('submissions')
      .insert({
        user_id:          user.id,
        question_text:    markReq.question,
        extract_text:     markReq.extractText ?? null,
        student_answer:   markReq.studentAnswer,
        paper_type:       markReq.paperType,
        mark_tariff:      markReq.markTariff,
        theme:            markReq.theme ?? null,
        command_word:     markReq.commandWord ?? null,
        total_mark:       result.totalMark,
        max_marks:        markReq.markTariff,
        percentage:       parseFloat(pct.toFixed(2)),
        level_awarded:    result.levelAwarded,
        grade_equivalent: grade,
        ao1_score:        result.ao.ao1.score,
        ao1_max:          result.ao.ao1.max,
        ao1_feedback:     result.ao.ao1.feedback,
        ao2_score:        result.ao.ao2.score,
        ao2_max:          result.ao.ao2.max,
        ao2_feedback:     result.ao.ao2.feedback,
        ao3_score:        result.ao.ao3?.score ?? null,
        ao3_max:          result.ao.ao3?.max ?? null,
        ao3_feedback:     result.ao.ao3?.feedback ?? null,
        ao4_score:        result.ao.ao4?.score ?? null,
        ao4_max:          result.ao.ao4?.max ?? null,
        ao4_feedback:     result.ao.ao4?.feedback ?? null,
        strengths:                  result.strengths,
        weaknesses:                 result.weaknesses,
        examiner_thinking:          result.examinerThinking,
        level_boundary_explanation: result.levelBoundary,
        how_to_reach_next_level:    result.howToReachNextLevel,
        a_star_rewrite:             result.aStarRewrite,
        rewrite_explanation:        result.rewriteExplanation,
        pdf_path:                   parsed.data.pdfPath ?? null,
        image_paths:                parsed.data.imagePaths ?? [],
      })
      .select('id')
      .single();

    if (insertError) console.error('Supabase insert error:', insertError);

    if (result.weaknesses?.length) {
      for (const w of result.weaknesses) {
        await supabase.rpc('upsert_weakness', {
          p_user_id:       user.id,
          p_weakness_type: w.type,
          p_severity:      w.severity,
          p_example:       JSON.stringify({ sentence: w.sentence, fix: w.fix, severity: w.severity }),
        }).then(({ error }) => {
          if (error) console.error('weakness upsert error:', error);
        });
      }
    }

    return NextResponse.json({
      submissionId: submission?.id ?? null,
      result,
      grade,
      percentage: parseFloat(pct.toFixed(1)),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('/api/mark error:', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
