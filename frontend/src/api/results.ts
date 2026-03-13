import { supabase } from '../lib/supabase';

export async function saveResults(
  answeredCount: number,
  correctCount: number,
  score: number,
  answers: {
    question_id: number;
    selected_word: string;
    is_correct: boolean;
  }[]
): Promise<void> {
  const { data: result, error: resultError } = await supabase
    .from('results')
    .insert({
      answered_count: answeredCount,
      correct_count: correctCount,
      score,
    })
    .select('id')
    .single();

  if (resultError) throw resultError;

  if (answers.length > 0) {
    const answersWithResultId = answers.map((a) => ({
      ...a,
      result_id: result.id,
    }));

    const { error: answersError } = await supabase
      .from('answers')
      .insert(answersWithResultId);

    if (answersError) throw answersError;
  }
}
