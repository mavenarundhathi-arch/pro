import React, { useState } from 'react';
import { 
  Brain, CheckCircle2, XCircle, HelpCircle, Award, 
  Sparkles, ArrowRight, RotateCcw, Clock, Zap, ChevronRight, Eye 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { AgeGroup, QuizQuestion } from '../types';
import { QUIZ_QUESTIONS } from '../data/quizzesData';

interface QuizzesSectionProps {
  onEarnXp: (amount: number) => void;
}

export const QuizzesSection: React.FC<QuizzesSectionProps> = ({ onEarnXp }) => {
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<AgeGroup>('teens');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);

  const questionsForAge = QUIZ_QUESTIONS.filter((q) => q.ageGroup === selectedAgeGroup);
  const currentQuestion: QuizQuestion | undefined = questionsForAge[currentQuestionIndex] || questionsForAge[0];

  const handleSelectOption = (id: string) => {
    if (isAnswerSubmitted) return;
    setSelectedOptionId(id);
  };

  const handleSubmitAnswer = () => {
    if (!selectedOptionId || isAnswerSubmitted || !currentQuestion) return;

    setIsAnswerSubmitted(true);
    const chosenOption = currentQuestion.options.find((o) => o.id === selectedOptionId);

    if (chosenOption?.isCorrect) {
      const bonusXp = currentQuestion.points + streak * 20;
      onEarnXp(bonusXp);
      setScore((s) => s + bonusXp);
      setStreak((st) => st + 1);

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#0284c7', '#38bdf8', '#34d399', '#f59e0b'],
        });
      } catch {
        // Fallback
      }
    } else {
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    setIsAnswerSubmitted(false);
    setSelectedOptionId(null);
    setShowHint(false);
    if (currentQuestionIndex < questionsForAge.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setCurrentQuestionIndex(0);
    }
  };

  const handleSwitchAgeGroup = (age: AgeGroup) => {
    setSelectedAgeGroup(age);
    setCurrentQuestionIndex(0);
    setIsAnswerSubmitted(false);
    setSelectedOptionId(null);
    setShowHint(false);
  };

  // Render Visual Puzzle Graphic based on Question visualType
  const renderVisualPuzzle = (q: QuizQuestion) => {
    if (q.visualType === 'svg_sequence') {
      return (
        <div className="bg-sky-50/70 p-6 rounded-2xl border border-sky-200 flex items-center justify-center gap-3 sm:gap-4 overflow-x-auto">
          {q.visualData.items.map((item: any, idx: number) => (
            <div key={idx} className="flex items-center gap-2">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white shadow-sm border border-sky-200 flex items-center justify-center p-2">
                {item.shape === 'circle' && (
                  <div className="w-9 h-9 rounded-full bg-sky-600 shadow-xs" />
                )}
                {item.shape === 'triangle' && (
                  <div className="w-0 h-0 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent border-b-[32px] border-b-sky-400" />
                )}
                {item.shape === 'square' && (
                  <div className="w-9 h-9 rounded-lg bg-sky-500 shadow-xs" />
                )}
                {item.shape === 'question' && (
                  <span className="text-2xl font-black text-sky-400 animate-pulse">?</span>
                )}
              </div>
              {idx < q.visualData.items.length - 1 && (
                <span className="text-sky-400 font-bold text-lg">→</span>
              )}
            </div>
          ))}
        </div>
      );
    }

    if (q.visualType === 'svg_matrix') {
      if (q.visualData.type === 'matrix_2x2') {
        return (
          <div className="bg-sky-50/70 p-6 rounded-2xl border border-sky-200 flex items-center justify-center">
            <div className="grid grid-cols-2 gap-3 max-w-xs w-full">
              {q.visualData.cells.map((cell: any, idx: number) => (
                <div 
                  key={idx} 
                  className={`aspect-square rounded-2xl bg-white shadow-xs border-2 flex flex-col items-center justify-center p-3 text-center ${
                    cell.isMissing ? 'border-dashed border-sky-400 bg-sky-100/40' : 'border-sky-200'
                  }`}
                >
                  {cell.shape === 'circle' && <div className="w-10 h-10 rounded-full bg-sky-600" />}
                  {cell.shape === 'circle_small' && (
                    <div className="flex gap-1.5">
                      <div className="w-4 h-4 rounded-full bg-sky-600" />
                      <div className="w-4 h-4 rounded-full bg-sky-600" />
                      <div className="w-4 h-4 rounded-full bg-sky-600" />
                    </div>
                  )}
                  {cell.shape === 'diamond' && (
                    <div className="w-9 h-9 bg-cyan-500 rotate-45 rounded-sm" />
                  )}
                  {cell.isMissing && <span className="text-3xl font-black text-sky-600 animate-bounce">?</span>}
                </div>
              ))}
            </div>
          </div>
        );
      }

      if (q.visualData.type === 'matrix_3x3_raven') {
        return (
          <div className="bg-sky-50/70 p-6 rounded-2xl border border-sky-200 flex flex-col items-center justify-center">
            <div className="grid grid-cols-3 gap-2.5 max-w-sm w-full">
              {q.visualData.grid.flat().map((cell: string, idx: number) => (
                <div
                  key={idx}
                  className={`aspect-square rounded-xl bg-white shadow-xs border flex flex-col items-center justify-center p-2 text-center text-xs font-bold ${
                    cell === '?' 
                      ? 'border-dashed border-2 border-sky-500 bg-sky-100/50 text-sky-600 text-2xl font-black' 
                      : 'border-sky-200 text-slate-800'
                  }`}
                >
                  {cell}
                </div>
              ))}
            </div>
          </div>
        );
      }

      if (q.visualData.type === 'matrix_boolean_xor') {
        return (
          <div className="bg-sky-50/70 p-6 rounded-2xl border border-sky-200 space-y-3">
            <div className="bg-white p-3 rounded-xl border border-sky-200 text-xs text-sky-900 font-semibold">
              Rule: <span className="text-sky-600 font-bold">{q.visualData.rule}</span>
            </div>
            <div className="space-y-2 text-xs font-mono">
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-slate-700">
                Row 1: {q.visualData.row1}
              </div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-slate-700">
                Row 2: {q.visualData.row2}
              </div>
              <div className="bg-sky-100/70 p-2.5 rounded-lg border border-sky-300 font-bold text-sky-900">
                Row 3: {q.visualData.row3}
              </div>
            </div>
          </div>
        );
      }
    }

    if (q.visualType === 'svg_folding') {
      return (
        <div className="bg-sky-50/70 p-6 rounded-2xl border border-sky-200 flex flex-col items-center justify-center">
          {q.visualData.type === 'cube_net_simple' && (
            <div className="grid grid-cols-3 gap-1.5 w-44">
              <div />
              <div className="w-12 h-12 bg-white rounded-lg border-2 border-sky-300 flex items-center justify-center text-xl shadow-xs">🔷</div>
              <div />

              <div className="w-12 h-12 bg-white rounded-lg border-2 border-sky-300 flex items-center justify-center text-xl shadow-xs">🟢</div>
              <div className="w-12 h-12 bg-sky-200 rounded-lg border-2 border-sky-500 flex items-center justify-center text-xl shadow-xs font-bold">⭐</div>
              <div className="w-12 h-12 bg-white rounded-lg border-2 border-sky-300 flex items-center justify-center text-xl shadow-xs">🔺</div>

              <div />
              <div className="w-12 h-12 bg-white rounded-lg border-2 border-sky-300 flex items-center justify-center text-xl shadow-xs">🟣</div>
              <div />

              <div />
              <div className="w-12 h-12 bg-white rounded-lg border-2 border-sky-300 flex items-center justify-center text-xl shadow-xs">🌙</div>
              <div />
            </div>
          )}

          {q.visualData.type === 'rubiks_cube_geometry' && (
            <div className="text-center space-y-2">
              <div className="w-32 h-32 mx-auto bg-gradient-to-br from-sky-500 via-sky-600 to-sky-800 rounded-2xl shadow-xl flex items-center justify-center border-4 border-white text-white font-extrabold text-lg">
                3 × 3 × 3 Cube
              </div>
              <p className="text-xs text-sky-800 font-semibold">27 small unit cubes inside solid painted outer shell</p>
            </div>
          )}

          {q.visualData.type === 'orthographic_projection' && (
            <div className="w-36 h-36 bg-white rounded-2xl border-2 border-sky-400 flex items-center justify-center relative p-3 shadow-md">
              <div className="absolute inset-2 border border-dashed border-sky-300" />
              <div className="w-full h-0.5 bg-rose-500 rotate-45 origin-center" />
              <span className="absolute bottom-2 right-3 text-[10px] font-mono font-bold text-rose-600">θ = ?</span>
            </div>
          )}
        </div>
      );
    }

    if (q.visualType === 'svg_shapes') {
      if (q.visualData.type === 'gear_train') {
        return (
          <div className="bg-sky-50/70 p-6 rounded-2xl border border-sky-200 flex items-center justify-center gap-4">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full border-4 border-sky-600 bg-sky-100 flex items-center justify-center font-bold text-sky-800 shadow-md">
                A (12T)
              </div>
              <span className="text-[10px] font-bold text-sky-700 mt-1">↻ CW 60 RPM</span>
            </div>
            <span className="text-slate-400 font-bold">⚙️</span>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full border-4 border-cyan-600 bg-cyan-100 flex items-center justify-center font-bold text-cyan-800 shadow-md">
                B (24T)
              </div>
              <span className="text-[10px] font-bold text-cyan-700 mt-1">↺ CCW 30 RPM</span>
            </div>
            <span className="text-slate-400 font-bold">⚙️</span>
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full border-4 border-indigo-600 bg-indigo-100 flex items-center justify-center font-bold text-indigo-800 shadow-md">
                C (36T)
              </div>
              <span className="text-[10px] font-bold text-indigo-700 mt-1">? Speed & Dir</span>
            </div>
          </div>
        );
      }

      if (q.visualData.type === 'equation_visual') {
        return (
          <div className="bg-sky-50/70 p-6 rounded-2xl border border-sky-200 space-y-2 text-center text-base sm:text-lg font-bold text-slate-800">
            <div className="bg-white py-2 px-4 rounded-xl shadow-xs border border-sky-100">{q.visualData.eq1}</div>
            <div className="bg-white py-2 px-4 rounded-xl shadow-xs border border-sky-100">{q.visualData.eq2}</div>
            <div className="bg-sky-100 py-2 px-4 rounded-xl shadow-xs border border-sky-300 text-sky-900">{q.visualData.target}</div>
          </div>
        );
      }

      if (q.visualData.type === 'pyramid_sum') {
        return (
          <div className="bg-sky-50/70 p-6 rounded-2xl border border-sky-200 flex flex-col items-center gap-2 font-mono font-bold">
            <div className="px-6 py-2 bg-sky-600 text-white rounded-xl shadow-md text-lg">X (Peak)</div>
            <div className="flex gap-2">
              <div className="px-4 py-2 bg-white rounded-lg border border-sky-200 text-slate-700">?</div>
              <div className="px-4 py-2 bg-white rounded-lg border border-sky-200 text-slate-700">42</div>
            </div>
            <div className="flex gap-2">
              <div className="px-3 py-1.5 bg-sky-100 rounded-lg border border-sky-200 text-slate-800">18</div>
              <div className="px-3 py-1.5 bg-sky-100 rounded-lg border border-sky-200 text-slate-800">20</div>
              <div className="px-3 py-1.5 bg-sky-100 rounded-lg border border-sky-200 text-slate-800">22</div>
            </div>
          </div>
        );
      }

      if (q.visualData.type === 'seating_deduction') {
        return (
          <div className="bg-sky-50/70 p-6 rounded-2xl border border-sky-200 flex flex-wrap justify-center gap-2">
            {q.visualData.seats.map((s: string, idx: number) => (
              <div key={idx} className="px-3 py-2 bg-white rounded-xl border border-sky-200 text-xs font-bold text-slate-700 shadow-xs">
                {s}
              </div>
            ))}
          </div>
        );
      }
    }

    if (q.visualType === 'svg_clock') {
      return (
        <div className="bg-sky-50/70 p-6 rounded-2xl border border-sky-200 flex items-center justify-center gap-6">
          <div className="w-28 h-28 rounded-full border-4 border-sky-700 bg-white shadow-lg flex items-center justify-center relative">
            <div className="w-2 h-2 rounded-full bg-slate-900 z-10" />
            {/* 6 o'clock hands */}
            <div className="w-1 h-10 bg-slate-900 absolute bottom-4 origin-top" />
            <div className="w-1.5 h-7 bg-sky-700 absolute bottom-7 origin-top" />
            <span className="absolute top-2 text-[10px] font-bold text-slate-500">12</span>
            <span className="absolute bottom-1 text-[10px] font-bold text-slate-500">6</span>
          </div>
          <div className="text-xs space-y-1">
            <p className="font-bold text-slate-800">Quantum Loss Clock</p>
            <p className="text-rose-600 font-semibold">Loses 4 min per real 60 min</p>
            <p className="text-slate-500">Started exactly at 12:00 PM</p>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto px-4 sm:px-6 py-4 animate-in fade-in duration-300">
      {/* Banner & Age Filter */}
      <div className="bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-sky-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/20 text-sky-100 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            <Brain className="w-3.5 h-3.5 text-cyan-200" />
            <span>Age-Calibrated Visual Aptitude LMS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Logical & Spatial IQ Arena
          </h2>
          <p className="text-xs sm:text-sm text-sky-100 max-w-xl font-medium">
            Visual puzzles, Raven's progressive matrices, spatial nets, and deductive aptitude problems crafted to stimulate neuroplasticity.
          </p>
        </div>

        {/* Age Filter Selector */}
        <div className="bg-white/10 backdrop-blur-md p-1.5 rounded-2xl border border-white/20 flex items-center space-x-1">
          {[
            { id: 'kids' as AgeGroup, label: 'Kids (6-11)' },
            { id: 'teens' as AgeGroup, label: 'Teens (12-17)' },
            { id: 'adults' as AgeGroup, label: 'Adults (18+)' },
          ].map((a) => (
            <button
              key={a.id}
              id={`tab-age-${a.id}`}
              onClick={() => handleSwitchAgeGroup(a.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedAgeGroup === a.id
                  ? 'bg-white text-sky-700 shadow-md'
                  : 'text-sky-100 hover:text-white hover:bg-white/10'
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Bar */}
      <div className="flex items-center justify-between bg-white rounded-2xl p-4 border border-sky-100 shadow-xs text-xs font-semibold text-slate-600">
        <div className="flex items-center space-x-2">
          <span className="px-2.5 py-1 rounded-lg bg-sky-100 text-sky-700 font-bold">
            Question {currentQuestionIndex + 1} of {questionsForAge.length}
          </span>
          <span className="text-slate-400">•</span>
          <span className="text-sky-600 font-bold">{currentQuestion?.category}</span>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1 text-amber-600 font-bold">
            <Zap className="w-4 h-4 fill-amber-400" />
            <span>Streak: {streak}x</span>
          </div>
          <div className="flex items-center space-x-1 text-sky-600 font-bold">
            <Award className="w-4 h-4" />
            <span>Score: {score}</span>
          </div>
        </div>
      </div>

      {/* Main Quiz Card */}
      {currentQuestion && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-md space-y-6">
          {/* Question Prompt */}
          <div className="space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-sky-600">
              Cognitive Focus: {currentQuestion.skillBenefit}
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              {currentQuestion.question}
            </h3>
          </div>

          {/* Visual Puzzle Diagram */}
          <div className="my-4">
            {renderVisualPuzzle(currentQuestion)}
          </div>

          {/* Hint Accordion */}
          <div>
            <button
              onClick={() => setShowHint(!showHint)}
              className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1 transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{showHint ? 'Hide Hint' : 'Need a Hint?'}</span>
            </button>
            {showHint && (
              <p className="text-xs text-sky-800 bg-sky-50 p-3 rounded-xl border border-sky-200 mt-2 italic animate-in fade-in">
                💡 {currentQuestion.hint}
              </p>
            )}
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {currentQuestion.options.map((opt) => {
              const isSelected = selectedOptionId === opt.id;
              let btnStyle = 'bg-slate-50/80 hover:bg-sky-50 border-slate-200 text-slate-800';

              if (isAnswerSubmitted) {
                if (opt.isCorrect) {
                  btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-300 font-bold';
                } else if (isSelected && !opt.isCorrect) {
                  btnStyle = 'bg-rose-50 border-rose-500 text-rose-900 ring-2 ring-rose-300 font-bold';
                }
              } else if (isSelected) {
                btnStyle = 'bg-sky-50 border-sky-500 text-sky-900 ring-2 ring-sky-300 font-bold';
              }

              return (
                <button
                  key={opt.id}
                  id={`opt-${opt.id}`}
                  disabled={isAnswerSubmitted}
                  onClick={() => handleSelectOption(opt.id)}
                  className={`p-4 rounded-2xl border text-left text-sm font-semibold transition-all flex items-center justify-between ${btnStyle}`}
                >
                  <span>{opt.label}</span>
                  {isAnswerSubmitted && opt.isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  {isAnswerSubmitted && isSelected && !opt.isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Box on Answer Submission */}
          {isAnswerSubmitted && (
            <div className="bg-sky-50 rounded-2xl p-5 border border-sky-200 space-y-2 animate-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center space-x-2 text-sky-900 font-bold text-sm">
                <Sparkles className="w-4 h-4 text-sky-600" />
                <span>Logical Aptitude Breakdown</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                {currentQuestion.explanation}
              </p>
            </div>
          )}

          {/* Footer Submit / Next Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <div className="text-xs text-slate-400">
              Reward: <span className="font-bold text-amber-600">+{currentQuestion.points} XP</span>
            </div>

            {!isAnswerSubmitted ? (
              <button
                id="btn-quiz-submit"
                disabled={!selectedOptionId}
                onClick={handleSubmitAnswer}
                className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md ${
                  selectedOptionId
                    ? 'bg-sky-600 hover:bg-sky-700 text-white cursor-pointer'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                Submit Answer
              </button>
            ) : (
              <button
                id="btn-quiz-next"
                onClick={handleNextQuestion}
                className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md transition-colors"
              >
                <span>Next Aptitude Challenge</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
