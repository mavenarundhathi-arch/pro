import React, { useState } from 'react';
import { RotateCcw, CheckCircle2, XCircle, Sparkles, CheckSquare } from 'lucide-react';
import confetti from 'canvas-confetti';

interface SyllogismItem {
  p1: string;
  p2: string;
  conclusion: string;
  isValid: boolean;
  explanation: string;
}

const SYLLOGISMS: SyllogismItem[] = [
  {
    p1: 'All philosophers are deep thinkers.',
    p2: 'Socrates is a philosopher.',
    conclusion: 'Therefore, Socrates is a deep thinker.',
    isValid: true,
    explanation: 'Modus Ponens: A subset of philosophers inherits the universal property of deep thinkers.',
  },
  {
    p1: 'All roses are flowers.',
    p2: 'Some flowers fade quickly.',
    conclusion: 'Therefore, some roses fade quickly.',
    isValid: false,
    explanation: 'Fallacy of the undistributed middle: The roses might belong to the flowers that do NOT fade quickly.',
  },
  {
    p1: 'No reptiles have fur.',
    p2: 'All crocodiles are reptiles.',
    conclusion: 'Therefore, no crocodiles have fur.',
    isValid: true,
    explanation: 'Universal negative syllogism (Celarent): Crocodiles belong entirely inside the set with zero fur.',
  },
  {
    p1: 'All squares are rectangles.',
    p2: 'Shape X is not a square.',
    conclusion: 'Therefore, Shape X is not a rectangle.',
    isValid: false,
    explanation: 'Denying the antecedent: Shape X could still be an oblong rectangle without being a square.',
  },
];

export const SyllogismGame: React.FC<{ onWin: (xp: number) => void }> = ({ onWin }) => {
  const [index, setIndex] = useState<number>(0);
  const [answered, setAnswered] = useState<boolean>(false);
  const [selectedValid, setSelectedValid] = useState<boolean | null>(null);
  const [score, setScore] = useState<number>(0);

  const current = SYLLOGISMS[index];

  const handleChoose = (choice: boolean) => {
    if (answered) return;
    setSelectedValid(choice);
    setAnswered(true);

    if (choice === current.isValid) {
      setScore((s) => s + 50);
      onWin(50);
      try {
        confetti({ particleCount: 40, spread: 50 });
      } catch {}
    }
  };

  const handleNext = () => {
    setAnswered(false);
    setSelectedValid(null);
    if (index < SYLLOGISMS.length - 1) {
      setIndex((i) => i + 1);
    } else {
      setIndex(0);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-sky-100 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600">Aristotelian Formal Logic</span>
          <h3 className="text-lg font-bold text-slate-900">Syllogism Truth Machine</h3>
          <p className="text-xs text-slate-500">Determine whether the deductive conclusion is Logically Valid or a Fallacy.</p>
        </div>

        <span className="text-xs font-bold text-sky-700 bg-sky-100 px-3 py-1 rounded-xl">
          Score: {score} pts
        </span>
      </div>

      {/* Proposition Statement Box */}
      <div className="bg-sky-50 rounded-2xl p-5 border border-sky-200 space-y-3 max-w-lg mx-auto">
        <div className="space-y-1 text-sm font-medium text-slate-800">
          <p><span className="font-bold text-sky-700">Premise 1:</span> {current.p1}</p>
          <p><span className="font-bold text-sky-700">Premise 2:</span> {current.p2}</p>
        </div>

        <div className="pt-2 border-t border-sky-200 text-sm font-bold text-slate-900">
          {current.conclusion}
        </div>
      </div>

      {/* Decision Buttons */}
      <div className="flex justify-center gap-4 pt-2">
        <button
          disabled={answered}
          onClick={() => handleChoose(true)}
          className={`px-6 py-2.5 rounded-xl font-bold text-xs transition-all ${
            answered && current.isValid
              ? 'bg-emerald-500 text-white ring-2 ring-emerald-300'
              : answered && selectedValid === true && !current.isValid
              ? 'bg-rose-500 text-white'
              : 'bg-sky-600 hover:bg-sky-700 text-white shadow-md'
          }`}
        >
          Valid Deduction
        </button>

        <button
          disabled={answered}
          onClick={() => handleChoose(false)}
          className={`px-6 py-2.5 rounded-xl font-bold text-xs transition-all ${
            answered && !current.isValid
              ? 'bg-emerald-500 text-white ring-2 ring-emerald-300'
              : answered && selectedValid === false && current.isValid
              ? 'bg-rose-500 text-white'
              : 'bg-slate-700 hover:bg-slate-800 text-white shadow-md'
          }`}
        >
          Logical Fallacy
        </button>
      </div>

      {answered && (
        <div className="bg-sky-50 rounded-xl p-4 border border-sky-200 space-y-2 text-xs text-slate-700 animate-in fade-in">
          <p className="font-bold text-sky-900">
            {selectedValid === current.isValid ? '✅ Correct evaluation!' : '❌ Evaluation discrepancy:'}
          </p>
          <p>{current.explanation}</p>
          <button
            onClick={handleNext}
            className="mt-2 px-4 py-1.5 rounded-lg bg-sky-600 text-white font-bold text-xs"
          >
            Next Syllogism
          </button>
        </div>
      )}
    </div>
  );
};
