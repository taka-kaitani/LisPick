export type Screen = 'top' | 'quiz' | 'result';

// APIから返されるデータ構造
export interface QuestionFromAPI {
  id: number;
  choice_a: string;
  choice_b: string;
}

// フロントエンドで使用するQuestion型
export interface Question {
  id: number;
  correctWord: string;
  choices: string[];
}

export interface Answer {
  id: number;
  selectedWord: string;
  isCorrect: boolean;
}