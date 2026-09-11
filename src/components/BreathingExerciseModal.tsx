import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Pause, RotateCcw, HeartPulse, Sparkles, CheckCircle2 } from 'lucide-react';

interface BreathingExerciseModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTechnique?: '4-7-8' | 'box' | 'coherence' | 'energizing';
}

interface TechniqueConfig {
  id: '4-7-8' | 'box' | 'coherence' | 'energizing';
  name: string;
  targetEmotion: string;
  phases: { name: 'Inhale' | 'Hold' | 'Exhale'; seconds: number; instruction: string }[];
  description: string;
}

const TECHNIQUES: Record<string, TechniqueConfig> = {
  '4-7-8': {
    id: '4-7-8',
    name: '4-7-8 Deep Relaxation',
    targetEmotion: 'Sadness, Severe Anxiety & Insomnia',
    phases: [
      { name: 'Inhale', seconds: 4, instruction: 'Inhale deeply through your nose, filling your belly' },
      { name: 'Hold', seconds: 7, instruction: 'Hold your breath gently, letting serenity settle' },
      { name: 'Exhale', seconds: 8, instruction: 'Slowly whoosh all air out through your lips' },
    ],
    description: 'Dr. Andrew Weil’s clinical relaxation breath acts as a natural tranquilizer for the nervous system.',
  },
  'box': {
    id: 'box',
    name: 'Box Breathing (4-4-4-4)',
    targetEmotion: 'High Stress, Panic & Anger',
    phases: [
      { name: 'Inhale', seconds: 4, instruction: 'Inhale steady and deep' },
      { name: 'Hold', seconds: 4, instruction: 'Hold steady with lungs full' },
      { name: 'Exhale', seconds: 4, instruction: 'Exhale smoothly and evenly' },
      { name: 'Hold', seconds: 4, instruction: 'Rest gently with lungs empty' },
    ],
    description: 'Used by Navy SEALs to instantly clear adrenaline spikes and restore laser-like emotional control.',
  },
  'coherence': {
    id: 'coherence',
    name: 'Heart Rate Coherence (5.5s)',
    targetEmotion: 'Emotional Turbulence & Overthinking',
    phases: [
      { name: 'Inhale', seconds: 5.5, instruction: 'Inhale with a slow, smooth rhythmic flow' },
      { name: 'Exhale', seconds: 5.5, instruction: 'Exhale seamlessly back to center' },
    ],
    description: 'Optimizes heart rate variability (HRV), synchronizing brain and cardiovascular frequencies.',
  },
  'energizing': {
    id: 'energizing',
    name: 'Energizing Morning Breath',
    targetEmotion: 'Lethargy, Brain Fog & Depression',
    phases: [
      { name: 'Inhale', seconds: 4, instruction: 'Brisk, deep inhale drawing oxygen in' },
      { name: 'Hold', seconds: 2, instruction: 'Hold and feel the vitality spread' },
      { name: 'Exhale', seconds: 4, instruction: 'Exhale with renewed energy' },
    ],
    description: 'Oxygenates blood flow to frontal lobes, boosting mental alertness and mood.',
  },
};

export const BreathingExerciseModal: React.FC<BreathingExerciseModalProps> = ({
  isOpen,
  onClose,
  initialTechnique = '4-7-8',
}) => {
  const [activeTechniqueKey, setActiveTechniqueKey] = useState<'4-7-8' | 'box' | 'coherence' | 'energizing'>(initialTechnique);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [phaseIndex, setPhaseIndex] = useState<number>(0);
  const [elapsedInPhase, setElapsedInPhase] = useState<number>(0);
  const [completedCycles, setCompletedCycles] = useState<number>(0);

  const technique = TECHNIQUES[activeTechniqueKey] || TECHNIQUES['4-7-8'];
  const currentPhase = technique.phases[phaseIndex];

  useEffect(() => {
    setActiveTechniqueKey(initialTechnique);
    setPhaseIndex(0);
    setElapsedInPhase(0);
    setCompletedCycles(0);
    setIsRunning(true);
  }, [initialTechnique, isOpen]);

  useEffect(() => {
    if (!isRunning || !isOpen) return;

    const interval = setInterval(() => {
      setElapsedInPhase((prev) => {
        const next = prev + 0.1;
        if (next >= currentPhase.seconds) {
          // Play subtle phase change tone
          playGentleChime(currentPhase.name);

          // Move to next phase
          const nextIndex = (phaseIndex + 1) % technique.phases.length;
          if (nextIndex === 0) {
            setCompletedCycles((c) => c + 1);
          }
          setPhaseIndex(nextIndex);
          return 0;
        }
        return next;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isRunning, isOpen, phaseIndex, currentPhase.seconds, technique.phases.length]);

  const playGentleChime = (phaseName: string) => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(phaseName === 'Inhale' ? 528 : phaseName === 'Exhale' ? 396 : 432, ctx.currentTime);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.8);
    } catch {
      // Audio optional
    }
  };

  if (!isOpen) return null;

  // Calculate visual scale of breathing orb
  const phaseProgress = elapsedInPhase / currentPhase.seconds;
  let orbScale = 1;
  if (currentPhase.name === 'Inhale') {
    orbScale = 1 + phaseProgress * 0.55;
  } else if (currentPhase.name === 'Hold') {
    orbScale = 1.55;
  } else if (currentPhase.name === 'Exhale') {
    orbScale = 1.55 - phaseProgress * 0.55;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        id="modal-breathing-exercise"
        className="w-full max-w-lg bg-gradient-to-b from-sky-950 via-slate-900 to-sky-950 text-white rounded-3xl shadow-2xl border border-sky-600/40 overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-sky-800/60 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <HeartPulse className="w-5 h-5 text-cyan-400 animate-pulse" />
            <span className="font-bold text-base text-sky-100">Guided Neuro-Respiratory Therapy</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Technique Selector Pills */}
        <div className="p-5 space-y-6">
          <div className="flex flex-wrap gap-1.5 justify-center">
            {Object.values(TECHNIQUES).map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setActiveTechniqueKey(t.id);
                  setPhaseIndex(0);
                  setElapsedInPhase(0);
                }}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                  activeTechniqueKey === t.id
                    ? 'bg-cyan-500 text-slate-950 shadow-md font-bold'
                    : 'bg-slate-800/80 text-sky-200 hover:bg-slate-700'
                }`}
              >
                {t.name.split(' ')[0]} ({t.id})
              </button>
            ))}
          </div>

          {/* Central Breathing Orb Animation */}
          <div className="relative flex flex-col items-center justify-center py-8">
            {/* Outer Glowing Ripple */}
            <div 
              className="w-48 h-48 rounded-full bg-cyan-500/10 absolute border border-cyan-400/20 transition-transform duration-300 ease-out"
              style={{ transform: `scale(${orbScale * 1.2})` }}
            />

            {/* Middle Orb */}
            <div 
              className="w-40 h-40 rounded-full bg-gradient-to-tr from-sky-600 via-cyan-500 to-teal-400 shadow-2xl shadow-cyan-500/40 flex flex-col items-center justify-center text-center p-4 transition-transform duration-200 ease-out z-10"
              style={{ transform: `scale(${orbScale})` }}
            >
              <span className="text-2xl font-black tracking-wide text-white drop-shadow-md">
                {currentPhase.name}
              </span>
              <span className="text-sm font-mono font-bold text-cyan-100">
                {Math.ceil(currentPhase.seconds - elapsedInPhase)}s
              </span>
            </div>
          </div>

          {/* Phase Instruction & Tip */}
          <div className="text-center space-y-2">
            <h4 className="text-sm font-bold text-cyan-200 tracking-wide">
              {currentPhase.instruction}
            </h4>
            <p className="text-xs text-sky-300/80 max-w-sm mx-auto">
              {technique.description}
            </p>
          </div>

          {/* Cycle Stats & Controls */}
          <div className="bg-slate-900/80 rounded-2xl p-4 border border-sky-800/50 flex items-center justify-between">
            <div className="text-xs">
              <span className="text-slate-400">Cycles Completed:</span>{' '}
              <span className="font-mono font-bold text-cyan-300 text-sm">{completedCycles}</span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className="px-4 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md transition-colors"
              >
                {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isRunning ? 'Pause' : 'Resume'}</span>
              </button>

              <button
                onClick={() => {
                  setPhaseIndex(0);
                  setElapsedInPhase(0);
                  setCompletedCycles(0);
                }}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                title="Reset session"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
