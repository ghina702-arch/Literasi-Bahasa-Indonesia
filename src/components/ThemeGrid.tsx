import React from 'react';
import { motion } from 'motion/react';
import { THEMES } from '../types';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';

interface ThemeGridProps {
  onSelect: (theme: string) => void;
}

export const ThemeGrid: React.FC<ThemeGridProps> = ({ onSelect }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-8">
      {THEMES.map((theme, index) => {
        const IconComponent = (Icons as any)[theme.icon] || Icons.Book;
        return (
          <motion.button
            key={theme.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelect(theme.name)}
            className={cn(
              "group relative flex flex-col items-start p-6 rounded-2xl bg-white border border-slate-200",
              "hover:border-brand-secondary hover:shadow-xl hover:shadow-brand-secondary/10 transition-all duration-300",
              "text-left"
            )}
          >
            <div className="p-3 rounded-xl bg-brand-primary/5 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
              <IconComponent size={24} />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-800">{theme.name}</h3>
            <p className="mt-2 text-sm text-slate-500">
              Latih kemampuan bahasamu melalui topik {theme.name.toLowerCase()}.
            </p>
            <div className="mt-4 flex items-center text-xs font-semibold text-brand-secondary opacity-0 group-hover:opacity-100 transition-opacity">
              Mulai Tes <Icons.ArrowRight size={14} className="ml-1" />
            </div>
          </motion.button>
        );
      })}
    </div>
  );
};
