export function HeroWordmarkBackdrop() {
  return (
    <div
      className="relative flex w-[92vw] max-w-[1240px] select-none flex-col items-center justify-center px-3 py-6 sm:px-6 lg:py-8"
      aria-hidden="true"
    >
      {/* Subtle Ambient Crimson Backlight Halo */}
      <div
        className="pointer-events-none absolute inset-x-[12%] inset-y-[8%] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse 64% 56% at 50% 50%, rgba(255, 30, 39, 0.24) 0%, rgba(255, 30, 39, 0.08) 46%, rgba(5, 5, 7, 0) 76%)",
        }}
      />

      {/* Minimal Architectural Baseline Framing */}
      <div className="pointer-events-none relative flex w-full flex-col items-center justify-center">
        <svg
          viewBox="0 0 1200 320"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="saxnu-hairline" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="22%" stopColor="rgba(255,255,255,0.16)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.22)" />
              <stop offset="78%" stopColor="rgba(255,255,255,0.16)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
          </defs>
          <path
            className="hud-draw-line"
            d="M40 16 L1160 16"
            stroke="url(#saxnu-hairline)"
            strokeWidth="1"
            fill="none"
          />
          <path
            className="hud-draw-line"
            d="M40 304 L1160 304"
            stroke="url(#saxnu-hairline)"
            strokeWidth="1"
            fill="none"
          />
        </svg>

        {/* Clean 3-Layer Reckoner Architectural Monolith */}
        <div className="hero-monolith-stack relative grid place-items-center py-4 lg:py-6">
          <span className="hero-monolith-text hero-monolith-glow">SAXNU</span>
          <span className="hero-monolith-text hero-monolith-metal">SAXNU</span>
          <span className="hero-monolith-text hero-monolith-rim">SAXNU</span>
        </div>
      </div>
    </div>
  );
}
