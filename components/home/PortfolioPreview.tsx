"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "./ProjectCard";
import Button from "@/components/ui/Button";
import { getFeaturedProjects } from "@/lib/data/projects";
import { staggerContainer } from "@/lib/animations";

const PortfolioPreview: React.FC = () => {
  const featuredProjects = getFeaturedProjects();

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="Our Work"
          title="Our Latest Projects"
          subtitle="Explore our portfolio of successful solar installations across residential, commercial, and industrial sectors."
          align="center"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              id={project.id}
              title={project.title}
              category={project.category}
              image={project.image}
              delay={index * 0.1}
            />
          ))}
        </motion.div>

        {/* View All Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <Button
            href="/portfolio"
            variant="outline"
            size="lg"
            icon={<ArrowRight className="w-5 h-5" />}
          >
            View All Projects
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioPreview;
