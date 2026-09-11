import React, { useState } from 'react';
import { RotateCcw, CheckCircle2, Compass } from 'lucide-react';
import confetti from 'canvas-confetti';

export const KnightsTourGame: React.FC<{ onWin: (xp: number) => void }> = ({ onWin }) => {
  const [visited, setVisited] = useState<number[]>([]);
  const [currentPos, setCurrentPos] = useState<number>(0); // 0 to 24 (5x5 grid)
  const [hasWon, setHasWon] = useState<boolean>(false);

  const initGame = () => {
    setVisited([0]);
    setCurrentPos(0);
    setHasWon(false);
  };

  React.useEffect(() => {
    initGame();
  }, []);

  // Check if target is a legal knight move from currentPos (L-shape: 2+1 or 1+2)
  const isLegalKnightMove = (from: number, to: number): boolean => {
    const fromR = Math.floor(from / 5);
    const fromC = from % 5;
    const toR = Math.floor(to / 5);
    const toC = to % 5;

    const dR = Math.abs(fromR - toR);
    const dC = Math.abs(fromC - toC);

    return (dR === 2 && dC === 1) || (dR === 1 && dC === 2);
  };

  const handleTileClick = (index: number) => {
    if (hasWon) return;
    if (visited.includes(index)) return;

    if (isLegalKnightMove(currentPos, index)) {
      const nextVisited = [...visited, index];
      setVisited(nextVisited);
      setCurrentPos(index);

      // Target mini tour: visit at least 15 tiles
      if (nextVisited.length >= 15) {
        setHasWon(true);
        onWin(200);
        try {
          confetti({ particleCount: 60, spread: 70 });
        } catch {}
      }
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-sky-100 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600">Spatial Vector Projection</span>
          <h3 className="text-lg font-bold text-slate-900">Knight's Path Tour</h3>
          <p className="text-xs text-slate-500">Move the Knight in classic L-shapes (2+1). Touch at least 15 unique tiles without repeating.</p>
        </div>

        <div className="flex items-center space-x-3">
          <span className="text-xs font-bold text-sky-700 bg-sky-100 px-3 py-1 rounded-xl">
            Visited: {visited.length} / 15
          </span>
          <button
            onClick={initGame}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 5x5 Chessboard */}
      <div className="bg-sky-950 p-4 rounded-3xl border border-sky-800 max-w-xs mx-auto shadow-lg">
        <div className="grid grid-cols-5 gap-1.5">
          {Array.from({ length: 25 }).map((_, i) => {
            const isCurrent = currentPos === i;
            const isAlreadyVisited = visited.includes(i);
            const isPossibleNext = !isAlreadyVisited && isLegalKnightMove(currentPos, i);

            return (
              <button
                key={i}
                id={`knight-tile-${i}`}
                disabled={!isPossibleNext}
                onClick={() => handleTileClick(i)}
                className={`aspect-square rounded-xl flex items-center justify-center font-bold text-sm transition-all ${
                  isCurrent
                    ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-200 shadow-md scale-105'
                    : isAlreadyVisited
                    ? 'bg-sky-800/60 text-sky-300'
                    : isPossibleNext
                    ? 'bg-emerald-900/80 hover:bg-emerald-800 border-2 border-dashed border-emerald-400 text-emerald-200 cursor-pointer animate-pulse'
                    : (Math.floor(i / 5) + (i % 5)) % 2 === 0
                    ? 'bg-slate-900 text-slate-700'
                    : 'bg-slate-800/70 text-slate-600'
                }`}
              >
                {isCurrent ? '♞' : isAlreadyVisited ? '✓' : isPossibleNext ? '•' : ''}
              </button>
            );
          })}
        </div>
      </div>

      {hasWon && (
        <div className="bg-emerald-50 text-emerald-800 p-3 rounded-xl border border-emerald-200 text-center text-xs font-bold">
          🏆 Victory! You conquered the Knight's Tour sequence with spatial foresight!
        </div>
      )}

      <div className="bg-sky-50 rounded-xl p-3 border border-sky-200/80 text-[11px] text-sky-900 flex items-center justify-between">
        <span>Green pulsing dots = Valid next L-moves</span>
        <span className="text-slate-500 italic">Goal: Reach 15 steps</span>
      </div>
    </div>
  );
};
