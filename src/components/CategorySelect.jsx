const CATEGORY_ICONS = {
  klasyczne: '🎭',
  hardcorowe: '🔥',
  dla_par: '💑',
  erotyczne: '💋',
};

const CATEGORY_COLORS = {
  klasyczne: 'from-purple-600/30 to-blue-600/30 border-purple-500/30',
  hardcorowe: 'from-red-600/30 to-orange-600/30 border-red-500/30',
  dla_par: 'from-pink-600/30 to-rose-600/30 border-pink-500/30',
  erotyczne: 'from-fuchsia-600/30 to-pink-600/30 border-fuchsia-500/30',
};

const CATEGORY_LABELS = {
  klasyczne: 'Klasyczne',
  hardcorowe: 'Hardcorowe',
  dla_par: 'Dla Par',
  erotyczne: 'Erotyczne',
};

export default function CategorySelect({ categories, onSelect }) {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-4 safe-top safe-bottom">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-pink-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-fuchsia-600/5 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <div className="relative z-10 text-center mb-8 animate-fade-in">
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-2">
          <span className="text-gradient-truth">Prawda</span>
          <span className="text-white/80 mx-2">czy</span>
          <span className="text-gradient-dare">Wyzwanie</span>
        </h1>
        <p className="text-white/40 text-sm tracking-widest uppercase">Wybierz kategorię</p>
      </div>

      {/* Categories */}
      <div className="relative z-10 w-full max-w-sm flex flex-col gap-3">
        {categories.map((cat, idx) => (
          <button
            key={cat}
            onClick={() => {
              if (navigator.vibrate) navigator.vibrate(15);
              onSelect(cat);
            }}
            className={`cat-card w-full p-5 rounded-2xl bg-gradient-to-r ${CATEGORY_COLORS[cat] || 'from-white/5 to-white/5 border-white/10'} border glass text-left flex items-center gap-4 animate-slide-up active:scale-[0.97] transition-all duration-200`}
            style={{ animationDelay: `${idx * 80}ms` }}
          >
            <span className="text-3xl">{CATEGORY_ICONS[cat] || '🎯'}</span>
            <div>
              <div className="text-white font-bold text-lg">
                {CATEGORY_LABELS[cat] || cat}
              </div>
              <div className="text-white/40 text-xs uppercase tracking-wider">
                {cat}
              </div>
            </div>
            <div className="ml-auto text-white/20 text-xl">→</div>
          </button>
        ))}

        {/* MIX button */}
        <button
          onClick={() => {
            if (navigator.vibrate) navigator.vibrate(15);
            onSelect('mix');
          }}
          className="cat-card w-full p-5 rounded-2xl bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border border-yellow-500/30 glass text-left flex items-center gap-4 animate-slide-up active:scale-[0.97] transition-all duration-200"
          style={{ animationDelay: `${categories.length * 80}ms` }}
        >
          <span className="text-3xl">🎲</span>
          <div>
            <div className="text-white font-bold text-lg">MIX</div>
            <div className="text-white/40 text-xs uppercase tracking-wider">
              Losowanie ze wszystkich kategorii
            </div>
          </div>
          <div className="ml-auto text-yellow-400/60 text-xl font-black">⚡</div>
        </button>
      </div>

      {/* Footer */}
      <div className="relative z-10 mt-8 text-white/20 text-xs">
        v1.0 • {categories.length + 1} kategorii
      </div>
    </div>
  );
}
