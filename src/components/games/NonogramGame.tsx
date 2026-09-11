import React, { useState } from 'react';
import { RotateCcw, CheckCircle2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

// Target shape: A 5x5 heart
// Row 0: 0 1 0 1 0 -> clues: [1, 1]
// Row 1: 1 1 1 1 1 -> clues: [5]
// Row 2: 1 1 1 1 1 -> clues: [5]
// Row 3: 0 1 1 1 0 -> clues: [3]
// Row 4: 0 0 1 0 0 -> clues: [1]
const SOLUTION = [
  [false, true, false, true, false],
  [true, true, true, true, true],
  [true, true, true, true, true],
  [false, true, true, true, false],
  [false, false, true, false, false],
];

const ROW_CLUES = ['1 1', '5', '5', '3', '1'];
const COL_CLUES = ['2', '4', '4', '4', '2'];

export const NonogramGame: React.FC<{ onWin: (xp: number) => void }> = ({ onWin }) => {
  const [grid, setGrid] = useState<boolean[][]>(
    Array(5).fill(null).map(() => Array(5).fill(false))
  );
  const [hasWon, setHasWon] = useState<boolean>(false);

  const resetGame = () => {
    setGrid(Array(5).fill(null).map(() => Array(5).fill(false)));
    setHasWon(false);
  };

  const handleToggleCell = (r: number, c: number) => {
    if (hasWon) return;

    const next = grid.map((row, rIdx) =>
      row.map((val, cIdx) => (rIdx === r && cIdx === c ? !val : val))
    );
    setGrid(next);

    // Check if solution matches
    let matches = true;
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 5; j++) {
        if (next[i][j] !== SOLUTION[i][j]) {
          matches = false;
          break;
        }
      }
    }

    if (matches) {
      setHasWon(true);
      onWin(170);
      try {
        confetti({ particleCount: 60, spread: 70 });
      } catch {}
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-sky-100 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600">Constraint Satisfaction Logic</span>
          <h3 className="text-lg font-bold text-slate-900">Nonogram Binary Logic (Picross)</h3>
          <p className="text-xs text-slate-500">Fill cells based on the row and column number counts to reveal the secret icon.</p>
        </div>

        <button
          onClick={resetGame}
          className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
          title="Reset"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* 5x5 Nonogram Board with Clues */}
      <div className="bg-sky-50/50 p-6 rounded-3xl border border-sky-200 max-w-xs mx-auto">
        <div className="flex justify-end mb-2">
          {/* Column Clues */}
          <div className="grid grid-cols-5 gap-1.5 w-52 text-center text-xs font-mono font-bold text-sky-800">
            {COL_CLUES.map((clue, idx) => (
              <div key={idx} className="h-6 flex items-end justify-center">
                {clue}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Row Clues */}
          <div className="flex flex-col gap-1.5 text-right text-xs font-mono font-bold text-sky-800 w-10">
            {ROW_CLUES.map((clue, idx) => (
              <div key={idx} className="h-9 flex items-center justify-end pr-1">
                {clue}
              </div>
            ))}
          </div>

          {/* Grid Cells */}
          <div className="grid grid-cols-5 gap-1.5 w-52">
            {grid.map((row, r) =>
              row.map((filled, c) => (
                <button
                  key={`${r}-${c}`}
                  id={`nonogram-cell-${r}-${c}`}
                  onClick={() => handleToggleCell(r, c)}
                  className={`h-9 rounded-lg border transition-all ${
                    filled
                      ? 'bg-sky-600 border-sky-700 shadow-sm'
                      : 'bg-white border-sky-200 hover:bg-sky-100/60'
                  }`}
                />
              ))
            )}
          </div>
        </div>
      </div>

      {hasWon && (
        <div className="bg-emerald-50 text-emerald-800 p-3 rounded-xl border border-emerald-200 text-center text-xs font-bold">
          💖 Solved! You revealed the Heart symbol! Nonogram deduction relieves acute anxiety.
        </div>
      )}

      <div className="bg-sky-50 rounded-xl p-3 border border-sky-200/80 text-[11px] text-sky-900 flex items-center justify-between">
        <span>Click cells to toggle between Filled (Blue) and Empty.</span>
        <span className="text-slate-500 italic">Numbers represent consecutive blocks</span>
      </div>
    </div>
  );
};
