'use client';

import { motion } from 'framer-motion';
import { ProjectCategory } from '@/lib/data/projects';

interface FilterBarProps {
  categories: ProjectCategory[];
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
}

export function FilterBar({ categories, activeCategory, onCategoryChange }: FilterBarProps) {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-12">
      {categories.map((category) => {
        const isActive = activeCategory === category;
        
        return (
          <motion.button
            key={category}
            onClick={() => onCategoryChange(category)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`
              relative px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300
              ${isActive 
                ? 'bg-orange-500 text-white shadow-lg' 
                : 'bg-white text-gray-700 border border-gray-200 hover:border-orange-300 hover:text-orange-500'
              }
            `}
          >
            {category}
            
            {/* Active indicator */}
            {isActive && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-orange-500 rounded-xl -z-10"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
