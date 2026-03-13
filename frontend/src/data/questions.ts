import { supabase } from '../lib/supabase';
import { Question } from '../types';

export async function fetchQuizQuestions(): Promise<Question[]> {
  try {
    const { data, error } = await supabase
      .from('questions')
      .select('id, choice_a, choice_b');

    if (error) throw error;
    if (!data) return [];

    // ランダムに10問を選択
    const shuffled = data.sort(() => Math.random() - 0.5).slice(0, 10);

    return shuffled.map((q) => ({
      id: q.id,
      correctWord: Math.random() < 0.5 ? q.choice_a : q.choice_b,
      choices: [q.choice_a, q.choice_b],
    }));
  } catch (error) {
    console.error('Failed to fetch quiz questions:', error);
    return [];
  }
}
