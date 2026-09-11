import React, { useState } from 'react';
import { RotateCcw, CheckCircle2, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

export const TowerHanoiGame: React.FC<{ onWin: (xp: number) => void }> = ({ onWin }) => {
  const [pegs, setPegs] = useState<number[][]>([[3, 2, 1], [], []]);
  const [selectedPeg, setSelectedPeg] = useState<number | null>(null);
  const [moves, setMoves] = useState<number>(0);
  const [hasWon, setHasWon] = useState<boolean>(false);

  const resetGame = () => {
    setPegs([[3, 2, 1], [], []]);
    setSelectedPeg(null);
    setMoves(0);
    setHasWon(false);
  };

  const handlePegClick = (pegIndex: number) => {
    if (hasWon) return;

    if (selectedPeg === null) {
      if (pegs[pegIndex].length > 0) {
        setSelectedPeg(pegIndex);
      }
    } else {
      if (selectedPeg === pegIndex) {
        setSelectedPeg(null);
        return;
      }

      const sourceDisk = pegs[selectedPeg][pegs[selectedPeg].length - 1];
      const targetDisk = pegs[pegIndex][pegs[pegIndex].length - 1];

      // Law of Hanoi: Can only place smaller on larger
      if (!targetDisk || sourceDisk < targetDisk) {
        const nextPegs = pegs.map((p) => [...p]);
        nextPegs[selectedPeg].pop();
        nextPegs[pegIndex].push(sourceDisk);
        setPegs(nextPegs);
        setMoves((m) => m + 1);
        setSelectedPeg(null);

        // Win condition: Peg 2 has all 3 disks
        if (pegIndex === 2 && nextPegs[2].length === 3) {
          setHasWon(true);
          onWin(160);
          try {
            confetti({ particleCount: 60, spread: 70 });
          } catch {}
        }
      } else {
        // Invalid move: cannot place larger disk on smaller
        setSelectedPeg(null);
      }
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-sky-100 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600">Recursive Sub-Goal Logic</span>
          <h3 className="text-lg font-bold text-slate-900">Minimalist Tower of Hanoi</h3>
          <p className="text-xs text-slate-500">Move all 3 disks to the far right peg. Never place a larger disk atop a smaller one.</p>
        </div>

        <div className="flex items-center space-x-3">
          <span className="text-xs font-bold text-sky-700 bg-sky-100 px-3 py-1 rounded-xl">
            Moves: {moves} (Optimal: 7)
          </span>
          <button
            onClick={resetGame}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Visual Pegs */}
      <div className="grid grid-cols-3 gap-4 bg-sky-50/50 p-6 rounded-3xl border border-sky-200 max-w-md mx-auto aspect-[16/9] items-end">
        {pegs.map((peg, pIdx) => {
          const isSelected = selectedPeg === pIdx;
          return (
            <div
              key={pIdx}
              id={`peg-${pIdx}`}
              onClick={() => handlePegClick(pIdx)}
              className={`flex flex-col items-center justify-end h-40 cursor-pointer relative p-2 rounded-2xl transition-all ${
                isSelected ? 'bg-sky-200/60 ring-2 ring-sky-500' : 'hover:bg-sky-100/50'
              }`}
            >
              {/* Vertical Peg Rod */}
              <div className="w-2.5 h-32 bg-sky-300 rounded-full absolute bottom-4 z-0" />

              {/* Stacked Disks */}
              <div className="flex flex-col-reverse items-center gap-1 z-10 w-full mb-1">
                {peg.map((size) => {
                  const widthClass = size === 1 ? 'w-14 bg-cyan-400' : size === 2 ? 'w-22 bg-sky-500' : 'w-28 bg-sky-700';
                  return (
                    <div
                      key={size}
                      className={`h-6 rounded-xl shadow-sm text-white text-[11px] font-black flex items-center justify-center ${widthClass}`}
                    >
                      {size}
                    </div>
                  );
                })}
              </div>

              {/* Peg Base */}
              <div className="w-full h-3 bg-sky-800 rounded-lg z-10" />
            </div>
          );
        })}
      </div>

      {hasWon && (
        <div className="bg-emerald-50 text-emerald-800 p-3 rounded-xl border border-emerald-200 text-center text-xs font-bold">
          🎉 Brilliant! You solved the Tower of Hanoi in {moves} moves!
        </div>
      )}

      <div className="bg-sky-50 rounded-xl p-3 border border-sky-200/80 text-[11px] text-sky-900 flex items-center justify-between">
        <span>Target: Move stack from <strong>Peg 1 → Peg 3</strong></span>
        <span className="text-slate-500 italic">Click peg to select top disk, click another peg to drop</span>
      </div>
    </div>
  );
};
