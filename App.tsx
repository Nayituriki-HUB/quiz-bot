
import React, { useState, useCallback } from 'react';
import TopicInput from './components/TopicInput';
import QuizComponent from './components/Quiz';
import Results from './components/Results';
import { generateQuiz } from './services/geminiService';
import type { Quiz, QuizState } from './types';

const App: React.FC = () => {
    const [quizState, setQuizState] = useState<QuizState>('idle');
    const [quizData, setQuizData] = useState<Quiz | null>(null);
    const [userAnswers, setUserAnswers] = useState<(number | null)[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [topic, setTopic] = useState<string>('');

    const handleGenerateQuiz = useCallback(async (newTopic: string) => {
        setQuizState('loading');
        setError(null);
        setQuizData(null);
        setTopic(newTopic);
        try {
            const data = await generateQuiz(newTopic);
            setQuizData(data);
            setUserAnswers(new Array(data.questions.length).fill(null));
            setQuizState('active');
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
            setQuizState('idle');
        }
    }, []);

    const handleSelectAnswer = (questionIndex: number, answerIndex: number) => {
        setUserAnswers(prevAnswers => {
            const newAnswers = [...prevAnswers];
            newAnswers[questionIndex] = answerIndex;
            return newAnswers;
        });
    };

    const handleSubmit = () => {
        setQuizState('submitted');
    };

    const handleTryAgain = () => {
        setQuizState('idle');
        setQuizData(null);
        setUserAnswers([]);
        setError(null);
        setTopic('');
    };

    const renderContent = () => {
        switch (quizState) {
            case 'loading':
            case 'idle':
                return <TopicInput onGenerate={handleGenerateQuiz} isLoading={quizState === 'loading'} />;
            case 'active':
                if (!quizData) return null;
                return (
                    <div className="w-full">
                         <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-center capitalize">{topic} Quiz</h2>
                        <QuizComponent
                            quizData={quizData}
                            userAnswers={userAnswers}
                            submitted={false}
                            onSelectAnswer={handleSelectAnswer}
                            onSubmit={handleSubmit}
                        />
                    </div>
                );
            case 'submitted':
                if (!quizData) return null;
                 return (
                    <div className="w-full">
                        <Results quizData={quizData} userAnswers={userAnswers} onTryAgain={handleTryAgain} />
                        <div className="my-8 h-px bg-slate-700"></div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-center capitalize">Review Your Answers</h2>
                        <QuizComponent
                            quizData={quizData}
                            userAnswers={userAnswers}
                            submitted={true}
                            onSelectAnswer={() => {}}
                            onSubmit={() => {}}
                        />
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 text-white font-sans flex flex-col items-center p-4 sm:p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-900/50"></div>
            <main className="z-10 w-full flex flex-col items-center justify-center flex-grow">
                 <header className="w-full max-w-3xl mb-8 text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold text-white flex items-center justify-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-sky-400"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><path d="m10.4 12.6-1.8 1.8"></path><path d="m13.4 15.6-1.8-1.8"></path><path d="m10.4 15.6 1.8-1.8"></path><path d="m13.4 12.6 1.8 1.8"></path></svg>
                        QuizBot
                    </h1>
                </header>

                {error && (
                    <div className="w-full max-w-xl bg-red-500/20 border border-red-500 text-red-200 p-4 rounded-lg mb-8 text-center" role="alert">
                        <p className="font-bold">Error</p>
                        <p>{error}</p>
                    </div>
                )}
                
                {renderContent()}
            </main>
            <footer className="z-10 text-center text-slate-500 mt-12 pb-4">
                <p>Powered by the Google Gemini API.</p>
            </footer>
        </div>
    );
};

export default App;
