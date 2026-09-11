import React, { useState, useEffect } from 'react';
import { 
  Minus, Square, X, Monitor, Shield, Volume2, 
  Sparkles, Camera, HeartPulse, Brain, Music, 
  HelpCircle, CheckCircle, RefreshCw, Download
} from 'lucide-react';
import { ActiveTab, EmotionType } from '../types';

interface DesktopHeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  userMood: EmotionType | null;
  onOpenMoodCheckin: () => void;
  onOpenBreathing: () => void;
  onOpenExeInfo: () => void;
  isCameraActive: boolean;
  onToggleCamera: () => void;
  activeAudioTitle: string | null;
  userXp: number;
}

export const DesktopHeader: React.FC<DesktopHeaderProps> = ({
  activeTab,
  setActiveTab,
  userMood,
  onOpenMoodCheckin,
  onOpenBreathing,
  onOpenExeInfo,
  isCameraActive,
  onToggleCamera,
  activeAudioTitle,
  userXp,
}) => {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setCurrentTime(d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleFullscreenToggle = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const getMoodEmoji = (mood: EmotionType | null) => {
    switch (mood) {
      case 'very_sad': return '😢 Sad/Low';
      case 'sad': return '🙁 Down';
      case 'neutral': return '😐 Balanced';
      case 'happy': return '🙂 Good';
      case 'very_happy': return '😄 Joyful';
      default: return '❓ Set Mood';
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-sky-100 shadow-xs">
      {/* Top PC Window Bar (EXE Desktop Simulation) */}
      <div className="bg-gradient-to-r from-sky-900 via-sky-800 to-sky-950 text-white text-xs px-3 py-1.5 flex items-center justify-between select-none">
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-semibold tracking-wide text-sky-100 flex items-center gap-1.5">
            <Monitor className="w-3.5 h-3.5 text-cyan-300" />
            MindLMS Desktop Workstation v2.4 (PC Win32/x64 Standalone Engine)
          </span>
          <span className="hidden md:inline-block text-[10px] px-1.5 py-0.5 rounded bg-sky-700/60 text-sky-200 border border-sky-600/40">
            Offline & Local Storage Ready
          </span>
        </div>

        <div className="flex items-center space-x-3 text-sky-200 text-[11px]">
          <span className="hidden sm:inline font-mono text-cyan-200">{currentTime}</span>
          <button 
            id="btn-desktop-exe-guide"
            onClick={onOpenExeInfo}
            className="hover:text-white bg-sky-700/80 hover:bg-sky-600 px-2.5 py-0.5 rounded text-[11px] font-semibold text-cyan-100 transition-colors flex items-center gap-1.5 border border-sky-600 shadow-xs"
            title="Download & Run on your PC"
          >
            <Download className="w-3 h-3 text-cyan-300 animate-bounce" />
            <span>Download & Run on PC</span>
          </button>
          
          {/* Windows-style controls */}
          <div className="flex items-center space-x-1 pl-2 border-l border-sky-700">
            <button 
              onClick={() => alert('MindLMS is running in focused desktop mode. Use window controls to resize or minimize.')}
              className="p-1 hover:bg-sky-700 rounded text-sky-300 hover:text-white transition-colors"
              title="Minimize"
            >
              <Minus className="w-3 h-3" />
            </button>
            <button 
              onClick={handleFullscreenToggle}
              className="p-1 hover:bg-sky-700 rounded text-sky-300 hover:text-white transition-colors"
              title="Maximize / Fullscreen"
            >
              <Square className="w-2.5 h-2.5" />
            </button>
            <button 
              onClick={() => alert('MindLMS is safely running. Close browser tab or press Esc to exit fullscreen.')}
              className="p-1 hover:bg-red-500/80 rounded text-sky-300 hover:text-white transition-colors"
              title="Close"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
        {/* Logo & Brand */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 via-sky-500 to-cyan-400 p-0.5 shadow-md shadow-sky-500/20 flex items-center justify-center text-white">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg tracking-tight text-slate-800">Mind<span className="text-sky-600">LMS</span></span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-sky-100 text-sky-700 border border-sky-200">
                Cognitive & Mood
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium hidden sm:block">Aptitude Intelligence • Facial Emotion Tracking • Sound Therapy</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center space-x-1 sm:space-x-2 bg-sky-50/80 p-1 rounded-xl border border-sky-200/70">
          <button
            id="nav-tab-dashboard"
            onClick={() => setActiveTab('dashboard')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'dashboard'
                ? 'bg-white text-sky-700 shadow-xs border border-sky-100'
                : 'text-slate-600 hover:text-sky-700 hover:bg-sky-100/50'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-500" />
            <span>Overview</span>
          </button>

          <button
            id="nav-tab-quizzes"
            onClick={() => setActiveTab('quizzes')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'quizzes'
                ? 'bg-white text-sky-700 shadow-xs border border-sky-100'
                : 'text-slate-600 hover:text-sky-700 hover:bg-sky-100/50'
            }`}
          >
            <Brain className="w-3.5 h-3.5 text-sky-500" />
            <span>Visual Aptitude</span>
          </button>

          <button
            id="nav-tab-music"
            onClick={() => setActiveTab('music_therapy')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'music_therapy'
                ? 'bg-white text-sky-700 shadow-xs border border-sky-100'
                : 'text-slate-600 hover:text-sky-700 hover:bg-sky-100/50'
            }`}
          >
            <Music className="w-3.5 h-3.5 text-sky-500" />
            <span>Music Therapy</span>
            {activeAudioTitle && (
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            )}
          </button>

          <button
            id="nav-tab-games"
            onClick={() => setActiveTab('games')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'games'
                ? 'bg-white text-sky-700 shadow-xs border border-sky-100'
                : 'text-slate-600 hover:text-sky-700 hover:bg-sky-100/50'
            }`}
          >
            <HeartPulse className="w-3.5 h-3.5 text-sky-500" />
            <span>IQ Games (12)</span>
          </button>
        </nav>

        {/* Actions & Mood Pills */}
        <div className="flex items-center space-x-2">
          {/* Mood Check-in Pill */}
          <button
            id="btn-open-mood-checkin"
            onClick={onOpenMoodCheckin}
            className="hidden md:flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl bg-sky-100/80 hover:bg-sky-200/80 text-sky-800 text-xs font-semibold border border-sky-200 transition-colors"
            title="Update your daily mood"
          >
            <span>{getMoodEmoji(userMood)}</span>
          </button>

          {/* Quick Breathing Action */}
          <button
            id="btn-quick-breathing"
            onClick={onOpenBreathing}
            className="flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-cyan-800 text-xs font-semibold border border-cyan-200 transition-colors"
            title="Start Guided Breathing"
          >
            <HeartPulse className="w-3.5 h-3.5 text-cyan-600" />
            <span className="hidden lg:inline">Breathe</span>
          </button>

          {/* Webcam Facial Recognition Toggle */}
          <button
            id="btn-toggle-camera-hud"
            onClick={onToggleCamera}
            className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              isCameraActive 
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800 shadow-xs' 
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
            title={isCameraActive ? 'Facial AI Recognition is Live' : 'Enable Facial AI Recognition'}
          >
            <Camera className={`w-3.5 h-3.5 ${isCameraActive ? 'text-emerald-600 animate-pulse' : 'text-slate-400'}`} />
            <span className="hidden sm:inline">{isCameraActive ? 'Face AI: On' : 'Face AI'}</span>
          </button>

          {/* XP Badge */}
          <div className="hidden sm:flex items-center space-x-1 px-2.5 py-1 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
            <span>✨ {userXp} XP</span>
          </div>
        </div>
      </div>
    </header>
  );
};
