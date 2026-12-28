const NAV_ITEMS = [
  { id: "landing", label: "About Tour" },
  { id: "profile", label: "Profile" },
  { id: "stops", label: "Timeline" },
  { id: "journal-certificate", label: "Journal & Certificate" },
  { id: "arcade", label: "Arcade" },
];

export default function Header({ academicTerm, activeSection, onNavigate }) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#1F4068] bg-[#162447]/85 text-[#F8FAFC] shadow-lg backdrop-blur-md">
      <div className="h-1 w-full bg-gradient-to-r from-[#1F4068] via-[#FF6B35] to-[#F7B801]" />
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:gap-4 sm:px-8 sm:py-4">
        <button
          type="button"
          onClick={() => onNavigate("landing")}
          className="min-w-0 cursor-pointer text-left"
        >
          <p className="font-vcr truncate text-[10px] font-semibold tracking-[0.16em] text-[#F7B801] uppercase sm:text-[11px] sm:tracking-[0.18em]">
            Cebu Tour • {academicTerm}
          </p>
          <h1 className="font-display truncate text-xl font-bold tracking-tight text-white sm:text-3xl">
            Student Portfolio
          </h1>
        </button>

        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs font-semibold text-[#CBD5E1] sm:gap-5 sm:text-sm"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative cursor-pointer py-1.5 transition-colors duration-200 hover:text-[#FF6B35] ${isActive ? "text-[#F7B801]" : ""}`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-0.5 left-0 h-0.5 origin-center rounded-full bg-[#FF6B35] transition-transform duration-300 ease-out ${isActive ? "scale-x-100" : "scale-x-0"}`}
                />
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
