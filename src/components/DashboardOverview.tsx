import React from 'react';
import { 
  Brain, Music, HeartPulse, Sparkles, Trophy, 
  ArrowRight, Camera, CheckCircle2, Shield, Activity, Monitor 
} from 'lucide-react';
import { ActiveTab, EmotionType } from '../types';

interface DashboardOverviewProps {
  onNavigate: (tab: ActiveTab) => void;
  userMood: EmotionType | null;
  onOpenMoodCheckin: () => void;
  onOpenBreathing: () => void;
  onOpenExeInfo: () => void;
  userXp: number;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  onNavigate,
  userMood,
  onOpenMoodCheckin,
  onOpenBreathing,
  onOpenExeInfo,
  userXp,
}) => {
  const getMoodDetails = (mood: EmotionType | null) => {
    switch (mood) {
      case 'very_sad':
        return {
          emoji: '😢',
          title: 'Sad / Low Energy',
          advice: 'Your nervous system needs gentle frequency harmonics and 4-7-8 deep breathing.',
          ctaText: 'Listen to 396Hz Sorrow Release',
          ctaTab: 'music_therapy' as ActiveTab,
        };
      case 'sad':
        return {
          emoji: '🙁',
          title: 'Down / Anxious',
          advice: 'Cortisol levels may be elevated. 432Hz natural frequency and Zen Untangle will restore calm.',
          ctaText: 'Play Zen Untangle Game',
          ctaTab: 'games' as ActiveTab,
        };
      case 'neutral':
        return {
          emoji: '😐',
          title: 'Balanced & Steady',
          advice: 'Ready for deep cognitive learning. Test your visual aptitude with Raven matrices.',
          ctaText: 'Start Visual Aptitude Quiz',
          ctaTab: 'quizzes' as ActiveTab,
        };
      case 'happy':
        return {
          emoji: '🙂',
          title: 'Calm & Motivated',
          advice: 'Great cognitive equilibrium! Challenge yourself with the Laser Deflector and 528Hz Joy audio.',
          ctaText: 'Play Laser Deflector Game',
          ctaTab: 'games' as ActiveTab,
        };
      case 'very_happy':
        return {
          emoji: '😄',
          title: 'Peak Vitality & Joy',
          advice: 'Maximum neuroplasticity window open! Conquer the Dual N-Back cognitive trainer.',
          ctaText: 'Launch Dual N-Back Memory',
          ctaTab: 'games' as ActiveTab,
        };
      default:
        return {
          emoji: '❓',
          title: 'Mood Not Checked In Today',
          advice: 'Start by answering: How is your mood today? MindLMS will tailor your acoustic therapy.',
          ctaText: 'Take 5-Second Mood Check-in',
          ctaTab: 'dashboard' as ActiveTab,
        };
    }
  };

  const moodInfo = getMoodDetails(userMood);

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 py-6 animate-in fade-in duration-300">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-500 rounded-3xl p-6 sm:p-10 text-white shadow-xl shadow-sky-500/10">
        <div className="max-w-2xl space-y-3 z-10 relative">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 text-sky-100 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
            <span>AI-Guided Cognitive & Emotional Wellness LMS</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
            Elevate Your Logic. <br />Heal Your Emotional State.
          </h1>

          <p className="text-sm sm:text-base text-sky-100 leading-relaxed font-medium max-w-xl">
            MindLMS pairs age-graded visual aptitude puzzles and rare IQ games with continuous facial emotion recognition, real-time frequency synthesis, and guided breathwork.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              id="btn-dash-quizzes"
              onClick={() => onNavigate('quizzes')}
              className="px-5 py-2.5 rounded-xl bg-white text-sky-700 font-bold text-xs shadow-md hover:bg-sky-50 transition-all flex items-center gap-1.5"
            >
              <Brain className="w-4 h-4 text-sky-600" />
              <span>Start Visual Aptitude</span>
            </button>

            <button
              id="btn-dash-music"
              onClick={() => onNavigate('music_therapy')}
              className="px-5 py-2.5 rounded-xl bg-sky-700/70 hover:bg-sky-700 text-white font-bold text-xs border border-sky-400/40 transition-all flex items-center gap-1.5"
            >
              <Music className="w-4 h-4 text-cyan-200" />
              <span>Music Therapy Lounge</span>
            </button>

            <button
              id="btn-dash-games"
              onClick={() => onNavigate('games')}
              className="px-5 py-2.5 rounded-xl bg-sky-700/70 hover:bg-sky-700 text-white font-bold text-xs border border-sky-400/40 transition-all flex items-center gap-1.5"
            >
              <Trophy className="w-4 h-4 text-amber-300" />
              <span>Play 12 IQ Games</span>
            </button>
          </div>
        </div>
      </div>

      {/* Daily Diagnostic & Mood Prescription Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-sky-100 text-4xl flex items-center justify-center shrink-0 border border-sky-200 shadow-xs">
            {moodInfo.emoji}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-sky-100 text-sky-800">
                Current Diagnostic
              </span>
              <span className="text-xs text-slate-400">• Today</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mt-1">
              {moodInfo.title}
            </h3>
            <p className="text-xs text-slate-600 max-w-md mt-0.5">
              {moodInfo.advice}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 w-full md:w-auto justify-end">
          <button
            id="btn-dash-open-checkin"
            onClick={onOpenMoodCheckin}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
          >
            Update Mood
          </button>

          <button
            id="btn-dash-mood-action"
            onClick={() => {
              if (userMood === null) {
                onOpenMoodCheckin();
              } else {
                onNavigate(moodInfo.ctaTab);
              }
            }}
            className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md transition-colors flex items-center gap-1.5"
          >
            <span>{moodInfo.ctaText}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 3 Core Pillars Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Pillar 1: Visual Aptitude */}
        <div
          onClick={() => onNavigate('quizzes')}
          className="bg-white rounded-3xl p-6 border border-sky-100 hover:border-sky-300 shadow-sm hover:shadow-lg transition-all cursor-pointer group space-y-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-sky-100 flex items-center justify-center text-sky-600 group-hover:scale-110 transition-transform">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600">Pillar 1: Ages 6 to 18+</span>
            <h4 className="text-base font-bold text-slate-900 mt-1">Visual Aptitude MCQs</h4>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Raven matrices, 3D spatial cube nets, gear dynamics, and visual logic puzzles with hints and detailed explanations.
            </p>
          </div>
          <div className="flex items-center text-xs font-bold text-sky-600 group-hover:translate-x-1 transition-transform">
            <span>Explore Quizzes</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </div>
        </div>

        {/* Pillar 2: Musical Frequency Therapy */}
        <div
          onClick={() => onNavigate('music_therapy')}
          className="bg-white rounded-3xl p-6 border border-sky-100 hover:border-sky-300 shadow-sm hover:shadow-lg transition-all cursor-pointer group space-y-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-cyan-100 flex items-center justify-center text-cyan-600 group-hover:scale-110 transition-transform">
            <Music className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-600">Pillar 2: Acoustic Medicine</span>
            <h4 className="text-base font-bold text-slate-900 mt-1">13 Healing Frequencies</h4>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Real-time Web Audio synthesis of Solfeggio tones (528Hz, 432Hz, 396Hz) and Binaural brainwaves to heal sadness and anger.
            </p>
          </div>
          <div className="flex items-center text-xs font-bold text-cyan-600 group-hover:translate-x-1 transition-transform">
            <span>Enter Frequency Lounge</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </div>
        </div>

        {/* Pillar 3: Unique IQ Games */}
        <div
          onClick={() => onNavigate('games')}
          className="bg-white rounded-3xl p-6 border border-sky-100 hover:border-sky-300 shadow-sm hover:shadow-lg transition-all cursor-pointer group space-y-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600">Pillar 3: Non-Trivial Games</span>
            <h4 className="text-base font-bold text-slate-900 mt-1">12 Rare Cognitive Games</h4>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Zen Untangle planar graphs, Laser Deflector, Dual N-Back, Knight's Tour, and Nonograms designed to break anxiety.
            </p>
          </div>
          <div className="flex items-center text-xs font-bold text-amber-600 group-hover:translate-x-1 transition-transform">
            <span>Browse 12 Games</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </div>
        </div>
      </div>

      {/* Wellness System Status & PC EXE Info Strip */}
      <div className="bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 rounded-3xl p-6 border border-sky-800/50 shadow-md text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-sky-600/30 border border-sky-500/30 flex items-center justify-center text-cyan-300 shadow-inner shrink-0">
            <Monitor className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h5 className="text-sm font-bold text-sky-100">
                Run MindLMS on Your PC (Windows / Mac)
              </h5>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                100% Offline Capable
              </span>
            </div>
            <p className="text-[11px] text-sky-300/80 mt-0.5">
              Install in 1 click as a standalone desktop app, or run locally from the downloaded GitHub ZIP using <code>start-windows.bat</code>.
            </p>
          </div>
        </div>

        <button
          onClick={onOpenExeInfo}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-400 hover:to-cyan-400 text-slate-950 text-xs font-bold transition-all shadow-md shrink-0 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Monitor className="w-4 h-4 text-slate-950" />
          <span>Download &amp; Run on PC Guide</span>
        </button>
      </div>
    </div>
  );
};
