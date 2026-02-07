
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Quote, Image as ImageIcon } from 'lucide-react';
import { Lesson } from '../../types';

interface ArticleLessonViewProps {
  lesson: Lesson;
}

export const ArticleLessonView: React.FC<ArticleLessonViewProps> = ({ lesson }) => {
  // Mock Data
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);

  const flipCards = [
    { front: "Strategic Drift", back: "When a strategy fails to keep pace with environmental changes." },
    { front: "Blue Ocean", back: "Creating new market space rather than competing in an existing one." },
    { front: "SWOT Analysis", back: "Strengths, Weaknesses, Opportunities, and Threats framework." },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl mx-auto pb-20">
      
      {/* Article Header */}
      <header className="mb-10 text-center">
        <div className="inline-block px-3 py-1 bg-blue-50 text-brand-primary rounded-full text-xs font-bold uppercase tracking-wider mb-4">
          Interactive Article
        </div>
        <h1 className="text-4xl font-extrabold text-brand-dark mb-4 leading-tight">
          {lesson.lesson_title}
        </h1>
        <p className="text-xl text-gray-500 leading-relaxed">
          {lesson.description || "A deep dive into the fundamental concepts with interactive checkpoints."}
        </p>
      </header>

      {/* Hero Image Mock */}
      <div className="w-full h-64 bg-gray-100 rounded-2xl mb-12 flex items-center justify-center text-gray-400 border border-gray-200">
        <div className="flex flex-col items-center gap-2">
            <ImageIcon size={32} />
            <span className="text-sm font-medium">Hero Image: Corporate Strategy Meeting</span>
        </div>
      </div>

      {/* Content Block 1 */}
      <div className="prose prose-lg text-gray-600 mb-12">
        <p className="mb-6">
          Effective strategy isn't just about planning; it's about execution. Many organizations fail not because they lack a vision, but because they lack the operational alignment to realize it.
        </p>
        <p>
          In this section, we will explore three critical frameworks that help bridge the gap between high-level goals and daily tasks.
        </p>
      </div>

      {/* Interactive Component: Flip Cards */}
      <div className="my-12">
        <h3 className="text-xl font-bold text-brand-dark mb-6 flex items-center gap-2">
          <span className="w-1 h-6 bg-brand-accent rounded-full"></span>
          Key Concepts (Hover to Reveal)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {flipCards.map((card, idx) => (
                <div key={idx} className="group h-40 w-full perspective-1000 cursor-pointer">
                    <div className="relative w-full h-full transition-all duration-500 preserve-3d group-hover:rotate-y-180">
                        {/* Front */}
                        <div className="absolute inset-0 backface-hidden bg-white border border-gray-200 shadow-soft rounded-xl flex items-center justify-center p-4 text-center">
                            <h4 className="font-bold text-lg text-brand-primary">{card.front}</h4>
                        </div>
                        {/* Back */}
                        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-brand-primary text-white rounded-xl flex items-center justify-center p-4 text-center shadow-lg">
                            <p className="text-sm font-medium">{card.back}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* Quote Block */}
      <div className="my-12 relative p-8 bg-brand-dark text-white rounded-2xl overflow-hidden">
        <Quote className="absolute top-4 left-4 text-white/10" size={60} />
        <blockquote className="relative z-10 text-xl md:text-2xl font-serif italic text-center leading-relaxed">
          "Strategy without tactics is the slowest route to victory. Tactics without strategy is the noise before defeat."
        </blockquote>
        <div className="mt-6 text-center font-bold text-brand-accent text-sm uppercase tracking-widest">
            — Sun Tzu
        </div>
      </div>

      {/* Interactive Component: Accordion */}
      <div className="my-12">
        <h3 className="text-xl font-bold text-brand-dark mb-6 flex items-center gap-2">
          <span className="w-1 h-6 bg-brand-secondary rounded-full"></span>
          Deep Dive Sections
        </h3>
        <div className="space-y-3">
          {[1, 2, 3].map((item, idx) => (
            <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden bg-white">
              <button 
                onClick={() => setOpenAccordion(openAccordion === idx ? null : idx)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-bold text-brand-dark">Framework Element #{item}</span>
                {openAccordion === idx ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
              </button>
              {openAccordion === idx && (
                <div className="p-4 pt-0 text-gray-600 text-sm leading-relaxed border-t border-gray-100 mt-2">
                    This detailed section explains the nuances of framework element #{item}. It provides examples, implementation steps, and common pitfalls to avoid during the execution phase.
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
