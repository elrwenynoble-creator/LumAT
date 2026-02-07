
import React, { useState } from 'react';
import { CourseStructure, Lesson, LessonType } from '../types';
import { VideoLessonView } from './editor/VideoLessonView';
import { PodcastLessonView } from './editor/PodcastLessonView';
import { ArticleLessonView } from './editor/ArticleLessonView';
import { 
    ChevronLeft, 
    Share2, 
    CheckCircle2, 
    PlayCircle, 
    Lock, 
    FileText, 
    Mic, 
    Video, 
    Edit3,
    Award
} from 'lucide-react';

interface CourseEditorProps {
  structure: CourseStructure;
  onBack: () => void;
}

export const CourseEditor: React.FC<CourseEditorProps> = ({ structure, onBack }) => {
  // Default to the first lesson of the first module, safe fallback if empty
  const initialLessonId = structure.modules?.[0]?.lessons?.[0]?.id || '';
  const [activeLessonId, setActiveLessonId] = useState<string>(initialLessonId);

  // Helper to find the active lesson object
  const getActiveLesson = (): Lesson | undefined => {
    for (const module of structure.modules) {
      const lesson = module.lessons.find(l => l.id === activeLessonId);
      if (lesson) return lesson;
    }
    return undefined;
  };

  const activeLesson = getActiveLesson();

  // Helper to render icon
  const getIcon = (type: LessonType) => {
    switch (type) {
      case 'Video': return <Video size={14} />;
      case 'Podcast': return <Mic size={14} />;
      case 'Interactive Article': return <FileText size={14} />;
      case 'Quiz': return <CheckCircle2 size={14} />;
      case 'Exam': return <Lock size={14} />;
      default: return <FileText size={14} />;
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] bg-white overflow-hidden animate-fade-in">
      
      {/* Editor Header */}
      <header className="h-16 border-b border-gray-200 flex items-center justify-between px-6 bg-white shrink-0 z-20">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="text-gray-400 hover:text-brand-dark transition-colors">
            <ChevronLeft size={24} />
          </button>
          <div>
            <h2 className="font-bold text-brand-dark text-lg line-clamp-1">{structure.course_title}</h2>
            <div className="flex items-center gap-2 text-xs text-gray-400">
               <span className="w-2 h-2 rounded-full bg-green-500"></span>
               Saved Just now
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
            <Share2 size={16} /> Share Preview
          </button>
          <button className="flex items-center gap-2 px-6 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-lg shadow-brand-primary/20 transition-all">
            <PlayCircle size={18} fill="currentColor" className="text-white/20" /> 
            Publish Course
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        
        {/* Left Sidebar: Navigation Tree */}
        <aside className="w-80 border-r border-gray-200 bg-gray-50/50 overflow-y-auto flex flex-col shrink-0">
            <div className="p-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Course Outline</h3>
                <div className="space-y-6">
                    {structure.modules.map((module, mIdx) => (
                        <div key={module.id}>
                            <div className="flex items-center gap-2 mb-3 px-2">
                                <div className="w-5 h-5 rounded bg-gray-200 text-gray-500 flex items-center justify-center text-[10px] font-bold">
                                    {mIdx + 1}
                                </div>
                                <h4 className="font-bold text-sm text-brand-dark line-clamp-1" title={module.module_title}>
                                    {module.module_title}
                                </h4>
                            </div>
                            <div className="space-y-1 pl-3 border-l-2 border-gray-200 ml-4">
                                {module.lessons.map((lesson) => (
                                    <button
                                        key={lesson.id}
                                        onClick={() => setActiveLessonId(lesson.id)}
                                        className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center justify-between group transition-all ${
                                            activeLessonId === lesson.id 
                                            ? 'bg-white text-brand-primary shadow-sm ring-1 ring-gray-100 font-medium' 
                                            : 'text-gray-500 hover:bg-gray-100 hover:text-brand-dark'
                                        }`}
                                    >
                                        <div className="flex items-center gap-2 overflow-hidden">
                                            <span className={activeLessonId === lesson.id ? 'text-brand-primary' : 'text-gray-400'}>
                                                {getIcon(lesson.type)}
                                            </span>
                                            <span className="truncate">{lesson.lesson_title}</span>
                                        </div>
                                        {lesson.isLocked && <Lock size={12} className="text-gray-300 shrink-0" />}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                    
                    {/* Final Exam Node (Visual Only in Sidebar) */}
                    <div className="pt-2">
                        <div className="w-full text-left px-3 py-3 rounded-xl bg-brand-accent/10 border border-brand-accent/20 text-brand-dark text-sm flex items-center justify-between font-bold cursor-not-allowed opacity-75">
                             <div className="flex items-center gap-2">
                                 <Award size={16} />
                                 Final Exam
                             </div>
                             <Lock size={14} className="text-brand-dark/50" />
                        </div>
                    </div>
                </div>
            </div>
        </aside>

        {/* Main Stage: Content Visualization */}
        <main className="flex-1 overflow-y-auto bg-white relative">
            {activeLesson ? (
                <div className="max-w-5xl mx-auto p-8 md:p-12 pb-32">
                    
                    {/* Breadcrumb / Type Indicator */}
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                             <span className="uppercase tracking-widest text-[10px] font-bold border border-gray-200 px-2 py-0.5 rounded">
                                {activeLesson.type}
                             </span>
                             <span>•</span>
                             <span>{activeLesson.duration_approx}</span>
                        </div>
                        <button className="flex items-center gap-2 text-brand-primary text-sm font-medium hover:underline">
                            <Edit3 size={14} /> Edit Content
                        </button>
                    </div>

                    {/* View Switcher based on Type */}
                    {activeLesson.type === 'Video' && <VideoLessonView lesson={activeLesson} />}
                    {activeLesson.type === 'Podcast' && <PodcastLessonView lesson={activeLesson} />}
                    {activeLesson.type === 'Interactive Article' && <ArticleLessonView lesson={activeLesson} />}
                    
                    {/* Fallback for Quiz/Exam views if selected */}
                    {(activeLesson.type === 'Quiz' || activeLesson.type === 'Exam') && (
                        <div className="flex flex-col items-center justify-center h-96 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50 text-gray-400">
                            <CheckCircle2 size={48} className="mb-4 text-gray-300" />
                            <h3 className="text-xl font-bold text-gray-500">Assessment Mode</h3>
                            <p className="max-w-md text-center mt-2">
                                {activeLesson.type === 'Exam' 
                                ? 'Final Exam content is generated securely and locked for editing.' 
                                : 'Quiz questions are generated based on the module content.'}
                            </p>
                        </div>
                    )}

                </div>
            ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                    Select a lesson to view content
                </div>
            )}
        </main>
      </div>
    </div>
  );
};
