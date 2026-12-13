import rows from './cetHard01.json';
import { Paper, Question, SUBJECTS } from '../types/exam';

type Row = [number, string, string, Question['options_hi'], number, string];

export function cetPaper(mode: 'practice' | 'exam'): Paper {
  return {
    paperId: 'cet-graduation-01-' + mode,
    title: 'Rajasthan CET Graduation · Hard 01 · ' + (mode === 'practice' ? 'Practice' : 'Exam'),
    category: 'Full Mock', difficulty: 'Hard', collection: 'hard', durationMinutes: 90,
    questions: (rows as Row[]).map(([subject, topic, prompt, options, correctIndex, solution], index) => ({
      id: index + 1, subject: SUBJECTS[subject], topic, marks: 1, difficulty: 'Hard',
      question_hi: prompt, question_en: prompt, options_hi: options, options_en: options,
      correctIndex, explanation_hi: solution, explanation_en: solution,
    })),
  };
}
