import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { VOCABULARY_LIST, VocabWord } from '../data/vocabulary';
import { Brain, Check, X, RefreshCw, ChevronRight, Info, Award, Calendar } from 'lucide-react';
import { cn } from '../lib/utils';

interface SRSData {
  id: string;
  easiness: number;
  interval: number;
  repetitions: number;
  dueDate: string;
}

export const VocabularySRS: React.FC = () => {
  const [srsData, setSrsData] = useState<Record<string, SRSData>>({});
  const [currentWord, setCurrentWord] = useState<VocabWord | null>(null);
  const [showDefinition, setShowDefinition] = useState(false);
  const [reviewQueue, setReviewQueue] = useState<VocabWord[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [stats, setStats] = useState({ learned: 0, due: 0 });

  // Load SRS data from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('csme_vocab_srs');
    if (saved) {
      setSrsData(JSON.parse(saved));
    }
  }, []);

  // Save SRS data to localStorage
  useEffect(() => {
    if (Object.keys(srsData).length > 0) {
      localStorage.setItem('csme_vocab_srs', JSON.stringify(srsData));
    }
  }, [srsData]);

  // Initialize review queue
  useEffect(() => {
    const now = new Date();
    const due: VocabWord[] = [];
    const newWords: VocabWord[] = [];
    
    let learnedCount = 0;
    let dueCount = 0;

    VOCABULARY_LIST.forEach(word => {
      const data = srsData[word.id];
      if (data) {
        learnedCount++;
        if (new Date(data.dueDate) <= now) {
          due.push(word);
          dueCount++;
        }
      } else {
        newWords.push(word);
      }
    });

    setStats({ learned: learnedCount, due: dueCount });

    // Combine due words and some new words (up to 10 total)
    const queue = [...due, ...newWords.slice(0, Math.max(0, 10 - due.length))];
    setReviewQueue(queue);
    if (queue.length > 0) {
      setCurrentWord(queue[0]);
    } else {
      setIsFinished(true);
    }
  }, [srsData]);

  const handleReview = (quality: number) => {
    if (!currentWord) return;

    const wordId = currentWord.id;
    const currentData = srsData[wordId] || {
      id: wordId,
      easiness: 2.5,
      interval: 0,
      repetitions: 0,
      dueDate: new Date().toISOString()
    };

    // SM-2 Algorithm
    let { easiness, interval, repetitions } = currentData;

    if (quality >= 3) {
      if (repetitions === 0) {
        interval = 1;
      } else if (repetitions === 1) {
        interval = 6;
      } else {
        interval = Math.round(interval * easiness);
      }
      repetitions++;
    } else {
      repetitions = 0;
      interval = 1;
    }

    easiness = easiness + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    if (easiness < 1.3) easiness = 1.3;

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + interval);

    const newData = {
      ...currentData,
      easiness,
      interval,
      repetitions,
      dueDate: dueDate.toISOString()
    };

    setSrsData(prev => ({ ...prev, [wordId]: newData }));
    
    // Move to next word
    const nextQueue = reviewQueue.slice(1);
    setReviewQueue(nextQueue);
    setShowDefinition(false);
    
    if (nextQueue.length > 0) {
      setCurrentWord(nextQueue[0]);
    } else {
      setIsFinished(true);
      setCurrentWord(null);
    }
  };

  const resetProgress = () => {
    if (confirm('Are you sure you want to reset all vocabulary progress?')) {
      setSrsData({});
      localStorage.removeItem('csme_vocab_srs');
      window.location.reload();
    }
  };

  if (isFinished) {
    return (
      <div className="text-center py-12 space-y-6">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-100">
          <Check size={40} />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-display font-bold text-slate-900">All caught up!</h2>
          <p className="text-slate-500">You've reviewed all your due words for today.</p>
        </div>
        <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Learned</p>
            <p className="text-xl font-bold text-slate-900">{stats.learned} / {VOCABULARY_LIST.length}</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Next Due</p>
            <p className="text-xl font-bold text-slate-900">Tomorrow</p>
          </div>
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="btn-primary px-8 py-3 rounded-xl"
        >
          Back to Study Guide
        </button>
        <div className="pt-8">
          <button 
            onClick={resetProgress}
            className="text-xs font-bold text-slate-400 hover:text-rose-600 transition-colors uppercase tracking-widest"
          >
            Reset All Progress
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
            <Brain size={20} />
          </div>
          <div>
            <h2 className="font-display font-bold text-slate-900">Spaced Repetition</h2>
            <p className="text-xs text-slate-500">Vocabulary Flashcards</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Queue</p>
            <p className="text-sm font-bold text-indigo-600">{reviewQueue.length} left</p>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-slate-100 flex items-center justify-center relative">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="24"
                cy="24"
                r="20"
                fill="transparent"
                stroke="currentColor"
                strokeWidth="4"
                className="text-indigo-600"
                strokeDasharray={125.6}
                strokeDashoffset={125.6 * (1 - (VOCABULARY_LIST.length - reviewQueue.length) / VOCABULARY_LIST.length)}
              />
            </svg>
            <span className="absolute text-[10px] font-bold">{Math.round(((VOCABULARY_LIST.length - reviewQueue.length) / VOCABULARY_LIST.length) * 100)}%</span>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {currentWord && (
          <motion.div
            key={currentWord.id}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            className="relative perspective-1000"
          >
            <div 
              className={cn(
                "w-full min-h-[350px] bg-white rounded-[2.5rem] shadow-2xl shadow-indigo-100/50 border border-slate-100 p-8 md:p-12 flex flex-col items-center justify-center text-center transition-all duration-500 cursor-pointer group relative overflow-hidden",
                showDefinition ? "bg-indigo-50/30 border-indigo-100" : "hover:border-indigo-200"
              )}
              onClick={() => !showDefinition && setShowDefinition(true)}
            >
              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-20" />
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-50 rounded-full blur-3xl opacity-50" />
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-50 rounded-full blur-3xl opacity-50" />

              {!showDefinition ? (
                <div className="space-y-6">
                  <span className="px-4 py-1.5 bg-indigo-100 text-indigo-600 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    Word to Review
                  </span>
                  <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight">
                    {currentWord.word}
                  </h3>
                  <p className="text-slate-400 text-sm animate-pulse">Click to reveal definition</p>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full space-y-8"
                >
                  <div className="space-y-2">
                    <h3 className="text-3xl font-display font-bold text-indigo-600">
                      {currentWord.word}
                    </h3>
                    <div className="h-1 w-12 bg-indigo-200 mx-auto rounded-full" />
                  </div>

                  <div className="space-y-4">
                    <p className="text-xl text-slate-700 font-medium leading-relaxed">
                      {currentWord.definition}
                    </p>
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 italic text-slate-600 text-sm">
                      "{currentWord.example}"
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-left">
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                        <Check size={10} className="text-emerald-500" /> Synonyms
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {currentWord.synonyms.map(s => (
                          <span key={s} className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-md text-[10px] font-medium">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                        <X size={10} className="text-rose-500" /> Antonyms
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {currentWord.antonyms.map(a => (
                          <span key={a} className="px-2 py-0.5 bg-rose-50 text-rose-700 rounded-md text-[10px] font-medium">
                            {a}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showDefinition && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">How well did you know this?</p>
              <div className="flex justify-center gap-3">
                {[
                  { q: 1, label: 'Forgot', color: 'bg-rose-100 text-rose-600 hover:bg-rose-600 hover:text-white' },
                  { q: 3, label: 'Hard', color: 'bg-amber-100 text-amber-600 hover:bg-amber-600 hover:text-white' },
                  { q: 4, label: 'Good', color: 'bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white' },
                  { q: 5, label: 'Easy', color: 'bg-emerald-100 text-emerald-600 hover:bg-emerald-600 hover:text-white' },
                ].map((btn) => (
                  <button
                    key={btn.q}
                    onClick={() => handleReview(btn.q)}
                    className={cn(
                      "px-6 py-3 rounded-2xl font-bold text-sm transition-all shadow-sm active:scale-95",
                      btn.color
                    )}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100 flex items-start gap-4">
        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm shrink-0">
          <Info size={20} />
        </div>
        <div className="space-y-1">
          <h4 className="font-bold text-indigo-900 text-sm">Spaced Repetition System (SRS)</h4>
          <p className="text-xs text-indigo-700/70 leading-relaxed">
            Our algorithm schedules reviews based on your performance. Words you find easy will appear less frequently, while difficult words will be shown more often to reinforce memorization.
          </p>
        </div>
      </div>
    </div>
  );
};
