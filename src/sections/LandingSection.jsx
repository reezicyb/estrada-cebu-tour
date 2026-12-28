export default function LandingSection({ landing, onNavigate }) {
  return (
    <section
      key="landing"
      id="about-tour"
      className="section-enter flex min-h-[calc(100dvh-11rem)] flex-col justify-center py-4 sm:min-h-[calc(100dvh-12rem)] sm:py-10"
    >
      <div className="max-w-4xl space-y-5 drop-shadow-[0_4px_24px_rgba(11,19,43,0.92)] sm:space-y-6">
        <p className="font-vcr text-[11px] font-semibold tracking-[0.16em] text-[#F7B801] uppercase sm:text-sm sm:tracking-[0.2em]">
          {landing.eyebrow}
        </p>
        <h2 className="font-display text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
          {landing.headline}
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-[#F8FAFC]/90 sm:text-lg lg:text-xl">
          {landing.description}
        </p>
        <div className="flex flex-col gap-2 pt-1 font-vcr text-xs text-[#CBD5E1] sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2 sm:text-sm">
          {landing.highlights.map((item) => (
            <span key={item} className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B35]" />
              <span>{item}</span>
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-3 text-xs font-semibold sm:pt-4 sm:text-sm">
          <button
            type="button"
            onClick={() => onNavigate("stops")}
            className="font-vcr cursor-pointer text-[#F7B801] underline decoration-[#F7B801]/70 underline-offset-8 transition-colors duration-200 hover:text-[#FF6B35] hover:decoration-[#FF6B35]"
          >
            Explore Tour Timeline →
          </button>
          <button
            type="button"
            onClick={() => onNavigate("profile")}
            className="cursor-pointer text-[#F8FAFC] transition-colors duration-200 hover:text-[#FF6B35]"
          >
            Student Profile
          </button>
          <button
            type="button"
            onClick={() => onNavigate("journal-certificate")}
            className="cursor-pointer text-[#F8FAFC] transition-colors duration-200 hover:text-[#FF6B35]"
          >
            Journal & Certificate
          </button>
        </div>
      </div>
    </section>
  );
}
