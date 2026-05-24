import { useState } from 'react';

export default function GameScreen({
  selectedCategory,
  onSelectType,
  challengeCount,
  hardcoreMode,
  onToggleHardcore,
}) {
  const [flashTruth, setFlashTruth] = useState(false);
  const [flashDare, setFlashDare] = useState(false);

  const handleTruth = () => {
    setFlashTruth(true);
    setTimeout(() => setFlashTruth(false), 200);
    onSelectType('prawda');
  };

  const handleDare = () => {
    setFlashDare(true);
    setTimeout(() => setFlashDare(false), 200);
    onSelectType('wyzwanie');
  };

  return (
    <div className="h-full w-full flex flex-col">
      {/* Background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-pink-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* TOP HALF - TRUTH */}
      <button
        onClick={handleTruth}
        className={`relative flex-1 w-full flex items-center justify-center overflow-hidden transition-all duration-200 ${
          flashTruth ? 'bg-purple-900/40' : 'bg-purple-950/20'
        }`}
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-purple-600/20 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f1a]/50 to-transparent" />

        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-purple-500/10 rounded-full blur-2xl neon-truth" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center gap-2 px-4">
          <div className="text-[clamp(2.5rem,12vw,5rem)] mb-1 drop-shadow-lg">💜</div>
          <span className="text-[clamp(2rem,9vw,3.5rem)] font-black tracking-tighter leading-none text-gradient-truth drop-shadow-lg text-center">
            PRAWDA
          </span>
          <span className="text-white/30 text-[clamp(0.6rem,2vw,0.75rem)] tracking-[0.3em] uppercase">
            Kliknij, aby losować
          </span>
        </div>

        {/* Ripple on tap - decorative lines */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-purple-400/40 animate-bounce" />
          <div className="w-1.5 h-1.5 rounded-full bg-purple-400/40 animate-bounce" style={{ animationDelay: '0.15s' }} />
          <div className="w-1.5 h-1.5 rounded-full bg-purple-400/40 animate-bounce" style={{ animationDelay: '0.3s' }} />
        </div>
      </button>

      {/* Divider */}
      <div className="relative h-px">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-pink-500/50 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#0f0f1a] border border-pink-500/30 flex items-center justify-center">
          <span className="text-pink-400/60 text-sm">VS</span>
        </div>
      </div>

      {/* BOTTOM HALF - DARE */}
      <button
        onClick={handleDare}
        className={`relative flex-1 w-full flex items-center justify-center overflow-hidden transition-all duration-200 ${
          flashDare ? 'bg-pink-900/40' : 'bg-pink-950/20'
        }`}
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-pink-600/20 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f1a]/50 to-transparent" />

        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-pink-500/10 rounded-full blur-2xl neon-dare" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center gap-2 px-4">
          <div className="text-[clamp(2.5rem,12vw,5rem)] mb-1 drop-shadow-lg">🔥</div>
          <span className="text-[clamp(2rem,9vw,3.5rem)] font-black tracking-tighter leading-none text-gradient-dare drop-shadow-lg text-center">
            WYZWANIE
          </span>
          <span className="text-white/30 text-[clamp(0.6rem,2vw,0.75rem)] tracking-[0.3em] uppercase">
            Kliknij, aby losować
          </span>
        </div>

        {/* Ripple on tap */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-pink-400/40 animate-bounce" style={{ animationDelay: '0.3s' }} />
          <div className="w-1.5 h-1.5 rounded-full bg-pink-400/40 animate-bounce" style={{ animationDelay: '0.15s' }} />
          <div className="w-1.5 h-1.5 rounded-full bg-pink-400/40 animate-bounce" />
        </div>
      </button>
    </div>
  );
}
