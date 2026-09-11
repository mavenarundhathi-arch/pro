import React, { useState } from 'react';
import { X, Play, HeartPulse, Sparkles, Brain, ArrowRight, CheckCircle2, ShieldAlert, Volume2 } from 'lucide-react';
import { EmotionType, MoodCheckin } from '../types';

interface MoodCheckinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMood: (checkin: MoodCheckin) => void;
  onStartBreathing: (technique: '4-7-8' | 'box' | 'coherence' | 'energizing') => void;
  onPlayFrequency: (freqId: string) => void;
  onOpenGame: (gameId: string) => void;
}

const MOOD_OPTIONS: MoodCheckin[] = [
  {
    emotion: 'very_sad',
    emoji: '😢',
    label: 'Sad / Depressed',
    description: 'Feeling heavy, downcast, emotionally drained, or deeply sorrowful.',
    recommendedFrequencyId: 'freq-396',
    recommendedBreathing: '4-7-8',
    recommendedGameId: 'untangle',
    tip: 'Low frequencies (396 Hz) soothe emotional grief, while 4-7-8 breathing signals the vagus nerve to release trapped tension. Zen Untangle will gently calm mental loops without cognitive strain.',
  },
  {
    emotion: 'sad',
    emoji: '🙁',
    label: 'Down / Anxious',
    description: 'Feeling uneasy, mild worry, nervous flutter, or restless stress.',
    recommendedFrequencyId: 'freq-432',
    recommendedBreathing: 'box',
    recommendedGameId: 'laser_deflector',
    tip: '432 Hz harmonizes the neural pulse with earth frequencies, while Box Breathing (4-4-4-4) lowers acute cortisol. The Laser Deflector game will absorb your attention into clean optical geometry.',
  },
  {
    emotion: 'neutral',
    emoji: '😐',
    label: 'Neutral / Fine',
    description: 'Steady baseline, ready to absorb knowledge, steady concentration.',
    recommendedFrequencyId: 'freq-alpha-10',
    recommendedBreathing: 'coherence',
    recommendedGameId: 'nonogram',
    tip: '10 Hz Alpha waves induce effortless deep work, while Heart Coherence breathing aligns your cardiovascular rhythm. Perfect for Nonogram deductive puzzles.',
  },
  {
    emotion: 'happy',
    emoji: '🙂',
    label: 'Calm & Happy',
    description: 'Positive mood, emotionally balanced, open-minded, and motivated.',
    recommendedFrequencyId: 'freq-528',
    recommendedBreathing: 'energizing',
    recommendedGameId: 'tower_hanoi',
    tip: '528 Hz amplifies positive emotional vitality and creativity. Challenge your working memory and recursive foresight with the Minimalist Tower of Hanoi.',
  },
  {
    emotion: 'very_happy',
    emoji: '😄',
    label: 'Energized & Joyful',
    description: 'High vitality, enthusiastic, peak enthusiasm, and sharp intellect.',
    recommendedFrequencyId: 'freq-gamma-40',
    recommendedBreathing: 'energizing',
    recommendedGameId: 'dual_nback',
    tip: 'Your brain is primed for maximum neuroplasticity! 40 Hz Gamma waves synchronize peak cognition, ideal for conquering the Dual N-Back cognitive trainer and master visual quizzes.',
  },
];

export const MoodCheckinModal: React.FC<MoodCheckinModalProps> = ({
  isOpen,
  onClose,
  onSelectMood,
  onStartBreathing,
  onPlayFrequency,
  onOpenGame,
}) => {
  const [selected, setSelected] = useState<MoodCheckin | null>(null);

  if (!isOpen) return null;

  const handleSelect = (option: MoodCheckin) => {
    setSelected(option);
    onSelectMood(option);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        id="modal-mood-checkin"
        className="w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-sky-100 overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-500 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-md">
              <Sparkles className="w-5 h-5 text-cyan-100" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Daily Wellness Diagnostic</h2>
              <p className="text-xs text-sky-100 font-medium">How is your mood today?</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/20 text-sky-100 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6">
          <p className="text-xs text-slate-600 font-medium text-center">
            Select your current emotional state. MindLMS dynamically customizes your audio therapy, breathing exercises, and cognitive aptitude games to balance your neurochemistry.
          </p>

          {/* 5 Emojis Selection Row */}
          <div className="grid grid-cols-5 gap-2 sm:gap-3">
            {MOOD_OPTIONS.map((opt) => {
              const isChosen = selected?.emotion === opt.emotion;
              return (
                <button
                  key={opt.emotion}
                  id={`btn-mood-select-${opt.emotion}`}
                  onClick={() => handleSelect(opt)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                    isChosen
                      ? 'bg-sky-50 border-sky-500 shadow-md ring-2 ring-sky-300 transform scale-105'
                      : 'bg-slate-50/70 border-slate-200 hover:bg-sky-50/50 hover:border-sky-300'
                  }`}
                >
                  <span className="text-3xl sm:text-4xl mb-1.5 transition-transform hover:scale-110">
                    {opt.emoji}
                  </span>
                  <span className={`text-[11px] font-bold text-center leading-tight ${isChosen ? 'text-sky-700' : 'text-slate-700'}`}>
                    {opt.label.split('/')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Prescription Breakdown based on chosen emotion */}
          {selected && (
            <div className="bg-sky-50/70 rounded-xl p-4 border border-sky-200/80 space-y-3 animate-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl">{selected.emoji}</span>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">{selected.label} Profile</h4>
                    <p className="text-xs text-slate-500">{selected.description}</p>
                  </div>
                </div>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-sky-200/80 text-sky-800">
                  Targeted Therapy
                </span>
              </div>

              <p className="text-xs text-slate-600 bg-white/80 p-2.5 rounded-lg border border-sky-100 italic">
                "{selected.tip}"
              </p>

              {/* Recommended Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                {/* Play Audio Frequency */}
                <button
                  id="btn-mood-play-freq"
                  onClick={() => {
                    onPlayFrequency(selected.recommendedFrequencyId);
                    onClose();
                  }}
                  className="flex items-center justify-center space-x-1.5 px-3 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Play Frequency</span>
                </button>

                {/* Start Breathing */}
                <button
                  id="btn-mood-start-breath"
                  onClick={() => {
                    onStartBreathing(selected.recommendedBreathing);
                    onClose();
                  }}
                  className="flex items-center justify-center space-x-1.5 px-3 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <HeartPulse className="w-3.5 h-3.5" />
                  <span>{selected.recommendedBreathing.toUpperCase()} Breathing</span>
                </button>

                {/* Launch Game */}
                <button
                  id="btn-mood-launch-game"
                  onClick={() => {
                    onOpenGame(selected.recommendedGameId);
                    onClose();
                  }}
                  className="flex items-center justify-center space-x-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <Brain className="w-3.5 h-3.5" />
                  <span>Play IQ Game</span>
                </button>
              </div>
            </div>
          )}

          {/* Footer Action */}
          <div className="flex items-center justify-end space-x-3 pt-2 border-t border-slate-100">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
            >
              Explore Dashboard
            </button>
            {selected && (
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5"
              >
                <span>Confirm & Apply</span>
                <CheckCircle2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
