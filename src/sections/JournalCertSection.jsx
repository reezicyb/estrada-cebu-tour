import { useRef } from "react";
import TourPhoto from "../components/TourPhoto";

export default function JournalCertSection({
  journal,
  certificate,
  photoIdx,
  onSelectPhotoIdx,
  onOpenJournal,
  onOpenCertificate,
}) {
  const stripRef = useRef(null);
  const activePhoto = journal.photos[photoIdx] || journal.photos[0];

  const scrollStrip = (dir) => {
    stripRef.current?.scrollBy({ left: dir * 180, behavior: "smooth" });
  };

  return (
    <section
      key="journal-certificate"
      id="journal-certificate"
      className="section-enter space-y-6 sm:space-y-7"
    >
      <div className="border-b border-[#1F4068] pb-5">
        <p className="font-vcr text-xs font-semibold tracking-[0.14em] text-[#F7B801] uppercase">
          Field Records & Credentials
        </p>
        <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Tour Journal Book & Certificate
        </h2>
        <p className="mt-1 text-sm text-[#CBD5E1]">
          Highlights from our documented tour journal book and our official tour
          certificate.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-7">
        <article className="card-enter flex flex-col justify-between overflow-hidden rounded-3xl border border-[#1F4068] bg-[#162447]/70 p-5 shadow-[0_14px_32px_-18px_rgba(11,19,43,0.9)] backdrop-blur-md sm:p-7">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-[#1F4068] px-3 py-1 text-xs font-semibold text-[#F8FAFC]">
                Journal Book
              </span>
              <span className="font-vcr text-xs text-[#CBD5E1]">
                Page View {photoIdx + 1} / {journal.photos.length}
              </span>
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                {journal.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#CBD5E1]">
                {journal.summary}
              </p>
            </div>

            <div
              onClick={() => onOpenJournal(photoIdx)}
              className="h-48 w-full cursor-pointer overflow-hidden rounded-2xl border border-[#1F4068] bg-[#0B132B]/80 sm:h-56"
            >
              <TourPhoto
                src={activePhoto.src}
                alt={activePhoto.caption}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Modernized thumbnail strip (no white scrollbar) */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollStrip(-1)}
                aria-label="Scroll pages left"
                className="flex h-14 w-7 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#1F4068] bg-[#0B132B]/80 text-xs text-[#CBD5E1] transition hover:border-[#FF6B35] hover:text-white"
              >
                ‹
              </button>

              <div
                ref={stripRef}
                className="no-scrollbar flex flex-1 gap-2 overflow-x-auto py-0.5"
              >
                {journal.photos.map((photo, idx) => (
                  <button
                    key={photo.src + idx}
                    type="button"
                    onClick={() => onSelectPhotoIdx(idx)}
                    title={photo.label || photo.caption}
                    className={`h-14 w-16 shrink-0 cursor-pointer overflow-hidden rounded-xl border transition-all duration-200 ${
                      photoIdx === idx
                        ? "border-[#FF6B35] ring-2 ring-[#F7B801]/70"
                        : "border-[#1F4068] opacity-70 hover:opacity-100"
                    }`}
                  >
                    <TourPhoto
                      src={photo.src}
                      alt={photo.caption}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollStrip(1)}
                aria-label="Scroll pages right"
                className="flex h-14 w-7 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#1F4068] bg-[#0B132B]/80 text-xs text-[#CBD5E1] transition hover:border-[#FF6B35] hover:text-white"
              >
                ›
              </button>
            </div>

            <p className="text-xs font-semibold text-[#F7B801]">
              {activePhoto.caption}
            </p>

            <ul className="space-y-1.5 text-xs text-[#CBD5E1]">
              {journal.highlights.map((point) => (
                <li key={point}>• {point}</li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onOpenJournal(photoIdx)}
            className="mt-6 min-h-[44px] w-full cursor-pointer rounded-xl border border-[#1F4068] bg-[#0B132B]/85 py-2.5 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-all duration-200 hover:border-[#FF6B35] hover:bg-[#FF6B35] hover:text-white active:scale-[0.98]"
          >
            Inspect Journal Pages
          </button>
        </article>

        <article
          style={{ animationDelay: "80ms" }}
          className="card-enter flex flex-col justify-between overflow-hidden rounded-3xl border border-[#1F4068] bg-[#162447]/70 p-5 shadow-[0_14px_32px_-18px_rgba(11,19,43,0.9)] backdrop-blur-md sm:p-7"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-[#FF6B35]/25 px-3 py-1 text-xs font-semibold text-[#F7B801]">
                Official Certificate
              </span>
              <span className="font-vcr text-xs text-[#CBD5E1]">
                {certificate.term}
              </span>
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                {certificate.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#CBD5E1]">
                {certificate.notes}
              </p>
            </div>

            <div
              onClick={onOpenCertificate}
              className="h-48 w-full cursor-pointer overflow-hidden rounded-2xl border border-[#1F4068] bg-[#0B132B]/80 sm:h-56"
            >
              <TourPhoto
                src={certificate.image}
                alt={certificate.title}
                className="h-full w-full object-cover"
              />
            </div>

            <dl className="grid gap-2.5 rounded-2xl border border-[#1F4068] bg-[#0B132B]/75 p-4 text-xs backdrop-blur-md sm:grid-cols-2">
              <div>
                <dt className="font-vcr font-semibold text-[#CBD5E1]/75 uppercase">
                  Recipient
                </dt>
                <dd className="mt-0.5 font-bold text-white">
                  {certificate.recipient}
                </dd>
              </div>
              <div>
                <dt className="font-vcr font-semibold text-[#CBD5E1]/75 uppercase">
                  Program & Block
                </dt>
                <dd className="mt-0.5 font-bold text-white">
                  {certificate.program}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-vcr font-semibold text-[#CBD5E1]/75 uppercase">
                  Tour Program
                </dt>
                <dd className="mt-0.5 font-semibold text-[#F7B801]">
                  {certificate.event}
                </dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            onClick={onOpenCertificate}
            className="mt-6 min-h-[44px] w-full cursor-pointer rounded-xl bg-[#FF6B35] py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#F7B801] hover:text-[#0B132B] active:scale-[0.98]"
          >
            View Full Certificate
          </button>
        </article>
      </div>
    </section>
  );
}
