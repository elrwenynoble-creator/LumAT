
import React from 'react';
import { Play, Upload, Clock, FileText } from 'lucide-react';
import { Lesson } from '../../types';

interface VideoLessonViewProps {
  lesson: Lesson;
}

export const VideoLessonView: React.FC<VideoLessonViewProps> = ({ lesson }) => {
  // Mock Transcript Data
  const transcript = [
    { time: '00:15', speaker: 'Host', text: "Welcome back to the course. Today, we're diving deep into the core mechanics of strategic alignment." },
    { time: '00:45', speaker: 'Host', text: "But first, let's look at this chart. [Visual: Show Growth Trajectory Graph]. As you can see, the upward trend correlates directly with employee engagement scores." },
    { time: '01:20', speaker: 'Host', text: "Why does this matter? Because without alignment, your strategy is just a document gathering dust on a shelf." },
    { time: '02:10', speaker: 'Host', text: "[Visual: Cut to B-Roll of Office Collaboration]. In a real-world scenario, this looks like cross-departmental squads solving problems autonomously." },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Cinematic Video Placeholder */}
      <div className="relative w-full aspect-video bg-gray-900 rounded-xl shadow-2xl overflow-hidden group mb-8 border border-gray-800">
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white/50 group-hover:text-white transition-colors cursor-pointer">
          <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Upload size={32} />
          </div>
          <p className="font-medium tracking-wide text-sm">UPLOAD OR GENERATE VIDEO</p>
          <p className="text-xs text-white/30 mt-2">1080p • 60FPS • MP4</p>
        </div>
        
        {/* Mock Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-800">
          <div className="h-full w-1/3 bg-brand-primary shadow-[0_0_10px_rgba(33,91,234,0.8)]"></div>
        </div>
        
        {/* Overlay Badge */}
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-bold text-white tracking-widest uppercase">AI Director Mode</span>
        </div>
      </div>

      {/* Transcript Section */}
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-brand-dark flex items-center gap-2">
            <FileText size={20} className="text-gray-400" />
            Transcript & Visual Cues
          </h3>
          <div className="flex gap-2">
             <button className="text-xs font-medium text-brand-primary bg-brand-primary/10 px-3 py-1.5 rounded-lg hover:bg-brand-primary/20 transition-colors">
               Export SRT
             </button>
             <button className="text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1.5 rounded-lg hover:bg-gray-200 transition-colors">
               Regenerate Script
             </button>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          {transcript.map((line, idx) => (
            <div 
              key={idx} 
              className={`p-5 border-b border-gray-50 flex gap-6 hover:bg-brand-bg/30 transition-colors group ${
                line.text.includes('[Visual:') ? 'bg-blue-50/30' : ''
              }`}
            >
              <div className="w-16 flex-shrink-0 text-xs font-mono text-gray-400 pt-1 group-hover:text-brand-primary transition-colors">
                {line.time}
              </div>
              <div className="flex-1">
                <p className="text-brand-dark leading-relaxed text-lg">
                  {line.text.split(/(\[Visual:.*?\])/g).map((part, i) => (
                    part.startsWith('[Visual:') ? (
                      <span key={i} className="inline-block mx-1 px-2 py-0.5 rounded bg-brand-secondary/10 text-brand-secondary text-sm font-bold border border-brand-secondary/20">
                        {part.replace('[', '').replace(']', '')}
                      </span>
                    ) : (
                      <span key={i}>{part}</span>
                    )
                  ))}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
