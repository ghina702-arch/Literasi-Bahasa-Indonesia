import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, GraduationCap, Sparkles } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center text-center py-12 md:py-20 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-8 p-4 bg-brand-primary/10 rounded-full text-brand-primary"
      >
        <GraduationCap size={48} />
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-4xl md:text-6xl font-black text-slate-900 leading-tight tracking-tight mb-6"
      >
        Ukur Kemampuan <span className="text-brand-primary">Literasi</span> <br className="hidden md:block" /> Bahasa Indonesia-mu
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl leading-relaxed"
      >
        Aplikasi cerdas berbasis AI untuk membantu siswa SMA mengasah keterampilan 
        membaca kritis, menganalisis teks, dan memahami makna mendalam di balik tulisan.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
      >
        <button
          onClick={onStart}
          className="group relative px-10 py-5 bg-brand-primary text-white font-bold rounded-2xl shadow-xl shadow-brand-primary/20 hover:scale-105 active:scale-95 transition-all overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
          <span className="flex items-center justify-center gap-2">
            Mulai Latihan Sekarang
            <Sparkles size={18} />
          </span>
        </button>
        
        <div className="flex items-center justify-center gap-4 px-6 text-sm font-semibold text-slate-400">
          <div className="flex items-center gap-1.5">
            <BookOpen size={16} /> 5 Topik Unggulan
          </div>
          <div className="w-1 h-1 bg-slate-200 rounded-full" />
          <div>Analisis AI Instan</div>
        </div>
      </motion.div>
    </div>
  );
};
