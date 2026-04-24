import React from 'react';
import { motion } from 'motion/react';
import { LiteracyTest } from '../types';
import Markdown from 'react-markdown';
import { CheckCircle2, XCircle, Trophy, RotateCcw, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface AnalysisViewProps {
  test: LiteracyTest;
  answers: Record<string, string>;
  analysis: string;
  onRestart: () => void;
}

export const AnalysisView: React.FC<AnalysisViewProps> = ({ test, answers, analysis, onRestart }) => {
  const score = test.questions.filter(q => answers[q.id] === q.correctAnswer).length;
  const percentage = (score / test.questions.length) * 100;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Score Header */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-10 rounded-[2.5rem] border border-slate-200 text-center shadow-2xl shadow-brand-primary/5"
      >
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-brand-primary/5 text-brand-primary mb-6">
          <Trophy size={48} />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Hasil Latihan Kamu</h2>
        <p className="text-slate-500 mb-8 italic">"{test.title}"</p>
        
        <div className="flex flex-col items-center">
          <div className="text-6xl font-black text-brand-primary mb-2">
            {score}/{test.questions.length}
          </div>
          <div className="h-2 w-48 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-brand-primary"
            />
          </div>
        </div>
      </motion.div>

      {/* AI Analysis */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-brand-primary p-8 rounded-[2rem] text-white overflow-hidden relative"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span className="p-1.5 bg-white/10 rounded-lg">✨</span>
          Analisis Guru AI
        </h3>
        <div className="markdown-body prose-invert opacity-90 text-slate-100 leading-relaxed font-medium">
          <Markdown>{analysis}</Markdown>
        </div>
      </motion.div>

      {/* Detailed Review */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-800 px-2">Review Jawaban</h3>
        {test.questions.map((question, index) => {
          const isCorrect = answers[question.id] === question.correctAnswer;
          const userSelectedOption = question.options?.find(o => o.id === answers[question.id]);
          const correctOption = question.options?.find(o => o.id === question.correctAnswer);

          return (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + (index * 0.1) }}
              className={cn(
                "p-6 rounded-2xl border bg-white transition-all shadow-sm",
                isCorrect ? "border-green-100" : "border-red-100"
              )}
            >
              <div className="flex items-start gap-4">
                <div className={cn(
                  "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
                  isCorrect ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
                )}>
                  {isCorrect ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-slate-800 mb-2">{question.text}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4 text-sm font-medium">
                    <div className={cn(
                      "p-3 rounded-xl border flex items-center gap-2",
                      isCorrect ? "bg-green-50/50 border-green-200 text-green-700" : "bg-red-50/50 border-red-200 text-red-700"
                    )}>
                      <span className="opacity-50">Jawabanmu:</span>
                      {userSelectedOption?.text}
                    </div>
                    {!isCorrect && (
                      <div className="p-3 rounded-xl border border-green-200 bg-green-50 text-green-700 flex items-center gap-2">
                        <span className="opacity-50">Seharusnya:</span>
                        {correctOption?.text}
                      </div>
                    )}
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Penjelasan:</div>
                    <p className="text-slate-600 text-sm leading-relaxed">{question.explanation}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Footer Actions */}
      <div className="flex flex-col sm:flex-row gap-4 pt-8">
        <button
          onClick={onRestart}
          className="flex-1 py-4 px-8 rounded-2xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-xl shadow-slate-900/10"
        >
          <RotateCcw size={20} />
          Ulangi Tes
        </button>
        <button
          onClick={onRestart}
          className="flex-1 py-4 px-8 rounded-2xl bg-brand-primary text-white font-bold hover:bg-brand-primary/90 transition-all flex items-center justify-center gap-2 shadow-xl shadow-brand-primary/20"
        >
          Topik Lainnya
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};
