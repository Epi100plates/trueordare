import { useEffect, useState } from 'react';

const CATEGORY_LABELS = {
  klasyczne: 'Klasyczne',
  hardcorowe: 'Hardcorowe',
  dla_par: 'Dla Par',
  erotyczne: 'Erotyczne',
  mix: 'MIX',
};

const TYPE_LABELS = {
  prawda: 'PRAWDA',
  wyzwanie: 'WYZWANIE',
};

export default function QuestionModal({ question, onClose, onReroll, challengeCount }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));

    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const isTruth = question.type === 'prawda';

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center transition-all duration-300 ${
        visible ? 'bg-black/60 backdrop-blur-sm' : 'bg-black/0'
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full max-w-lg mx-0 sm:mx-4 transition-all duration-500 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-full sm:translate-y-8 opacity-0'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        {/* Card */}
        <div className={`relative rounded-t-3xl sm:rounded-3xl overflow-hidden ${
          isTruth
            ? 'bg-gradient-to-br from-purple-900/90 to-indigo-900/90'
            : 'bg-gradient-to-br from-pink-900/90 to-rose-900/90'
        } border-t sm:border border-white/10`}>
          {/* Top bar */}
          <div className="flex items-center justify-between px-6 pt-4 pb-2">
            <div className="flex items-center gap-2">
              <span className="text-lg">{isTruth ? '💜' : '🔥'}</span>
              <span className={`text-xs font-bold tracking-widest uppercase ${
                isTruth ? 'text-purple-300' : 'text-pink-300'
              }`}>
                {TYPE_LABELS[question.type]}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-white/40 text-xs">
                #{challengeCount}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 text-white/60 text-xs font-medium">
                {CATEGORY_LABELS[question.category] || question.category}
              </span>
            </div>
          </div>

          {/* Question */}
          <div className="px-6 py-6 sm:py-8 min-h-[160px] sm:min-h-[200px] flex items-center justify-center">
            <p className="text-white text-xl sm:text-2xl font-semibold leading-relaxed text-center animate-scale-in">
              "{question.text}"
            </p>
          </div>

          {/* Glow bar */}
          <div className={`h-1 w-full ${isTruth ? 'bg-gradient-to-r from-purple-500 to-indigo-500' : 'bg-gradient-to-r from-pink-500 to-rose-500'}`} />

          {/* Actions */}
          <div className="p-4 sm:p-6 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 active:scale-95 text-white/70 font-medium transition-all duration-200 text-sm"
            >
              Zamknij
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onReroll();
              }}
              className={`flex-[2] py-3.5 rounded-2xl font-semibold active:scale-95 transition-all duration-200 text-sm ${
                isTruth
                  ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/25'
                  : 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/25'
              }`}
            >
              🎲 LOSUJ PONOWNIE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
