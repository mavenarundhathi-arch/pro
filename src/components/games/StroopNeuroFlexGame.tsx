import React, { useState, useEffect } from 'react';
import { Eye, RotateCcw, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

const COLORS = [
  { name: 'BLUE', hex: '#0284c7' },
  { name: 'RED', hex: '#ef4444' },
  { name: 'GREEN', hex: '#10b981' },
  { name: 'AMBER', hex: '#f59e0b' },
];

export const StroopNeuroFlexGame: React.FC<{ onWin: (xp: number) => void }> = ({ onWin }) => {
  const [wordText, setWordText] = useState<string>('BLUE');
  const [inkColor, setInkColor] = useState<{ name: string; hex: string }>(COLORS[1]);
  const [score, setScore] = useState<number>(0);
  const [round, setRound] = useState<number>(1);
  const [hasWon, setHasWon] = useState<boolean>(false);

  const nextTrial = () => {
    const randomWord = COLORS[Math.floor(Math.random() * COLORS.length)].name;
    const randomInk = COLORS[Math.floor(Math.random() * COLORS.length)];
    setWordText(randomWord);
    setInkColor(randomInk);
  };

  useEffect(() => {
    nextTrial();
  }, []);

  const handlePickColor = (chosenColorName: string) => {
    if (hasWon) return;

    if (chosenColorName === inkColor.name) {
      setScore((s) => s + 20);
      if (round >= 10) {
        setHasWon(true);
        onWin(180);
        try {
          confetti({ particleCount: 50, spread: 60 });
        } catch {}
      } else {
        setRound((r) => r + 1);
        nextTrial();
      }
    } else {
      setScore((s) => Math.max(0, s - 10));
      nextTrial();
    }
  };

  const handleReset = () => {
    setScore(0);
    setRound(1);
    setHasWon(false);
    nextTrial();
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-sky-100 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600">Cognitive Interference Suppression</span>
          <h3 className="text-lg font-bold text-slate-900">Stroop Neuro-Flex</h3>
          <p className="text-xs text-slate-500">Pick the <strong>FONT INK COLOR</strong>, ignoring what the text literally spells.</p>
        </div>

        <div className="flex items-center space-x-3">
          <span className="text-xs font-bold text-sky-700 bg-sky-100 px-3 py-1 rounded-xl">
            Round: {round}/10 • Score: {score}
          </span>
          <button
            onClick={handleReset}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Central Stimulus Display */}
      <div className="bg-slate-900 p-8 rounded-3xl border border-sky-900/60 max-w-sm mx-auto flex items-center justify-center shadow-lg">
        <span
          className="text-4xl sm:text-5xl font-black tracking-widest transition-all select-none"
          style={{ color: inkColor.hex }}
        >
          {wordText}
        </span>
      </div>

      {/* Answer Choices */}
      <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
        {COLORS.map((c) => (
          <button
            key={c.name}
            onClick={() => handlePickColor(c.name)}
            className="p-3 rounded-2xl bg-sky-50 hover:bg-sky-100 border border-sky-200 font-bold text-xs text-slate-800 transition-all active:scale-95 shadow-xs"
          >
            {c.name}
          </button>
        ))}
      </div>

      {hasWon && (
        <div className="bg-emerald-50 text-emerald-800 p-3 rounded-xl border border-emerald-200 text-center text-xs font-bold">
          ⚡ Phenomenal! High anterior cingulate inhibitory velocity achieved!
        </div>
      )}

      <div className="bg-sky-50 rounded-xl p-3 border border-sky-200/80 text-[11px] text-sky-900 flex items-center justify-between">
        <span>Rule: Ignore the written word. Click the button of the actual visible color!</span>
      </div>
    </div>
  );
};
