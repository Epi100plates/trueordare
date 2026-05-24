const CATEGORY_LABELS = {
  klasyczne: 'Klasyczne',
  hardcorowe: 'Hardcorowe',
  dla_par: 'Dla Par',
  erotyczne: 'Erotyczne',
  mix: 'MIX',
};

export default function Navbar({
  onBack,
  challengeCount,
  category,
  hardcoreMode,
  onToggleHardcore,
}) {
  const handleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div className="absolute top-0 left-0 right-0 z-40 safe-top">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Back button */}
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-white/10 active:scale-90 transition-all duration-200"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        {/* Center info */}
        <div className="flex items-center gap-2">
          <span className="text-white/50 text-xs tracking-wider uppercase">
            {CATEGORY_LABELS[category] || category}
          </span>
          <span className="text-white/20">•</span>
          <span className="text-white/50 text-xs">
            {challengeCount} 🔥
          </span>
        </div>

        {/* Right buttons */}
        <div className="flex items-center gap-2">
          {/* Fullscreen */}
          <button
            onClick={handleFullscreen}
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:bg-white/10 active:scale-90 transition-all duration-200"
            title="Pełny ekran"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 3 21 3 21 9" />
              <polyline points="9 21 3 21 3 15" />
              <line x1="21" y1="3" x2="14" y2="10" />
              <line x1="3" y1="21" x2="10" y2="14" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
