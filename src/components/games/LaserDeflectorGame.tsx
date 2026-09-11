import React, { useState, useEffect } from 'react';
import { RotateCcw, CheckCircle2, Zap, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

type MirrorOrientation = '/' | '\\' | 'empty' | 'block' | 'emitter' | 'target';

interface Cell {
  r: number;
  c: number;
  type: MirrorOrientation;
}

export const LaserDeflectorGame: React.FC<{ onWin: (xp: number) => void }> = ({ onWin }) => {
  const [grid, setGrid] = useState<MirrorOrientation[][]>([]);
  const [laserPath, setLaserPath] = useState<{ r: number; c: number }[]>([]);
  const [isTargetLit, setIsTargetLit] = useState<boolean>(false);
  const [rotations, setRotations] = useState<number>(0);

  // Initialize 5x5 puzzle layout
  const initLevel = () => {
    const initial: MirrorOrientation[][] = [
      ['empty', 'empty', 'empty', 'empty', 'empty'],
      ['emitter', 'empty', '/', 'empty', 'empty'],
      ['empty', 'block', 'empty', 'empty', 'empty'],
      ['empty', '\\', 'empty', '/', 'empty'],
      ['empty', 'empty', 'empty', 'empty', 'target'],
    ];
    setGrid(initial);
    setIsTargetLit(false);
    setRotations(0);
  };

  useEffect(() => {
    initLevel();
  }, []);

  // Ray-trace laser beam through mirrors
  useEffect(() => {
    if (grid.length === 0) return;

    let r = 1;
    let c = 0; // Emitter position
    let dr = 0;
    let dc = 1; // Firing right

    const path: { r: number; c: number }[] = [{ r, c }];
    let targetReached = false;
    let steps = 0;

    while (steps < 40) {
      steps++;
      r += dr;
      c += dc;

      // Out of bounds
      if (r < 0 || r >= 5 || c < 0 || c >= 5) break;

      path.push({ r, c });
      const cellType = grid[r][c];

      if (cellType === 'target') {
        targetReached = true;
        break;
      }

      if (cellType === 'block') {
        break;
      }

      if (cellType === '/') {
        // Reflection on '/'
        // Right (0, 1) -> Up (-1, 0)
        // Left (0, -1) -> Down (1, 0)
        // Up (-1, 0) -> Right (0, 1)
        // Down (1, 0) -> Left (0, -1)
        const oldDr = dr;
        dr = -dc;
        dc = -oldDr;
      } else if (cellType === '\\') {
        // Reflection on '\'
        // Right (0, 1) -> Down (1, 0)
        // Left (0, -1) -> Up (-1, 0)
        // Up (-1, 0) -> Left (0, -1)
        // Down (1, 0) -> Right (0, 1)
        const oldDr = dr;
        dr = dc;
        dc = oldDr;
      }
    }

    setLaserPath(path);
    if (targetReached && !isTargetLit) {
      setIsTargetLit(true);
      onWin(180);
      try {
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
      } catch {}
    }
  }, [grid, isTargetLit]);

  const handleRotateMirror = (r: number, c: number) => {
    const current = grid[r][c];
    if (current === '/' || current === '\\') {
      const nextType = current === '/' ? '\\' : '/';
      setGrid((prev) => {
        const next = prev.map((row) => [...row]);
        next[r][c] = nextType;
        return next;
      });
      setRotations((rot) => rot + 1);
    }
  };

  const isBeamOnCell = (r: number, c: number) => {
    return laserPath.some((p) => p.r === r && p.c === c);
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-sky-100 shadow-sm space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600">Optical Causal Reflection</span>
          <h3 className="text-lg font-bold text-slate-900">Laser & Prism Deflector</h3>
          <p className="text-xs text-slate-500">Click diagonal mirrors to rotate them and guide the laser into the Target Crystal.</p>
        </div>

        <div className="flex items-center space-x-3">
          <div className={`px-3 py-1 rounded-xl text-xs font-bold border ${
            isTargetLit ? 'bg-emerald-50 text-emerald-700 border-emerald-300' : 'bg-sky-50 text-sky-700 border-sky-200'
          }`}>
            {isTargetLit ? '💎 Prism Activated!' : 'Aligning Ray...'}
          </div>

          <button
            onClick={initLevel}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            title="Reset Laser"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid Matrix Board */}
      <div className="bg-slate-950 p-6 rounded-3xl border border-sky-900/60 max-w-sm mx-auto shadow-xl">
        <div className="grid grid-cols-5 gap-2">
          {grid.map((row, r) =>
            row.map((cell, c) => {
              const hasLaser = isBeamOnCell(r, c);
              const isMirror = cell === '/' || cell === '\\';

              return (
                <button
                  key={`${r}-${c}`}
                  id={`laser-cell-${r}-${c}`}
                  disabled={!isMirror}
                  onClick={() => handleRotateMirror(r, c)}
                  className={`aspect-square rounded-xl flex items-center justify-center font-bold text-sm relative transition-all ${
                    cell === 'emitter'
                      ? 'bg-rose-950 border border-rose-500 text-rose-300'
                      : cell === 'target'
                      ? isTargetLit
                        ? 'bg-emerald-900 border-2 border-emerald-400 text-emerald-200 shadow-lg shadow-emerald-500/50 scale-105'
                        : 'bg-indigo-950 border border-indigo-500 text-indigo-300'
                      : cell === 'block'
                      ? 'bg-slate-800 border border-slate-700 text-slate-500'
                      : isMirror
                      ? 'bg-sky-950 hover:bg-sky-900 border border-sky-500 text-cyan-300 shadow-sm cursor-pointer'
                      : 'bg-slate-900/60 border border-slate-800 text-slate-600'
                  }`}
                >
                  {/* Laser Beam Glowing Dot/Line */}
                  {hasLaser && (
                    <span className="absolute w-2.5 h-2.5 rounded-full bg-rose-400 animate-ping opacity-75" />
                  )}

                  {cell === 'emitter' && <Zap className="w-5 h-5 text-rose-400 fill-rose-400" />}
                  {cell === 'target' && <span>💎</span>}
                  {cell === 'block' && <span>⬛</span>}
                  {cell === '/' && <span className="text-xl font-mono text-cyan-300 select-none">╱</span>}
                  {cell === '\\' && <span className="text-xl font-mono text-cyan-300 select-none">╲</span>}
                </button>
              );
            })
          )}
        </div>
      </div>

      <div className="bg-sky-50 rounded-xl p-3 border border-sky-200/80 text-[11px] text-sky-900 flex items-center justify-between">
        <span>Rotations: <strong className="text-sky-700">{rotations}</strong></span>
        <span className="text-slate-500 italic">Click mirrors (╱ and ╲) to rotate them 90°</span>
      </div>
    </div>
  );
};
