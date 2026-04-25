import React from 'react';
import { Category, CategoryID } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface CategoryTabsProps {
  categories: Category[];
  activeCategory: CategoryID;
  onCategoryChange: (id: CategoryID) => void;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  categories,
  activeCategory,
  onCategoryChange,
}) => {
  return (
    <div className="grid grid-cols-2 gap-3 p-1 mb-8">
      {categories.map((cat) => {
        const isActive = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id)}
            className={cn(
              "flex items-center justify-center gap-3 px-4 py-4 rounded-2xl text-sm font-bold transition-all relative overflow-hidden shadow-sm",
              isActive 
                ? "text-white" 
                : "bg-white text-gray-500 hover:bg-gray-100 border border-gray-100"
            )}
          >
            {isActive && (
              <motion.div
                layoutId="active-tab"
                className="absolute inset-0 bg-red-600 z-0"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10">{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
};
