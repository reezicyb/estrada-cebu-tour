export default function Footer({ profile }) {
  return (
    <footer className="relative z-10 border-t border-[#1F4068] bg-[#162447]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-4 py-5 text-xs text-[#CBD5E1] sm:flex-row sm:items-center sm:gap-3 sm:px-8 sm:py-6">
        <p className="leading-relaxed">
          <span className="font-bold text-white">{profile.name}</span> -{" "}
          {profile.course} ({profile.block}) • {profile.hometown}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="font-vcr text-[#CBD5E1] transition hover:text-[#FF6B35]"
          >
            GitHub {profile.githubHandle} ↗
          </a>
          <p className="font-vcr shrink-0 text-[#F7B801]">
            Cebu Tour • Student Portfolio
          </p>
        </div>
      </div>
    </footer>
  );
}
