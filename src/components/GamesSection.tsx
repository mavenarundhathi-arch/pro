import React, { useState } from 'react';
import { 
  Brain, Zap, Shield, Sparkles, Trophy, 
  ArrowRight, ArrowLeft, CheckCircle2, Play, Grid, Layers, Eye, Compass, Network 
} from 'lucide-react';
import { GameMetadata } from '../types';
import { GAMES_CATALOG } from '../data/gamesData';
import { ZenUntangleGame } from './games/ZenUntangleGame';
import { LaserDeflectorGame } from './games/LaserDeflectorGame';
import { DualNBackGame } from './games/DualNBackGame';
import { TowerHanoiGame } from './games/TowerHanoiGame';
import { NonogramGame } from './games/NonogramGame';
import { EinsteinZebraGame } from './games/EinsteinZebraGame';
import { KnightsTourGame } from './games/KnightsTourGame';
import { SyllogismGame } from './games/SyllogismGame';
import { StroopNeuroFlexGame } from './games/StroopNeuroFlexGame';

interface GamesSectionProps {
  onEarnXp: (amount: number) => void;
  selectedGameId?: string | null;
}

export const GamesSection: React.FC<GamesSectionProps> = ({ onEarnXp, selectedGameId }) => {
  const [activeGameId, setActiveGameId] = useState<string | null>(selectedGameId || null);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const categories = ['All', 'Spatial Reasoning', 'Deductive Logic', 'Working Memory', 'Anti-Anxiety Focus', 'Cognitive IQ'];

  const filteredGames = categoryFilter === 'All'
    ? GAMES_CATALOG
    : GAMES_CATALOG.filter((g) => g.category === categoryFilter);

  const renderGamePlayer = () => {
    switch (activeGameId) {
      case 'untangle':
        return <ZenUntangleGame onWin={onEarnXp} />;
      case 'laser_deflector':
        return <LaserDeflectorGame onWin={onEarnXp} />;
      case 'dual_nback':
        return <DualNBackGame onWin={onEarnXp} />;
      case 'tower_hanoi':
        return <TowerHanoiGame onWin={onEarnXp} />;
      case 'nonogram':
        return <NonogramGame onWin={onEarnXp} />;
      case 'einstein_zebra':
        return <EinsteinZebraGame onWin={onEarnXp} />;
      case 'knights_tour':
        return <KnightsTourGame onWin={onEarnXp} />;
      case 'syllogism_machine':
        return <SyllogismGame onWin={onEarnXp} />;
      case 'stroop_neuroflex':
        return <StroopNeuroFlexGame onWin={onEarnXp} />;
      default:
        return <ZenUntangleGame onWin={onEarnXp} />;
    }
  };

  const activeGameMeta = GAMES_CATALOG.find((g) => g.id === activeGameId);

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 py-4 animate-in fade-in duration-300">
      {/* Banner */}
      <div className="bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-sky-500/10">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/20 text-sky-100 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            <Trophy className="w-3.5 h-3.5 text-amber-300" />
            <span>12 Unique Cognitive & Mood Regulation Games</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Neuro-Cognitive IQ Sanctuary
          </h2>
          <p className="text-xs sm:text-sm text-sky-100 leading-relaxed font-medium">
            Rare and intellectually stimulating games mathematically designed to boost fluid reasoning, train working memory, and shatter depressive rumination loops.
          </p>
        </div>
      </div>

      {/* If a game is active, render back button and game container */}
      {activeGameId ? (
        <div className="space-y-4">
          <button
            onClick={() => setActiveGameId(null)}
            className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-white hover:bg-sky-50 text-sky-700 text-xs font-bold border border-sky-200 transition-colors shadow-xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All 12 Games</span>
          </button>

          {renderGamePlayer()}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Category Filter Chips */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  categoryFilter === cat
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-500/20'
                    : 'bg-white text-slate-600 hover:bg-sky-50 border border-sky-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Catalog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredGames.map((game) => (
              <div
                key={game.id}
                id={`game-card-${game.id}`}
                className="bg-white rounded-3xl p-5 border border-sky-100 hover:border-sky-300 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-800">
                      {game.category}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      game.difficulty === 'Relaxed'
                        ? 'bg-emerald-100 text-emerald-800'
                        : game.difficulty === 'Challenging'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}>
                      {game.difficulty}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-slate-900 leading-snug">
                      {game.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      {game.tagline}
                    </p>
                  </div>

                  <div className="bg-sky-50/60 rounded-xl p-3 border border-sky-100 space-y-1.5 text-xs">
                    <div className="text-sky-900 font-semibold flex items-center gap-1.5">
                      <Brain className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      <span>{game.iqFocus}</span>
                    </div>
                    <div className="text-slate-600 text-[11px] italic">
                      🌱 {game.emotionalBenefit}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">Up to +220 XP</span>
                  <button
                    id={`btn-play-game-${game.id}`}
                    onClick={() => setActiveGameId(game.id)}
                    className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
                  >
                    <span>Launch Game</span>
                    <Play className="w-3 h-3 fill-white" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
