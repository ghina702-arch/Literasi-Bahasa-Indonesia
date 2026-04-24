import React from 'react';
import { motion } from 'motion/react';
import { LiteracyTest } from '../types';
import { cn } from '../lib/utils';
import { CheckCircle2, Circle } from 'lucide-react';

interface QuizLayoutProps {
  test: LiteracyTest;
  answers: Record<string, string>;
  onSelectAnswer: (questionId: string, optionId: string) => void;
  onSubmit: () => void;
}

export const QuizLayout: React.FC<QuizLayoutProps> = ({ test, answers, onSelectAnswer, onSubmit }) => {
  const isComplete = test.questions.every(q => answers[q.id]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Reading Passage */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm sticky top-8"
      >
        <div className="flex items-center gap-2 mb-4">
          <span className="px-3 py-1 bg-brand-primary/10 text-brand-primary text-xs font-bold rounded-full uppercase tracking-wider">
            {test.theme}
          </span>
          <h2 className="text-2xl font-bold text-slate-900 leading-tight">{test.title}</h2>
        </div>
        <div className="prose prose-slate max-w-none">
          {test.readingPassage.split('\n').map((para, i) => (
            <p key={i} className="text-slate-600 leading-relaxed mb-4 text-lg">
              {para}
            </p>
          ))}
        </div>
      </motion.div>

      {/* Questions */}
      <div className="lg:col-span-5 space-y-6">
        {test.questions.map((question, qIndex) => (
          <motion.div
            key={question.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: qIndex * 0.1 }}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
          >
            <div className="flex gap-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-sm font-bold text-slate-500">
                {qIndex + 1}
              </span>
              <div className="flex-1">
                <p className="text-slate-800 font-medium mb-4 leading-snug">
                  {question.text}
                </p>
                <div className="space-y-3">
                  {question.options?.map((option) => {
                    const isSelected = answers[question.id] === option.id;
                    return (
                      <button
                        key={option.id}
                        onClick={() => onSelectAnswer(question.id, option.id)}
                        className={cn(
                          "w-full flex items-center gap-3 p-4 rounded-xl border text-left transition-all duration-200 group",
                          isSelected 
                            ? "bg-brand-primary/5 border-brand-primary text-brand-primary shadow-sm" 
                            : "border-slate-100 bg-slate-50/50 text-slate-600 hover:bg-slate-50 hover:border-slate-300"
                        )}
                      >
                        {isSelected ? (
                          <CheckCircle2 size={18} className="flex-shrink-0" />
                        ) : (
                          <Circle size={18} className="flex-shrink-0 text-slate-300 group-hover:text-slate-400" />
                        )}
                        <span className="text-sm font-medium">{option.text}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        <div className="pt-4">
          <button
            disabled={!isComplete}
            onClick={onSubmit}
            className={cn(
              "w-full py-4 px-8 rounded-2xl font-bold text-white transition-all shadow-lg",
              isComplete 
                ? "bg-brand-primary hover:bg-brand-primary/90 shadow-brand-primary/20 scale-100 active:scale-95" 
                : "bg-slate-300 cursor-not-allowed"
            )}
          >
            Selesaikan Tes Literasi
          </button>
          {!isComplete && (
            <p className="mt-3 text-center text-xs text-slate-400 font-medium italic">
              * Jawab semua pertanyaan untuk melihat hasil analisis AI
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
