import { useEffect, useRef, useState } from "react";
import TourPhoto from "../components/TourPhoto";
import { DAY_FILTERS } from "../data/tourStops";

export default function TimelineSection({
  stops,
  allStopsCount,
  activeDay,
  onSelectDay,
  cardPhotoMap,
  onSelectPhoto,
  onOpenLightbox,
}) {
  const barRef = useRef(null);
  const btnRefs = useRef({});
  const [thumb, setThumb] = useState({ left: 0, width: 0, opacity: 0 });

  useEffect(() => {
    const update = () => {
      const bar = barRef.current;
      const btn = btnRefs.current[String(activeDay)];
      if (!bar || !btn) return;
      const b = bar.getBoundingClientRect();
      const r = btn.getBoundingClientRect();
      setThumb({ left: r.left - b.left, width: r.width, opacity: 1 });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [activeDay]);

  return (
    <section
      key={`stops-${activeDay}`}
      id="stops"
      className="section-enter space-y-6 sm:space-y-7"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#1F4068] pb-5 md:flex-row md:items-end">
        <div>
          <p className="font-vcr text-xs font-semibold tracking-[0.14em] text-[#F7B801] uppercase">
            3-Day Itinerary • Nov 25–27, 2026
          </p>
          <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Cebu Tour Timeline
          </h2>
          <p className="mt-1 text-sm text-[#CBD5E1]">
            Filter by day or tap any thumbnail to switch frames.
          </p>
        </div>

        <div
          ref={barRef}
          className="relative flex flex-nowrap items-center gap-2 overflow-x-auto rounded-full border border-[#1F4068]/80 bg-[#0B132B]/65 p-1.5 backdrop-blur-md"
        >
          <span
            aria-hidden="true"
            className="filter-thumb pointer-events-none absolute top-1.5 bottom-1.5 left-0 rounded-full border border-[#FF6B35] bg-[#FF6B35] shadow-md shadow-[#FF6B35]/30"
            style={{
              width: `${thumb.width}px`,
              transform: `translateX(${thumb.left}px)`,
              opacity: thumb.opacity,
            }}
          />
          {DAY_FILTERS.map((f) => {
            const selected = activeDay === f.id;
            const count =
              f.id === "All"
                ? allStopsCount
                : stops.filter((s) => s.day === f.id).length;
            return (
              <button
                key={String(f.id)}
                ref={(el) => {
                  btnRefs.current[String(f.id)] = el;
                }}
                type="button"
                onClick={() => onSelectDay(f.id)}
                className={`relative z-10 inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-300 ease-out active:scale-95 sm:text-sm ${selected ? "text-white" : "text-[#CBD5E1] hover:text-white"}`}
              >
                <span>{f.label}</span>
                <span
                  className={`font-vcr rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums transition-colors duration-300 ${selected ? "bg-[#0B132B]/35 text-white" : "bg-[#162447]/90 text-[#CBD5E1]"}`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {stops.map((stop, idx) => {
          const selectedIdx = cardPhotoMap[stop.id] ?? 0;
          const activePhoto = stop.photos[selectedIdx] || stop.photos[0];
          return (
            <article
              key={stop.id}
              style={{ animationDelay: `${idx * 65}ms` }}
              className="card-enter group flex flex-col overflow-hidden rounded-3xl border border-[#1F4068] bg-[#162447]/70 shadow-[0_14px_32px_-18px_rgba(11,19,43,0.9)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#FF6B35]"
            >
              <div
                onClick={() => onOpenLightbox(stop, selectedIdx)}
                className="relative h-48 w-full cursor-pointer overflow-hidden bg-[#0B132B]/80 sm:h-56"
              >
                <TourPhoto
                  src={activePhoto.src}
                  alt={`${stop.title} — ${activePhoto.caption}`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="font-vcr rounded-full bg-[#0B132B]/90 px-2.5 py-1 text-[11px] font-semibold text-[#F7B801]">
                    {stop.code}
                  </span>
                  <span className="rounded-full bg-[#1F4068]/95 px-2.5 py-1 text-[11px] font-medium text-[#F8FAFC]">
                    {stop.session}
                  </span>
                </div>
                <span className="font-vcr absolute right-3 bottom-3 rounded-full bg-[#0B132B]/90 px-2.5 py-1 text-[11px] font-semibold text-[#F8FAFC]">
                  {selectedIdx + 1} / {stop.photos.length}
                </span>
              </div>

              <div
                className={`grid gap-2 border-y border-[#1F4068] bg-[#0B132B]/75 p-2.5 backdrop-blur-md ${stop.photos.length === 4 ? "grid-cols-4" : "grid-cols-3"}`}
              >
                {stop.photos.map((photo, thumbIdx) => (
                  <button
                    key={photo.src + thumbIdx}
                    type="button"
                    onClick={() => onSelectPhoto(stop.id, thumbIdx)}
                    className={`h-14 cursor-pointer overflow-hidden rounded-xl border transition-all duration-200 ${thumbIdx === selectedIdx ? "border-[#FF6B35] ring-2 ring-[#F7B801]/60" : "border-[#1F4068] opacity-75 hover:opacity-100"}`}
                  >
                    <TourPhoto
                      src={photo.src}
                      alt={photo.caption}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="font-vcr text-xs text-[#CBD5E1]/75">
                    {stop.schedule}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {stop.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#F7B801]">
                    {activePhoto.caption}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                    {stop.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(stop, selectedIdx)}
                  className="mt-5 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-xl bg-[#FF6B35] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#F7B801] hover:text-[#0B132B] active:scale-[0.98]"
                >
                  Open Gallery & Reflection
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
