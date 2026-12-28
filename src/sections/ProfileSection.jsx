import TourPhoto from "../components/TourPhoto";

export default function ProfileSection({
  profile,
  stopsCount,
  totalStopPhotos,
  journalPagesCount,
}) {
  return (
    <section
      key="profile"
      id="profile"
      className="section-enter overflow-hidden rounded-3xl border border-[#1F4068] bg-[#162447]/70 shadow-[0_18px_40px_-20px_rgba(11,19,43,0.9)] backdrop-blur-md"
    >
      <div className="grid gap-7 p-5 sm:gap-8 sm:p-8 lg:grid-cols-[290px_1fr] lg:items-stretch">
        <div className="mx-auto flex w-full max-w-[300px] lg:mx-0 lg:max-w-none">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#1F4068] bg-[#0B132B]/70 lg:aspect-auto lg:min-h-full">
            <TourPhoto
              src={profile.photo}
              alt={profile.name}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-between divide-y divide-[#1F4068]">
          <div className="flex flex-col gap-3 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="font-vcr text-xs font-semibold tracking-[0.14em] text-[#FF6B35] uppercase">
                {profile.role}
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                {profile.name}
              </h2>
            </div>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="font-vcr inline-flex shrink-0 items-center gap-2 rounded-full border border-[#1F4068] bg-[#0B132B]/80 px-4 py-2 text-xs font-semibold text-[#F7B801] transition-all duration-200 hover:border-[#FF6B35] hover:bg-[#FF6B35] hover:text-white"
            >
              <span>GitHub • {profile.githubHandle}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <dl className="grid gap-x-6 gap-y-5 py-6 sm:grid-cols-2 xl:grid-cols-3">
            <div>
              <dt className="font-vcr text-[11px] tracking-[0.12em] text-[#CBD5E1]/70 uppercase">
                Course / Program
              </dt>
              <dd className="mt-1 text-sm font-bold text-white sm:text-base">
                {profile.course}
              </dd>
            </div>
            <div>
              <dt className="font-vcr text-[11px] tracking-[0.12em] text-[#CBD5E1]/70 uppercase">
                Block
              </dt>
              <dd className="mt-1 text-sm font-bold text-white sm:text-base">
                {profile.block}
              </dd>
            </div>
            <div>
              <dt className="font-vcr text-[11px] tracking-[0.12em] text-[#CBD5E1]/70 uppercase">
                Where I Live
              </dt>
              <dd className="mt-1 text-sm font-bold text-white sm:text-base">
                {profile.hometown}
              </dd>
            </div>
            <div>
              <dt className="font-vcr text-[11px] tracking-[0.12em] text-[#CBD5E1]/70 uppercase">
                Current Base & Setup
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                {profile.currentStay}
              </dd>
            </div>
            <div>
              <dt className="font-vcr text-[11px] tracking-[0.12em] text-[#CBD5E1]/70 uppercase">
                Current Status
              </dt>
              <dd className="mt-1 text-sm font-bold text-white">
                {profile.status}
              </dd>
            </div>
            <div>
              <dt className="font-vcr text-[11px] tracking-[0.12em] text-[#CBD5E1]/70 uppercase">
                More Projects
              </dt>
              <dd className="mt-1 text-sm font-semibold">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#F7B801] underline decoration-[#F7B801]/50 underline-offset-4 transition hover:text-[#FF6B35] hover:decoration-[#FF6B35]"
                >
                  github.com/reezicyb ↗
                </a>
              </dd>
            </div>
          </dl>

          <div className="grid grid-cols-2 gap-y-4 pt-6 sm:grid-cols-4 sm:divide-x sm:divide-[#1F4068]">
            <div className="px-2 text-center sm:px-4 first:sm:pl-0">
              <p className="font-vcr text-2xl font-bold text-[#F7B801] sm:text-3xl">
                {stopsCount}
              </p>
              <p className="font-vcr mt-1 text-[11px] text-[#CBD5E1]">
                Companies Visited
              </p>
            </div>
            <div className="px-2 text-center sm:px-4">
              <p className="font-vcr text-2xl font-bold text-[#F7B801] sm:text-3xl">
                {totalStopPhotos}
              </p>
              <p className="font-vcr mt-1 text-[11px] text-[#CBD5E1]">
                Visit Photos
              </p>
            </div>
            <div className="px-2 text-center sm:px-4">
              <p className="font-vcr text-2xl font-bold text-[#F7B801] sm:text-3xl">
                {journalPagesCount} Pages
              </p>
              <p className="font-vcr mt-1 text-[11px] text-[#CBD5E1]">
                Tour Journal
              </p>
            </div>
            <div className="px-2 text-center sm:px-4 last:sm:pr-0">
              <p className="font-vcr text-2xl font-bold text-[#F7B801] sm:text-3xl">
                1 Cert
              </p>
              <p className="font-vcr mt-1 text-[11px] text-[#CBD5E1]">
                Tour Certificate
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
