'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '@/lib/data/projects';
import ProjectCard from '@/components/home/ProjectCard';

interface PortfolioGridProps {
  projects: Project[];
}

export function PortfolioGrid({ projects }: PortfolioGridProps) {
  return (
    <motion.div
      layout
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
    >
      <AnimatePresence mode="popLayout">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <ProjectCard
              id={project.id}
              title={project.title}
              category={project.category}
              image={project.image}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
