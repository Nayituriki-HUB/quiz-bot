
import React from 'react';
import { Question as QuestionType } from '../types';

interface QuestionProps {
  questionData: QuestionType;
  questionIndex: number;
  userAnswer: number | null;
  submitted: boolean;
  onSelectAnswer: (questionIndex: number, answerIndex: number) => void;
}

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 ml-auto text-green-300"><polyline points="20 6 9 17 4 12"></polyline></svg>
);

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 ml-auto text-red-300"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);

const Question: React.FC<QuestionProps> = ({ questionData, questionIndex, userAnswer, submitted, onSelectAnswer }) => {
  const { questionText, options, correctAnswerIndex } = questionData;

  const getOptionClasses = (optionIndex: number) => {
    let baseClasses = "flex items-center w-full text-left p-4 my-2 border-2 rounded-lg cursor-pointer transition-all duration-300";

    if (submitted) {
      if (optionIndex === correctAnswerIndex) {
        return `${baseClasses} bg-green-500/30 border-green-400 text-white`;
      }
      if (optionIndex === userAnswer && optionIndex !== correctAnswerIndex) {
        return `${baseClasses} bg-red-500/30 border-red-400 text-white`;
      }
      return `${baseClasses} border-slate-600 text-slate-400 cursor-not-allowed`;
    }

    if (userAnswer === optionIndex) {
      return `${baseClasses} bg-sky-500/50 border-sky-400 text-white`;
    }

    return `${baseClasses} bg-slate-800/50 border-slate-700 hover:bg-slate-700/50 hover:border-slate-500`;
  };

  return (
    <div className="mb-8 p-6 bg-slate-900/50 rounded-xl border border-slate-800 shadow-lg">
      <h3 className="text-xl font-semibold text-sky-300 mb-4">{`Question ${questionIndex + 1}`}</h3>
      <p className="text-lg text-white mb-6">{questionText}</p>
      <div>
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => onSelectAnswer(questionIndex, index)}
            className={getOptionClasses(index)}
            disabled={submitted}
          >
            <span className="flex-grow">{option}</span>
            {submitted && index === correctAnswerIndex && <CheckIcon />}
            {submitted && index === userAnswer && index !== correctAnswerIndex && <XIcon />}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Question;
