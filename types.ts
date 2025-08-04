
export interface Question {
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface Quiz {
  questions: Question[];
}

export type QuizState = 'idle' | 'loading' | 'active' | 'submitted';
