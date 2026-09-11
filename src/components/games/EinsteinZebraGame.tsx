import React, { useState } from 'react';
import { RotateCcw, CheckCircle2, Award, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export const EinsteinZebraGame: React.FC<{ onWin: (xp: number) => void }> = ({ onWin }) => {
  const [answers, setAnswers] = useState<{
    marie: { field: string; drink: string };
    alan: { field: string; drink: string };
    isaac: { field: string; drink: string };
  }>({
    marie: { field: '', drink: '' },
    alan: { field: '', drink: '' },
    isaac: { field: '', drink: '' },
  });

  const [feedback, setFeedback] = useState<string | null>(null);
  const [hasWon, setHasWon] = useState<boolean>(false);

  // Solution:
  // 1. Dr. Marie studies Quantum and drinks Matcha.
  // 2. Dr. Alan drinks Espresso and does Neuroscience.
  // 3. Dr. Isaac does Astrophysics and drinks Herbal Tea.
  const handleCheck = () => {
    const { marie, alan, isaac } = answers;
    if (
      marie.field === 'Quantum' &&
      marie.drink === 'Matcha' &&
      alan.field === 'Neuroscience' &&
      alan.drink === 'Espresso' &&
      isaac.field === 'Astrophysics' &&
      isaac.drink === 'Herbal Tea'
    ) {
      setHasWon(true);
      setFeedback('🎯 Masterful Deduction! You deduced all 6 relational attributes correctly!');
      onWin(220);
      try {
        confetti({ particleCount: 60, spread: 70 });
      } catch {}
    } else {
      setFeedback('❌ Some assignments contradict the logical clues. Review the clues carefully.');
    }
  };

  const handleReset = () => {
    setAnswers({
      marie: { field: '', drink: '' },
      alan: { field: '', drink: '' },
      isaac: { field: '', drink: '' },
    });
    setFeedback(null);
    setHasWon(false);
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-sky-100 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600">Relational Constraint Matrix</span>
          <h3 className="text-lg font-bold text-slate-900">Einstein's Logic Matrix</h3>
          <p className="text-xs text-slate-500">Deduce which scientist studies which field and drinks which beverage.</p>
        </div>

        <button
          onClick={handleReset}
          className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
          title="Reset"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Logical Clues Box */}
      <div className="bg-sky-50 rounded-2xl p-4 border border-sky-200 space-y-2 text-xs text-slate-700">
        <h4 className="font-bold text-sky-900 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-sky-600" />
          Given Relational Clues:
        </h4>
        <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-600">
          <li>The scientist who drinks <strong>Espresso</strong> studies <strong>Neuroscience</strong>.</li>
          <li><strong>Dr. Marie</strong> drinks <strong>Matcha</strong> every morning.</li>
          <li><strong>Dr. Alan</strong> does not study Astrophysics.</li>
          <li>The scientist studying <strong>Astrophysics</strong> drinks <strong>Herbal Tea</strong>.</li>
        </ul>
      </div>

      {/* Interactive Deduction Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="bg-sky-100/70 text-sky-900">
              <th className="p-3 rounded-l-xl font-bold">Scientist</th>
              <th className="p-3 font-bold">Field of Study</th>
              <th className="p-3 rounded-r-xl font-bold">Beverage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="p-3 font-bold text-slate-800">Dr. Marie</td>
              <td className="p-3">
                <select
                  value={answers.marie.field}
                  onChange={(e) => setAnswers({ ...answers, marie: { ...answers.marie, field: e.target.value } })}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-1.5 text-xs font-medium w-36"
                >
                  <option value="">Select Field...</option>
                  <option value="Quantum">Quantum</option>
                  <option value="Neuroscience">Neuroscience</option>
                  <option value="Astrophysics">Astrophysics</option>
                </select>
              </td>
              <td className="p-3">
                <select
                  value={answers.marie.drink}
                  onChange={(e) => setAnswers({ ...answers, marie: { ...answers.marie, drink: e.target.value } })}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-1.5 text-xs font-medium w-36"
                >
                  <option value="">Select Drink...</option>
                  <option value="Matcha">Matcha</option>
                  <option value="Espresso">Espresso</option>
                  <option value="Herbal Tea">Herbal Tea</option>
                </select>
              </td>
            </tr>

            <tr>
              <td className="p-3 font-bold text-slate-800">Dr. Alan</td>
              <td className="p-3">
                <select
                  value={answers.alan.field}
                  onChange={(e) => setAnswers({ ...answers, alan: { ...answers.alan, field: e.target.value } })}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-1.5 text-xs font-medium w-36"
                >
                  <option value="">Select Field...</option>
                  <option value="Quantum">Quantum</option>
                  <option value="Neuroscience">Neuroscience</option>
                  <option value="Astrophysics">Astrophysics</option>
                </select>
              </td>
              <td className="p-3">
                <select
                  value={answers.alan.drink}
                  onChange={(e) => setAnswers({ ...answers, alan: { ...answers.alan, drink: e.target.value } })}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-1.5 text-xs font-medium w-36"
                >
                  <option value="">Select Drink...</option>
                  <option value="Matcha">Matcha</option>
                  <option value="Espresso">Espresso</option>
                  <option value="Herbal Tea">Herbal Tea</option>
                </select>
              </td>
            </tr>

            <tr>
              <td className="p-3 font-bold text-slate-800">Dr. Isaac</td>
              <td className="p-3">
                <select
                  value={answers.isaac.field}
                  onChange={(e) => setAnswers({ ...answers, isaac: { ...answers.isaac, field: e.target.value } })}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-1.5 text-xs font-medium w-36"
                >
                  <option value="">Select Field...</option>
                  <option value="Quantum">Quantum</option>
                  <option value="Neuroscience">Neuroscience</option>
                  <option value="Astrophysics">Astrophysics</option>
                </select>
              </td>
              <td className="p-3">
                <select
                  value={answers.isaac.drink}
                  onChange={(e) => setAnswers({ ...answers, isaac: { ...answers.isaac, drink: e.target.value } })}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-1.5 text-xs font-medium w-36"
                >
                  <option value="">Select Drink...</option>
                  <option value="Matcha">Matcha</option>
                  <option value="Espresso">Espresso</option>
                  <option value="Herbal Tea">Herbal Tea</option>
                </select>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {feedback && (
        <div className={`p-3 rounded-xl text-xs font-bold text-center ${
          hasWon ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
        }`}>
          {feedback}
        </div>
      )}

      <div className="flex justify-end pt-2">
        <button
          onClick={handleCheck}
          className="px-6 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md transition-colors"
        >
          Verify Deduction
        </button>
      </div>
    </div>
  );
};
