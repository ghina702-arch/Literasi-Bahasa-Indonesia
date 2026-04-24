/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Loader2, BookOpenText } from 'lucide-react';
import { Hero } from './components/Hero';
import { ThemeGrid } from './components/ThemeGrid';
import { QuizLayout } from './components/QuizLayout';
import { AnalysisView } from './components/AnalysisView';
import { AppState, LiteracyTest } from './types';
import { generateLiteracyTest, analyzePerformance } from './services/geminiService';

export default function App() {
  const [view, setView] = useState<AppState>('HOME');
  const [test, setTest] = useState<LiteracyTest | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [analysis, setAnalysis] = useState<string>('');
  const [loadingText, setLoadingText] = useState('Mempersiapkan teks bacaan...');

  const handleStart = () => {
    setView('HOME');
    // We stay on HOME but the Hero component is handled by state logic inside App
  };

  const [hasStarted, setHasStarted] = useState(false);

  const handleThemeSelect = async (theme: string) => {
    setView('LOADING');
    setLoadingText(`Guru AI sedang menyusun teks tentang ${theme}...`);
    try {
      const generatedTest = await generateLiteracyTest(theme);
      setTest(generatedTest);
      setAnswers({});
      setView('QUIZ');
    } catch (error) {
      console.error(error);
      alert("Gagal memuat tes. Silakan coba lagi.");
      setView('HOME');
    }
  };

  const handleSelectAnswer = (qId: string, aId: string) => {
    setAnswers(prev => ({ ...prev, [qId]: aId }));
  };

  const handleSubmit = async () => {
    if (!test) return;
    setView('LOADING');
    setLoadingText('Menganalisis jawabanmu dengan AI...');
    try {
      const result = await analyzePerformance(test, answers);
      setAnalysis(result);
      setView('RESULT');
    } catch (error) {
      console.error(error);
      setAnalysis("Maaf, terjadi kesalahan saat menganalisis hasilmu.");
      setView('RESULT');
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => { setView('HOME'); setHasStarted(false); }}
          >
            <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center text-white group-hover:scale-110 transition-transform">
              <BookOpenText size={18} />
            </div>
            <span className="font-black text-xl tracking-tight text-slate-900 italic">Litera<span className="text-brand-primary not-italic font-black">SMA</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-500">
            <a href="#" className="hover:text-brand-primary transition-colors">Panduan</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Tentang Literasi</a>
            <div className="w-px h-4 bg-slate-200" />
            <div className="flex items-center gap-1.5 text- brand-primary bg-brand-primary/5 px-3 py-1.5 rounded-full">
              <Sparkles size={14} />
              <span>Ditenagai Gemini AI</span>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-12 px-6 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {view === 'HOME' && !hasStarted && (
            <motion.div
              key="hero"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Hero onStart={() => setHasStarted(true)} />
            </motion.div>
          )}

          {view === 'HOME' && hasStarted && (
            <motion.div
              key="themes"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-5xl mx-auto"
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-900">Pilih Topik Latihan</h2>
                <p className="text-slate-500 mt-2">Pilih tema yang ingin kamu jelajahi hari ini.</p>
              </div>
              <ThemeGrid onSelect={handleThemeSelect} />
            </motion.div>
          )}

          {view === 'LOADING' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-brand-primary/20 blur-3xl rounded-full scale-150 animate-pulse" />
                <Loader2 size={64} className="text-brand-primary animate-spin relative z-10" />
              </div>
              <p className="mt-8 text-lg font-bold text-slate-700 animate-pulse">{loadingText}</p>
              <p className="mt-2 text-sm text-slate-400 italic">Ini mungkin memakan waktu sekitar 10-15 detik...</p>
            </motion.div>
          )}

          {view === 'QUIZ' && test && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <QuizLayout 
                test={test} 
                answers={answers} 
                onSelectAnswer={handleSelectAnswer} 
                onSubmit={handleSubmit}
              />
            </motion.div>
          )}

          {view === 'RESULT' && test && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AnalysisView 
                test={test} 
                answers={answers} 
                analysis={analysis} 
                onRestart={() => {
                  setView('HOME');
                  setHasStarted(true);
                  setAnswers({});
                  setTest(null);
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Background Decor */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-br from-brand-primary/5 to-transparent blur-[120px] opacity-50" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-brand-secondary/5 blur-[100px] opacity-30" />
      </div>
    </div>
  );
}
