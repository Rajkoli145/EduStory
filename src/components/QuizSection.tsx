"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlassCard from "@/components/GlassCard";
import GradientButton from "@/components/GradientButton";
import { QuizQuestion } from "@/types";
import { CheckCircle2, XCircle, HelpCircle, RefreshCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuizSectionProps {
    quiz: QuizQuestion[];
}

export default function QuizSection({ quiz }: QuizSectionProps) {
    const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
    const [showResults, setShowResults] = useState(false);

    const handleSelect = (qIdx: number, option: string) => {
        if (showResults) return;
        setUserAnswers({ ...userAnswers, [qIdx]: option });
    };

    const calculateScore = () => {
        let score = 0;
        quiz.forEach((q, idx) => {
            if (userAnswers[idx] === q.correctAnswer) score++;
        });
        return score;
    };

    const resetQuiz = () => {
        setUserAnswers({});
        setShowResults(false);
    };

    return (
        <div className="space-y-12">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-[20px] bg-orange-100 clay-button flex items-center justify-center text-orange-600 shadow-orange-500/10">
                        <HelpCircle size={28} />
                    </div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Knowledge Check</h2>
                </div>
                {showResults && (
                    <div className="flex items-center gap-6">
                        <div className="text-right">
                            <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Your Score</p>
                            <p className="text-3xl font-black gradient-text">{calculateScore()} / {quiz.length}</p>
                        </div>
                        <button
                            onClick={resetQuiz}
                            className="w-12 h-12 rounded-[16px] bg-white clay-button flex items-center justify-center text-slate-600 transition-all active:rotate-180 duration-500"
                        >
                            <RefreshCcw size={22} />
                        </button>
                    </div>
                )}
            </div>

            <div className="space-y-8">
                {quiz.map((q, qIdx) => (
                    <GlassCard key={qIdx} className="p-10 border-white/60 shadow-purple-500/5 clay-card">
                        <h3 className="text-2xl font-black text-slate-900 mb-8 tracking-tight italic">
                            {qIdx + 1}. {q.question}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {q.options.map((option, oIdx) => {
                                const isSelected = userAnswers[qIdx] === option;
                                const isCorrect = option === q.correctAnswer;
                                const showSuccess = showResults && isCorrect;
                                const showDanger = showResults && isSelected && !isCorrect;

                                return (
                                    <button
                                        key={oIdx}
                                        onClick={() => handleSelect(qIdx, option)}
                                        className={cn(
                                            "flex items-center justify-between px-8 py-5 rounded-[24px] transition-all duration-300 group relative overflow-hidden font-bold text-lg",
                                            isSelected
                                                ? "clay-card bg-purple-50 text-purple-700 shadow-purple-500/10"
                                                : "clay-button bg-white text-slate-600 hover:scale-[1.02]",
                                            showSuccess && "clay-card bg-green-50 text-green-700 shadow-green-500/10",
                                            showDanger && "clay-card bg-red-50 text-red-700 shadow-red-500/10"
                                        )}
                                    >
                                        <span className="relative z-10">{option}</span>

                                        <div className="relative z-10">
                                            {showSuccess && <CheckCircle2 size={24} className="text-green-600 animate-bounce" />}
                                            {showDanger && <XCircle size={24} className="text-red-500 animate-shake" />}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </GlassCard>
                ))}
            </div>

            {!showResults && (
                <div className="flex justify-center">
                    <GradientButton
                        className="w-full md:w-auto md:px-16 h-20 text-xl"
                        onClick={() => setShowResults(true)}
                        disabled={Object.keys(userAnswers).length < quiz.length}
                    >
                        Check My Answers
                    </GradientButton>
                </div>
            )}
        </div>
    );
}
