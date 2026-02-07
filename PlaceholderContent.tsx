
import React, { useEffect, useState } from 'react';
import { Card } from './ui/Card';
import { View, Course } from '../types';
import { Sparkles, FileText, Clock, MoreVertical, Settings, Loader2, BookOpen, Link as LinkIcon, UploadCloud } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getUserCourses } from '../services/courseService';
import { CourseCreationWizard } from './CourseCreationWizard';

interface PlaceholderContentProps {
  view: View;
  setCurrentView: (view: View) => void;
}

// Define the creation modes
type CreationMode = 'topic' | 'document' | 'url' | null;

export const PlaceholderContent: React.FC<PlaceholderContentProps> = ({ view, setCurrentView }) => {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);
  
  // New State: To track which creation flow is active
  const [creationMode, setCreationMode] = useState<CreationMode>(null);

  useEffect(() => {
    // Reset creation mode when view changes
    if (view !== View.NEW_COURSE) {
        setCreationMode(null);
    }

    if (view === View.MY_COURSES && user) {
      setLoading(true);
      getUserCourses(user.uid)
        .then(data => setCourses(data))
        .catch(err => console.error("Failed to load courses", err))
        .finally(() => setLoading(false));
    }
  }, [view, user]);

  // --- VIEW 1: NEW COURSE (Selection & Wizard) ---
  if (view === View.NEW_COURSE) {
    // If a mode is selected, show the Form (Phase 2 Logic goes here)
    if (creationMode) {
        return <CourseCreationWizard mode={creationMode} onBack={() => setCreationMode(null)} />;
    }

    // Default Selection View
    return (
      <div className="space-y-8 animate-fade-in">
        <section className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary/10 text-brand-primary mb-6 shadow-glow">
                <Sparkles size={32} />
            </div>
            <h2 className="text-3xl font-bold text-brand-dark mb-3">What do you want to teach today?</h2>
            <p className="text-gray-500 max-w-lg mx-auto">
                Enter a topic, upload documents, or paste a URL. Our AI will generate a comprehensive course structure for you in seconds.
            </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: From Topic */}
            <Card 
                onClick={() => setCreationMode('topic')}
                className="hover:shadow-lg transition-all cursor-pointer border-brand-primary/10 hover:border-brand-primary hover:-translate-y-1 group"
            >
                <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 text-blue-600 group-hover:scale-110 transition-transform">
                    <FileText size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2 text-brand-dark">From Topic</h3>
                <p className="text-sm text-gray-500">Generate a course by simply typing a subject or title.</p>
            </Card>
            
            {/* Card 2: From Document */}
            <Card 
                onClick={() => setCreationMode('document')}
                className="hover:shadow-lg transition-all cursor-pointer border-brand-primary/10 hover:border-brand-secondary hover:-translate-y-1 group"
            >
                 <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 text-purple-600 group-hover:scale-110 transition-transform">
                    <UploadCloud size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2 text-brand-dark">From Document</h3>
                <p className="text-sm text-gray-500">Upload PDF, Word, or PPT files to convert into a course.</p>
            </Card>

            {/* Card 3: From URL */}
            <Card 
                onClick={() => setCreationMode('url')}
                className="hover:shadow-lg transition-all cursor-pointer border-brand-primary/10 hover:border-brand-accent hover:-translate-y-1 group"
            >
                 <div className="h-12 w-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4 text-yellow-600 group-hover:scale-110 transition-transform">
                    <LinkIcon size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2 text-brand-dark">From URL</h3>
                <p className="text-sm text-gray-500">Paste a link to a blog post, article, or video.</p>
            </Card>
        </div>
      </div>
    );
  }

  // --- VIEW 2: MY COURSES ---
  if (view === View.MY_COURSES) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex justify-between items-center mb-4">
             <div className="flex gap-2">
                 <button className="px-4 py-2 bg-white rounded-lg text-sm font-medium shadow-sm text-brand-dark border border-gray-100">All</button>
                 <button className="px-4 py-2 text-gray-500 hover:bg-white hover:text-brand-dark rounded-lg text-sm font-medium transition-colors">Published</button>
                 <button className="px-4 py-2 text-gray-500 hover:bg-white hover:text-brand-dark rounded-lg text-sm font-medium transition-colors">Drafts</button>
             </div>
        </div>
        
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 size={40} className="animate-spin text-brand-primary mb-4" />
            <p className="text-sm text-gray-400">Loading your library...</p>
          </div>
        ) : courses.length === 0 ? (
          <Card className="flex flex-col items-center justify-center py-16 text-center border-dashed">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <BookOpen size={24} className="text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-brand-dark">No courses found</h3>
            <p className="text-gray-500 mt-2 mb-6">You haven't generated any courses yet.</p>
            <button 
              onClick={() => setCurrentView(View.NEW_COURSE)}
              className="px-6 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-brand-primary/20"
            >
              Create your first course
            </button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {courses.map((course) => (
                <Card key={course.id} className="flex gap-4 hover:shadow-lg transition-all group cursor-pointer border border-transparent hover:border-brand-primary/20">
                    <div className="w-32 h-32 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden relative">
                         <img 
                            src={course.thumbnailUrl || `https://ui-avatars.com/api/?name=${course.title}&background=random`} 
                            alt="Thumbnail" 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                         />
                         <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-bold text-brand-dark uppercase tracking-wide">
                             {course.status}
                         </div>
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-lg text-brand-dark line-clamp-1 group-hover:text-brand-primary transition-colors">{course.title}</h3>
                                <button className="text-gray-400 hover:text-brand-dark p-1 hover:bg-gray-100 rounded-full"><MoreVertical size={16} /></button>
                            </div>
                            <p className="text-sm text-gray-500 mt-1 line-clamp-2 leading-relaxed">{course.description || "No description provided."}</p>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-gray-400 mt-3 border-t border-gray-100 pt-3">
                            {course.duration && <span className="flex items-center gap-1"><Clock size={12} /> {course.duration}</span>}
                            {course.modulesCount && <span className="flex items-center gap-1"><FileText size={12} /> {course.modulesCount} Modules</span>}
                            {/* Chip for Category */}
                            <span className="text-brand-primary bg-brand-primary/5 px-2 py-0.5 rounded-full ml-auto font-medium">
                                {course.category || 'General'}
                            </span>
                        </div>
                    </div>
                </Card>
            ))}
          </div>
        )}
      </div>
    );
  }

  // --- VIEW 3: SETTINGS ---
  return (
    <Card className="min-h-[400px] flex items-center justify-center text-gray-400">
        <div className="text-center animate-fade-in">
            <Settings size={48} className="mx-auto mb-4 opacity-20" />
            <h3 className="text-lg font-medium text-gray-600">Settings</h3>
            <p>Profile and preferences configuration coming soon.</p>
        </div>
    </Card>
  );
};
