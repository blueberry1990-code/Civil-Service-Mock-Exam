import React from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  Trophy, 
  Zap, 
  Timer, 
  ArrowRight, 
  BarChart3, 
  Sparkles, 
  Bot, 
  Loader2,
  ChevronDown,
  ChevronUp,
  Target,
  TrendingUp,
  BookOpen
} from 'lucide-react';
import Markdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { TestResult, Difficulty } from '../types';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip as RechartsTooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';

interface ResultsSummaryProps {
  results: TestResult[];
  difficulty: Difficulty;
  timeLeft: number;
  totalQuestions: number;
  analytics: string | null;
  analyticsLoading: boolean;
  onRestart: () => void;
  onGetExplanation: (question: string, userAnswer: string, correctAnswer: string) => Promise<string>;
}

export const ResultsSummary: React.FC<ResultsSummaryProps> = ({
  results,
  difficulty,
  timeLeft,
  totalQuestions,
  analytics,
  analyticsLoading,
  onRestart,
  onGetExplanation
}) => {
  const [explanations, setExplanations] = React.useState<Record<number, string>>({});
  const [explainingId, setExplainingId] = React.useState<number | null>(null);

  const handleGetExplanation = async (index: number, res: TestResult) => {
    if (explanations[index]) return;
    setExplainingId(index);
    try {
      const explanation = await onGetExplanation(res.question, res.userAnswer, res.correctAnswer);
      setExplanations(prev => ({ ...prev, [index]: explanation }));
    } catch (error) {
      console.error(error);
    } finally {
      setExplainingId(null);
    }
  };

  const correctCount = results.filter(r => r.isCorrect).length;
  const scorePercentage = Math.round((correctCount / results.length) * 100);
  
  const difficultyBonus = difficulty === 'Hard' ? 1.5 : difficulty === 'Medium' ? 1.2 : 1;
  const speedBonus = timeLeft > (totalQuestions * 60) ? 200 : 0;
  const totalXP = Math.round(correctCount * 100 * difficultyBonus) + speedBonus;

  const categoryData = results.reduce((acc: any[], curr) => {
    const existing = acc.find(a => a.name === curr.category);
    if (existing) {
      if (curr.isCorrect) existing.correct++;
      existing.total++;
    } else {
      acc.push({ name: curr.category, correct: curr.isCorrect ? 1 : 0, total: 1 });
    }
    return acc;
  }, []).map(cat => ({
    ...cat,
    percentage: Math.round((cat.correct / cat.total) * 100)
  }));

  const pieData = [
    { name: 'Correct', value: correctCount, color: '#10b981' },
    { name: 'Incorrect', value: results.length - correctCount, color: '#f43f5e' }
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="glass-card overflow-hidden border-none"
      >
        <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 md:p-12 text-white relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Trophy size={160} />
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              <svg className="w-32 h-32 md:w-40 md:h-40 transform -rotate-90">
                <circle
                  cx="50%"
                  cy="50%"
                  r="45%"
                  className="stroke-indigo-400/30 fill-none"
                  strokeWidth="8"
                />
                <motion.circle
                  cx="50%"
                  cy="50%"
                  r="45%"
                  className="stroke-white fill-none"
                  strokeWidth="8"
                  strokeDasharray="100 100"
                  initial={{ strokeDashoffset: 100 }}
                  animate={{ strokeDashoffset: 100 - scorePercentage }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl md:text-4xl font-display font-bold">{scorePercentage}%</span>
                <span className="text-[10px] uppercase font-bold tracking-widest opacity-80">Score</span>
              </div>
            </div>

            <div className="text-center md:text-left space-y-2">
              <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight">Exam Complete!</h2>
              <p className="text-indigo-100 text-sm md:text-lg max-w-md">
                Great job! You've completed the {difficulty} level mock exam. Here's how you performed across all categories.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-6">
                <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/10">
                  <p className="text-[10px] uppercase font-bold text-indigo-200 tracking-widest">Correct</p>
                  <p className="text-xl font-bold">{correctCount} / {results.length}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/10">
                  <p className="text-[10px] uppercase font-bold text-indigo-200 tracking-widest">XP Earned</p>
                  <p className="text-xl font-bold">+{totalXP}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/10">
                  <p className="text-[10px] uppercase font-bold text-indigo-200 tracking-widest">Time Bonus</p>
                  <p className="text-xl font-bold">{speedBonus > 0 ? 'Active' : 'None'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.1, delay: 0.05 }}
          className="glass-card p-6 md:p-8"
        >
          <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
            <BarChart3 className="text-indigo-600" size={20} /> Category Breakdown
          </h3>
          <div className="space-y-6">
            {categoryData.map((cat, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{cat.name}</span>
                  <span className="text-xs font-bold text-indigo-600">{cat.correct}/{cat.total} ({cat.percentage}%)</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.percentage}%` }}
                    transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                    className={cn(
                      "h-full rounded-full",
                      cat.percentage >= 80 ? "bg-emerald-500" : cat.percentage >= 50 ? "bg-amber-500" : "bg-rose-500"
                    )}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.1, delay: 0.08 }}
          className="glass-card p-6 md:p-8 flex flex-col"
        >
          <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
            <Target className="text-indigo-600" size={20} /> Performance Distribution
          </h3>
          <div className="flex-1 min-h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-8 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Correct</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Incorrect</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* AI Study Plan Section */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.1, delay: 0.1 }}
        className="glass-card overflow-hidden border-l-4 border-l-indigo-600"
      >
        <div className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center">
                <Sparkles size={24} />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-display font-bold m-0">AI Performance Review</h3>
                <p className="text-slate-500 text-sm m-0">Your personalized roadmap to mastery</p>
              </div>
            </div>
            {analyticsLoading && (
              <div className="flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl animate-pulse">
                <Loader2 size={16} className="animate-spin" />
                <span className="text-xs font-bold uppercase tracking-widest">AI is thinking...</span>
              </div>
            )}
          </div>

          {analytics ? (
            <div className="prose prose-slate dark:prose-invert max-w-none bg-slate-50 dark:bg-slate-800/50 p-6 md:p-8 rounded-2xl border border-slate-100 dark:border-slate-700">
              <Markdown>{analytics}</Markdown>
            </div>
          ) : !analyticsLoading ? (
            <div className="text-center py-12 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
              <Bot className="mx-auto text-slate-300 mb-4" size={48} />
              <p className="text-slate-500 font-medium">No analysis available for this session.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-3/4 animate-pulse" />
              <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-full animate-pulse" />
              <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-5/6 animate-pulse" />
              <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full w-2/3 animate-pulse" />
            </div>
          )}
        </div>
      </motion.div>

      {/* Detailed Review Section */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.1, delay: 0.12 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between px-1">
          <h3 className="font-bold text-slate-700 dark:text-slate-300 uppercase text-xs tracking-widest flex items-center gap-2">
            <BookOpen size={14} /> Review Questions
          </h3>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{results.length} Total Items</span>
        </div>
        
        <div className="grid grid-cols-1 gap-4">
          {results.map((res, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.1, delay: 0.15 + (i * 0.02) }}
                className={cn(
                "glass-card p-6 border-l-4 group hover:shadow-2xl transition-all duration-300",
                res.isCorrect ? "border-l-emerald-500" : "border-l-rose-500"
              )}
            >
              <div className="flex items-start gap-4">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1",
                  res.isCorrect ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
                )}>
                  {res.isCorrect ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                </div>
                <div className="space-y-3 flex-1">
                  <p className="font-medium text-slate-800 dark:text-slate-200 leading-relaxed">{res.question}</p>
                  <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Your Answer</p>
                      <p className={cn("font-bold", res.isCorrect ? "text-emerald-600" : "text-rose-600")}>
                        {res.userAnswer}
                      </p>
                    </div>
                    {!res.isCorrect && (
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Correct Answer</p>
                        <p className="text-emerald-600 font-bold">{res.correctAnswer}</p>
                      </div>
                    )}
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Category</p>
                      <p className="text-slate-500 font-medium">{res.category}</p>
                    </div>
                  </div>

                  {explanations[i] ? (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-4 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800/50"
                    >
                      <div className="flex gap-3">
                        <Bot className="text-indigo-600 shrink-0" size={18} />
                        <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed prose prose-sm dark:prose-invert max-w-none">
                          <Markdown>{explanations[i]}</Markdown>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <button
                      onClick={() => handleGetExplanation(i, res)}
                      disabled={explainingId !== null}
                      className="mt-4 flex items-center gap-2 text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest hover:underline disabled:opacity-50"
                    >
                      {explainingId === i ? (
                        <>
                          <Loader2 size={12} className="animate-spin" /> Analyzing...
                        </>
                      ) : (
                        <>
                          <Sparkles size={12} /> Get AI Explanation
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Action Footer */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
      >
        <button 
          onClick={onRestart}
          className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2"
        >
          Take Another Test <ArrowRight size={18} />
        </button>
        <button 
          onClick={() => window.print()}
          className="btn-secondary w-full sm:w-auto flex items-center justify-center gap-2"
        >
          Download Report
        </button>
      </motion.div>
    </div>
  );
};

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
