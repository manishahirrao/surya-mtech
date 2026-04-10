'use client';

import { useState, useEffect } from 'react';
import { projects, getProjectsByCategory, getCategories, ProjectCategory } from '@/lib/data/projects';
import { FilterBar } from '@/components/portfolio/FilterBar';
import { PortfolioGrid } from '@/components/portfolio/PortfolioGrid';

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const categories = getCategories();
  const filteredProjects = getProjectsByCategory(activeCategory);

  // Set page metadata using useEffect
  useEffect(() => {
    document.title = 'Solar Projects Portfolio | Suryamtech Engineering - Bhopal';
  }, []);

  return (
    <main className="min-h-screen">
      {/* Page Header Banner */}
      <section className="relative bg-gradient-to-r from-orange-600 to-orange-500 py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <nav className="flex items-center gap-2 text-sm text-orange-100 mb-4">
            <a href="/" className="hover:text-white transition-colors">Home</a>
            <span>/</span>
            <span className="text-white">Portfolio</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Portfolio
          </h1>
          <p className="text-xl text-orange-100 max-w-2xl">
            Explore our successful solar projects across Madhya Pradesh
          </p>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            <div className="bg-white p-6 rounded-xl border border-gray-200 text-center">
              <div className="text-3xl font-bold text-orange-500 mb-1">180K+</div>
              <div className="text-sm text-gray-600">Installed Capacity</div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-1">12K+</div>
              <div className="text-sm text-gray-600">Systems Installed</div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 text-center">
              <div className="text-3xl font-bold text-green-500 mb-1">500+</div>
              <div className="text-sm text-gray-600">Happy Clients</div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-1">10+</div>
              <div className="text-sm text-gray-600">Years Experience</div>
            </div>
          </div>

          {/* Filter Bar */}
          <FilterBar
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />

          {/* Portfolio Grid */}
          <PortfolioGrid projects={filteredProjects} />

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="bg-gradient-to-r from-orange-500 to-blue-600 rounded-3xl p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Solar Journey?
            </h2>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
              Join hundreds of satisfied clients who have made the switch to clean, renewable energy
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
              >
                Get Free Consultation
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="tel:+919993642777"
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-colors"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Data - BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://suryamtechsolar.com'
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Portfolio',
                item: 'https://suryamtechsolar.com/portfolio'
              }
            ]
          })
        }}
      />
    </main>
  );
}
