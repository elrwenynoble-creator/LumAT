
import React, { useState } from 'react';
import { Card } from './ui/Card';
import { CourseFormData, CourseStructure } from '../types';
import { generateCourseStructure } from '../services/aiService';
import { StructureEditor } from './StructureEditor';
import { CourseEditor } from './CourseEditor';
import { Loader2, Sparkles, AlertCircle } from 'lucide-react';

interface CourseCreationWizardProps {
  mode: 'topic' | 'document' | 'url' | null;
  onBack: () => void;
}

// Define the steps of the creation process
type WizardStep = 'form' | 'structure_editor' | 'content_editor';

export const CourseCreationWizard: React.FC<CourseCreationWizardProps> = ({ mode, onBack }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // State Management
  const [step, setStep] = useState<WizardStep>('form');
  const [generatedStructure, setGeneratedStructure] = useState<CourseStructure | null>(null);
  
  const [formData, setFormData] = useState<CourseFormData>({
    topic: '',
    jobTitle: '',
    industry: '',
    websiteUrl: '',
    objective: '',
    difficulty: 'Beginner',
    duration: '30 min',
    language: 'English',
    region: 'Global',
  });

  const handleChange = (field: keyof CourseFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setGeneratedStructure(null);

    try {
      const data = await generateCourseStructure(formData);
      setGeneratedStructure(data);
      setStep('structure_editor'); // Move to Phase 2: Architect View
    } catch (err: any) {
      console.error(err);
      setError("Failed to generate course structure. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleStructureSave = (finalStructure: CourseStructure) => {
    console.log("Structure Approved:", finalStructure);
    // Move to Phase 3: Content Editor
    setGeneratedStructure(finalStructure);
    setStep('content_editor');
  };

  // --- RENDER LOGIC ---

  // Phase 3: Content Editor (High Fidelity)
  if (step === 'content_editor' && generatedStructure) {
    return (
      <CourseEditor 
        structure={generatedStructure}
        onBack={() => setStep('structure_editor')} // Allow going back to structure edits
      />
    );
  }

  // Phase 2: Structure Architect View
  if (step === 'structure_editor' && generatedStructure) {
    return (
      <StructureEditor 
        initialStructure={generatedStructure}
        onDiscard={() => {
            setGeneratedStructure(null);
            setStep('form');
        }}
        onSave={handleStructureSave}
      />
    );
  }

  // Phase 1: Configuration Form
  return (
    <div className="animate-fade-in max-w-4xl mx-auto">
      <button 
        onClick={onBack}
        className="mb-6 text-sm text-gray-500 hover:text-brand-primary flex items-center gap-1"
      >
        ← Back to selection
      </button>

      <Card className="border-t-4 border-brand-primary">
        <div className="mb-8 border-b border-gray-100 pb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-brand-primary/10 p-2 rounded-lg text-brand-primary">
              <Sparkles size={24} />
            </div>
            <h2 className="text-2xl font-bold text-brand-dark">Course Generator Engine</h2>
          </div>
          <p className="text-gray-500">
            Configure the logic engine to generate a highly personalized course structure.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section 1: Core Content */}
          <div className="space-y-4">
            <h3 className="text-sm uppercase tracking-wider text-gray-400 font-bold">Core Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Course Topic</label>
                <input
                  type="text"
                  required
                  value={formData.topic}
                  onChange={(e) => handleChange('topic', e.target.value)}
                  placeholder="e.g. Strategic HR Management in Fintech"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Target Job Title</label>
                <input
                  type="text"
                  required
                  value={formData.jobTitle}
                  onChange={(e) => handleChange('jobTitle', e.target.value)}
                  placeholder="e.g. Senior HR Manager"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                <input
                  type="text"
                  required
                  value={formData.industry}
                  onChange={(e) => handleChange('industry', e.target.value)}
                  placeholder="e.g. Banking & Finance"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Website URL</label>
                <input
                  type="url"
                  required
                  value={formData.websiteUrl}
                  onChange={(e) => handleChange('websiteUrl', e.target.value)}
                  placeholder="https://company.com"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"
                />
                <p className="text-xs text-gray-400 mt-1">Used to extract brand values and context.</p>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">General Objective</label>
                <textarea
                  required
                  value={formData.objective}
                  onChange={(e) => handleChange('objective', e.target.value)}
                  placeholder="What should the learner achieve by the end of this course?"
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all resize-none"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Context Logic */}
          <div className="space-y-4 pt-4 border-t border-gray-100">
             <h3 className="text-sm uppercase tracking-wider text-gray-400 font-bold">Context Engine Configuration</h3>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Region Context</label>
                   <select
                      value={formData.region}
                      onChange={(e) => handleChange('region', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none bg-white"
                   >
                      <option value="Global">Global (ISO/PMP/USD)</option>
                      <option value="KSA">KSA (Saudi Law, Vision 2030, SAR)</option>
                      <option value="Bahrain">Bahrain (Tamkeen, Local Law, BHD)</option>
                   </select>
                </div>

                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty Level</label>
                   <select
                      value={formData.difficulty}
                      onChange={(e) => handleChange('difficulty', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none bg-white"
                   >
                      <option value="Beginner">Beginner (Definitions & Awareness)</option>
                      <option value="Expert">Expert (Application & Frameworks)</option>
                      <option value="Advanced">Advanced (Strategy & Leadership)</option>
                   </select>
                </div>

                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Total Duration</label>
                   <select
                      value={formData.duration}
                      onChange={(e) => handleChange('duration', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none bg-white"
                   >
                      <option value="30 min">30 Minutes (15 Lessons)</option>
                      <option value="60 min">60 Minutes (30 Lessons)</option>
                      <option value="120 min">120 Minutes (60 Lessons)</option>
                   </select>
                </div>

                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Output Language</label>
                   <select
                      value={formData.language}
                      onChange={(e) => handleChange('language', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none bg-white"
                   >
                      <option value="English">English</option>
                      <option value="Arabic White Dialect">Arabic White Dialect</option>
                      <option value="Spanish">Spanish</option>
                   </select>
                </div>
             </div>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center gap-2">
              <AlertCircle size={20} />
              {error}
            </div>
          )}

          <div className="pt-4 border-t border-gray-100 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="bg-brand-primary text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-brand-primary/30 hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Generating Structure...
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  Generate Structure
                </>
              )}
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
};
