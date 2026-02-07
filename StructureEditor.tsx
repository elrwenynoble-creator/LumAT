
import React, { useState, useEffect } from 'react';
import { CourseStructure, Module, Lesson, LessonType } from '../types';
import { 
  GripVertical, 
  Trash2, 
  Plus, 
  Video, 
  Mic, 
  FileText, 
  HelpCircle, 
  Award, 
  Save, 
  ChevronDown, 
  CheckCircle2 
} from 'lucide-react';
import { Card } from './ui/Card';

interface StructureEditorProps {
  initialStructure: CourseStructure;
  onSave: (finalStructure: CourseStructure) => void;
  onDiscard: () => void;
}

export const StructureEditor: React.FC<StructureEditorProps> = ({ initialStructure, onSave, onDiscard }) => {
  const [structure, setStructure] = useState<CourseStructure>(initialStructure);
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);

  // Initialize: Inject IDs, Mandatory Quizzes, and Final Exam if missing
  useEffect(() => {
    const sanitizeStructure = () => {
      const newModules = initialStructure.modules.map((mod, index) => {
        const modId = `mod-${Date.now()}-${index}`;
        
        // 1. Ensure all lessons have IDs and standard properties
        let lessons: Lesson[] = mod.lessons.map((l, lIdx) => ({
          ...l,
          id: l.id || `less-${modId}-${lIdx}`,
          description: l.description || "Brief description of the lesson content...",
          isLocked: false
        }));

        // 2. Business Rule: Every Module MUST end with a "Module Quiz"
        const hasQuiz = lessons.some(l => l.type === 'Quiz');
        if (!hasQuiz) {
          lessons.push({
            id: `quiz-${modId}`,
            lesson_title: 'Module Quiz',
            description: 'Assess learner understanding of this module (5 Questions).',
            type: 'Quiz',
            duration_approx: '10 min',
            isLocked: true
          });
        }

        return {
          ...mod,
          id: mod.id || modId,
          lessons
        };
      });

      // 3. Business Rule: Course MUST end with a "Final Exam"
      // We check if the last module is a specialized "Exam Module" or just append it to the structure logic
      // For this UI, we will render the Final Exam as a distinct block at the bottom, 
      // but we store it in the state possibly as a special module or implied. 
      // Let's explicitly add a "Final Exam" node if it doesn't exist in the last module.
      
      // *Implementation Choice*: We will render the Final Exam separately in the UI, 
      // but strictly speaking, it's part of the course. Let's keep it visually separate.
      
      setStructure({ ...initialStructure, modules: newModules });
    };

    sanitizeStructure();
  }, [initialStructure]);

  // --- Actions ---

  const handleModuleTitleChange = (modIndex: number, newTitle: string) => {
    const newModules = [...structure.modules];
    newModules[modIndex].module_title = newTitle;
    setStructure({ ...structure, modules: newModules });
  };

  const handleLessonChange = (modIndex: number, lessonIndex: number, field: keyof Lesson, value: any) => {
    const newModules = [...structure.modules];
    newModules[modIndex].lessons[lessonIndex] = {
      ...newModules[modIndex].lessons[lessonIndex],
      [field]: value
    };
    setStructure({ ...structure, modules: newModules });
  };

  const addLesson = (modIndex: number) => {
    const newModules = [...structure.modules];
    // Insert before the Quiz (which is usually the last item)
    const quizIndex = newModules[modIndex].lessons.findIndex(l => l.type === 'Quiz');
    const insertIndex = quizIndex === -1 ? newModules[modIndex].lessons.length : quizIndex;

    const newLesson: Lesson = {
      id: `new-${Date.now()}`,
      lesson_title: 'New Lesson',
      type: 'Video',
      duration_approx: '5 min',
      description: 'Enter lesson description...',
      isLocked: false
    };

    newModules[modIndex].lessons.splice(insertIndex, 0, newLesson);
    setStructure({ ...structure, modules: newModules });
  };

  const deleteLesson = (modIndex: number, lessonIndex: number) => {
    const newModules = [...structure.modules];
    if (newModules[modIndex].lessons[lessonIndex].isLocked) return;
    newModules[modIndex].lessons.splice(lessonIndex, 1);
    setStructure({ ...structure, modules: newModules });
  };

  const getIconForType = (type: LessonType) => {
    switch (type) {
      case 'Video': return <Video size={16} className="text-red-500" />;
      case 'Podcast': return <Mic size={16} className="text-purple-500" />;
      case 'Interactive Article': return <FileText size={16} className="text-blue-500" />;
      case 'Quiz': return <HelpCircle size={16} className="text-orange-500" />;
      case 'Exam': return <Award size={16} className="text-yellow-600" />;
      default: return <FileText size={16} />;
    }
  };

  return (
    <div className="animate-fade-in space-y-6 pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div>
          <h2 className="text-xl font-bold text-brand-dark">Structure Editor</h2>
          <p className="text-sm text-gray-500">Review and refine the course skeleton before content generation.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={onDiscard}
            className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Discard
          </button>
          <button 
            onClick={() => onSave(structure)}
            className="px-6 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-lg shadow-brand-primary/20 flex items-center gap-2 transition-all hover:scale-105"
          >
            <CheckCircle2 size={18} />
            Approve & Generate Content
          </button>
        </div>
      </div>

      {/* Modules List */}
      <div className="space-y-6">
        {structure.modules.map((module, mIdx) => (
          <div key={module.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-all hover:shadow-md">
            
            {/* Module Header */}
            <div className="bg-gray-50/50 p-4 border-b border-gray-100 flex items-center gap-3">
              <div className="bg-brand-primary/10 text-brand-primary font-bold w-8 h-8 flex items-center justify-center rounded-lg text-sm">
                {mIdx + 1}
              </div>
              <input 
                type="text" 
                value={module.module_title}
                onChange={(e) => handleModuleTitleChange(mIdx, e.target.value)}
                className="bg-transparent font-bold text-lg text-brand-dark flex-1 border-none focus:ring-0 focus:outline-none placeholder-gray-300"
                placeholder="Module Title"
              />
              <button 
                onClick={() => addLesson(mIdx)}
                className="text-brand-primary hover:bg-brand-primary/10 p-2 rounded-lg transition-colors flex items-center gap-1 text-xs font-semibold"
              >
                <Plus size={14} /> Add Lesson
              </button>
            </div>

            {/* Lessons List */}
            <div className="divide-y divide-gray-50">
              {module.lessons.map((lesson, lIdx) => (
                <div 
                  key={lesson.id} 
                  className={`p-4 group transition-colors ${lesson.type === 'Quiz' ? 'bg-orange-50/30' : 'hover:bg-gray-50'}`}
                >
                  <div className="flex items-start gap-4">
                    {/* Drag Handle (Visual Only) */}
                    <div className="mt-3 text-gray-300 cursor-grab active:cursor-grabbing hover:text-gray-400">
                      <GripVertical size={18} />
                    </div>

                    {/* Content Form */}
                    <div className="flex-1 space-y-3">
                      <div className="flex flex-col md:flex-row gap-3">
                        <div className="flex-1">
                          <input 
                            type="text" 
                            value={lesson.lesson_title}
                            readOnly={lesson.isLocked}
                            onChange={(e) => handleLessonChange(mIdx, lIdx, 'lesson_title', e.target.value)}
                            className={`w-full font-medium text-brand-dark bg-transparent border-b border-transparent focus:border-brand-primary focus:outline-none transition-colors ${lesson.isLocked ? 'cursor-default opacity-80' : ''}`}
                          />
                        </div>
                        
                        {/* Format Selector */}
                        <div className="flex items-center gap-2">
                           {lesson.isLocked ? (
                             <span className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border ${
                               lesson.type === 'Quiz' ? 'bg-orange-100 text-orange-700 border-orange-200' : 'bg-gray-100 text-gray-600 border-gray-200'
                             }`}>
                                {getIconForType(lesson.type)}
                                {lesson.type === 'Quiz' ? 'Module Quiz (5 Questions)' : lesson.type}
                             </span>
                           ) : (
                             <div className="relative group/selector">
                                <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-600 hover:border-brand-primary transition-colors">
                                  {getIconForType(lesson.type)}
                                  {lesson.type}
                                  <ChevronDown size={12} className="opacity-50" />
                                </button>
                                {/* Custom Dropdown */}
                                <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-gray-100 shadow-xl rounded-lg overflow-hidden z-10 hidden group-hover/selector:block animate-in fade-in zoom-in-95 duration-200">
                                  {['Video', 'Podcast', 'Interactive Article'].map((type) => (
                                    <button
                                      key={type}
                                      onClick={() => handleLessonChange(mIdx, lIdx, 'type', type)}
                                      className={`w-full text-left px-4 py-2 text-xs hover:bg-brand-bg flex items-center gap-2 ${lesson.type === type ? 'text-brand-primary bg-blue-50' : 'text-gray-600'}`}
                                    >
                                      {getIconForType(type as LessonType)}
                                      {type}
                                    </button>
                                  ))}
                                </div>
                             </div>
                           )}
                           
                           {/* Actions */}
                           {!lesson.isLocked && (
                             <button 
                               onClick={() => deleteLesson(mIdx, lIdx)}
                               className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                             >
                               <Trash2 size={16} />
                             </button>
                           )}
                        </div>
                      </div>

                      {/* Description */}
                      <textarea 
                        value={lesson.description || ''}
                        onChange={(e) => handleLessonChange(mIdx, lIdx, 'description', e.target.value)}
                        readOnly={lesson.isLocked}
                        rows={1}
                        className="w-full text-sm text-gray-500 bg-transparent border-none focus:ring-0 focus:outline-none resize-none placeholder-gray-300"
                        placeholder="Add a brief description..."
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* FINAL EXAM NODE */}
      <div className="mt-8 border-2 border-brand-accent/50 bg-brand-accent/5 rounded-xl p-1 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Award size={120} />
        </div>
        <div className="bg-white/50 backdrop-blur-sm rounded-lg p-6 flex items-center gap-6">
          <div className="h-16 w-16 bg-gradient-to-br from-brand-accent to-yellow-400 rounded-full flex items-center justify-center shadow-lg shadow-yellow-200 text-brand-dark">
             <Award size={32} />
          </div>
          <div className="flex-1">
             <h3 className="text-xl font-bold text-brand-dark">Comprehensive Final Exam</h3>
             <p className="text-gray-600 text-sm mt-1">
               A mandatory 15-question assessment covering all modules. This ensures learning objectives are met before certification.
             </p>
          </div>
          <div className="px-4 py-2 bg-brand-dark text-white text-xs font-bold rounded uppercase tracking-wider">
            Locked
          </div>
        </div>
      </div>

      {/* Floating Action Button (Mobile) */}
      <div className="fixed bottom-6 right-6 md:hidden">
        <button 
          onClick={() => onSave(structure)}
          className="w-14 h-14 bg-brand-primary text-white rounded-full shadow-lg shadow-brand-primary/40 flex items-center justify-center"
        >
          <Save size={24} />
        </button>
      </div>
    </div>
  );
};
