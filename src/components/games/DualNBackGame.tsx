import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Brain, CheckCircle2, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

const LETTERS = ['A', 'C', 'H', 'L', 'O', 'Q', 'T'];

interface StepData {
  pos: number; // 0 to 8
  letter: string;
}

export const DualNBackGame: React.FC<{ onWin: (xp: number) => void }> = ({ onWin }) => {
  const [nBackLevel, setNBackLevel] = useState<number>(1);
  const [history, setHistory] = useState<StepData[]>([]);
  const [currentStep, setCurrentStep] = useState<StepData | null>(null);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const totalSteps = 15;

  const handleStart = () => {
    setHistory([]);
    setCurrentStep(null);
    setStepIndex(0);
    setScore(0);
    setFeedback(null);
    setIsRunning(true);
  };

  useEffect(() => {
    if (!isRunning) return;

    if (stepIndex >= totalSteps) {
      setIsRunning(false);
      onWin(200);
      try {
        confetti({ particleCount: 50, spread: 60 });
      } catch {}
      return;
    }

    // Generate step with 35% probability of match
    const prevN = history[history.length - nBackLevel];
    let pos = Math.floor(Math.random() * 9);
    let letter = LETTERS[Math.floor(Math.random() * LETTERS.length)];

    if (prevN && Math.random() < 0.35) {
      if (Math.random() < 0.5) pos = prevN.pos;
      else letter = prevN.letter;
    }

    const stepData = { pos, letter };
    setCurrentStep(stepData);

    timerRef.current = window.setTimeout(() => {
      setHistory((prev) => [...prev, stepData]);
      setStepIndex((s) => s + 1);
      setCurrentStep(null);
    }, 2200);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isRunning, stepIndex]);

  const handleClaimPositionMatch = () => {
    if (!currentStep || history.length < nBackLevel) return;
    const target = history[history.length - nBackLevel];
    if (target.pos === currentStep.pos) {
      setScore((s) => s + 20);
      setFeedback('🎯 Position Match Correct! (+20)');
    } else {
      setFeedback('❌ Position Mismatch (-5)');
    }
  };

  const handleClaimLetterMatch = () => {
    if (!currentStep || history.length < nBackLevel) return;
    const target = history[history.length - nBackLevel];
    if (target.letter === currentStep.letter) {
      setScore((s) => s + 20);
      setFeedback('🎯 Audio/Letter Match Correct! (+20)');
    } else {
      setFeedback('❌ Letter Mismatch (-5)');
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-sky-100 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600">Cognitive Neuroplasticity</span>
          <h3 className="text-lg font-bold text-slate-900">Dual N-Back Working Memory</h3>
          <p className="text-xs text-slate-500">
            Remember the position & letter from <strong>{nBackLevel} step{nBackLevel > 1 ? 's' : ''} ago</strong>.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setNBackLevel(nBackLevel === 1 ? 2 : 1)}
            disabled={isRunning}
            className="px-2.5 py-1 rounded-xl bg-sky-100 text-sky-800 text-xs font-bold border border-sky-200"
          >
            Level: N={nBackLevel}
          </button>
          <button
            onClick={handleStart}
            disabled={isRunning}
            className="px-3 py-1 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors"
          >
            {isRunning ? 'Running...' : 'Start Test'}
          </button>
        </div>
      </div>

      {/* 3x3 Grid Display */}
      <div className="bg-slate-900 p-6 rounded-3xl border border-sky-900/60 max-w-xs mx-auto aspect-square flex flex-col justify-center items-center shadow-xl">
        <div className="grid grid-cols-3 gap-3 w-full h-full">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
            const isLit = currentStep?.pos === i;
            return (
              <div
                key={i}
                className={`rounded-2xl border flex items-center justify-center font-black text-2xl transition-all ${
                  isLit
                    ? 'bg-cyan-400 border-white text-slate-950 shadow-lg shadow-cyan-400/50 scale-105'
                    : 'bg-slate-800/60 border-slate-700 text-slate-600'
                }`}
              >
                {isLit ? currentStep?.letter : ''}
              </div>
            );
          })}
        </div>
      </div>

      {feedback && (
        <p className="text-center text-xs font-bold text-sky-700 animate-in fade-in">
          {feedback}
        </p>
      )}

      {/* Dual Response Buttons */}
      <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto pt-2">
        <button
          id="btn-match-position"
          disabled={!isRunning || !currentStep}
          onClick={handleClaimPositionMatch}
          className="p-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95 disabled:opacity-50"
        >
          Match Position
        </button>

        <button
          id="btn-match-letter"
          disabled={!isRunning || !currentStep}
          onClick={handleClaimLetterMatch}
          className="p-3 rounded-2xl bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95 disabled:opacity-50"
        >
          Match Letter
        </button>
      </div>

      <div className="bg-sky-50 rounded-xl p-3 border border-sky-200/80 text-[11px] text-sky-900 flex items-center justify-between">
        <span>Trial: <strong className="text-sky-700">{stepIndex} / {totalSteps}</strong></span>
        <span>Score: <strong className="text-sky-700">{score} pts</strong></span>
      </div>
    </div>
  );
};
