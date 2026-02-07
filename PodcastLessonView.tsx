
import React from 'react';
import { Play, SkipBack, SkipForward, Mic, Volume2, Download, Wand2 } from 'lucide-react';
import { Lesson } from '../../types';

interface PodcastLessonViewProps {
  lesson: Lesson;
}

export const PodcastLessonView: React.FC<PodcastLessonViewProps> = ({ lesson }) => {
  // Mock Dialogue Data
  const dialogue = [
    { speaker: 'Host', text: "So, we've talked about the theory. But how does this actually apply when you're managing a team of twenty people remotely?" },
    { speaker: 'Guest', text: "That's the million-dollar question, Sarah. It really comes down to trust signals. You can't micromanage through a screen." },
    { speaker: 'Host', text: "Trust signals? Expand on that." },
    { speaker: 'Guest', text: "Sure. It's about output over hours. Are they hitting their OKRs? If yes, does it matter if they work at 2 AM or 2 PM?" },
    { speaker: 'Host', text: "Controversial take for some of our traditional listeners!", type: 'reaction' },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Audio Player Card */}
      <div className="bg-brand-dark rounded-2xl p-6 text-white shadow-xl mb-10 flex flex-col md:flex-row gap-8 items-center relative overflow-hidden">
        {/* Background Gradient Mesh */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/20 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-secondary/20 blur-[80px] rounded-full pointer-events-none"></div>

        {/* Album Art */}
        <div className="w-40 h-40 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl shadow-2xl flex items-center justify-center border border-white/10 relative z-10 shrink-0">
          <Mic size={40} className="text-white/20" />
          <div className="absolute bottom-3 left-3">
             <div className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">Episode 01</div>
             <div className="text-xs font-bold text-white mt-0.5">Strategic Leadership</div>
          </div>
        </div>

        {/* Controls & Waveform */}
        <div className="flex-1 w-full relative z-10">
          <div className="flex items-center justify-between mb-2">
             <h3 className="text-xl font-bold">{lesson.lesson_title}</h3>
             <span className="text-xs font-mono text-gray-400 bg-white/5 px-2 py-1 rounded">12:45</span>
          </div>
          
          {/* Fake Waveform */}
          <div className="h-16 flex items-center gap-1 mb-6 opacity-80">
            {Array.from({ length: 40 }).map((_, i) => (
              <div 
                key={i} 
                className="w-1.5 bg-brand-primary rounded-full animate-pulse"
                style={{ 
                  height: `${Math.max(20, Math.random() * 100)}%`,
                  animationDelay: `${i * 0.05}s`
                }}
              ></div>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <button className="text-gray-400 hover:text-white transition-colors"><SkipBack size={20} /></button>
            <button className="w-12 h-12 bg-white text-brand-dark rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg shadow-white/20">
              <Play size={20} fill="currentColor" className="ml-1" />
            </button>
            <button className="text-gray-400 hover:text-white transition-colors"><SkipForward size={20} /></button>
            
            <div className="flex-1"></div>
            
            <div className="flex items-center gap-2 text-gray-400">
               <Volume2 size={16} />
               <div className="w-20 h-1 bg-gray-700 rounded-full overflow-hidden">
                 <div className="w-3/4 h-full bg-gray-400"></div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Script / Dialogue View */}
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-6">
            <h4 className="font-bold text-gray-500 uppercase tracking-wider text-xs">Generated Script</h4>
            <button className="text-brand-primary text-xs font-bold flex items-center gap-1 hover:underline">
               <Wand2 size={12} /> Regenerate Voices
            </button>
        </div>

        {dialogue.map((line, idx) => (
          <div key={idx} className={`flex gap-4 ${line.speaker === 'Guest' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 border-2 ${
                line.speaker === 'Host' 
                ? 'bg-brand-primary text-white border-brand-primary' 
                : 'bg-white text-brand-secondary border-brand-secondary'
            }`}>
                {line.speaker === 'Host' ? 'H' : 'G'}
            </div>
            
            <div className={`flex flex-col max-w-[80%] ${line.speaker === 'Guest' ? 'items-end' : 'items-start'}`}>
                <span className="text-xs text-gray-400 mb-1 font-medium">{line.speaker}</span>
                <div className={`px-5 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    line.speaker === 'Host'
                    ? 'bg-white text-brand-dark rounded-tl-none border border-gray-100'
                    : 'bg-brand-secondary/10 text-brand-dark rounded-tr-none border border-brand-secondary/10'
                }`}>
                    {line.text}
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
