import { useEffect } from "react";
import TourPhoto from "./TourPhoto";

export default function LightboxModal({
  lightbox,
  onClose,
  onStep,
  onSelectIndex,
}) {
  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox, onClose, onStep]);

  const activePhoto = lightbox
    ? lightbox.photos[lightbox.index] || lightbox.photos[0]
    : null;
  if (!lightbox || !activePhoto) return null;

  const gridCols =
    lightbox.photos.length >= 6
      ? "grid-cols-4 sm:grid-cols-7"
      : lightbox.photos.length === 4
        ? "grid-cols-4"
        : "grid-cols-3";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B132B]/80 p-3 backdrop-blur-xs transition-opacity duration-200 sm:p-4"
      onClick={onClose}
    >
      <div
        className="modal-enter max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#1F4068] bg-[#162447]/95 p-5 text-[#F8FAFC] shadow-2xl backdrop-blur-md sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col justify-between gap-3 border-b border-[#1F4068] pb-4 sm:flex-row sm:items-start sm:gap-4">
          <div className="min-w-0">
            <p className="font-vcr text-xs font-semibold tracking-wider text-[#F7B801] uppercase">
              {lightbox.subtitle}
            </p>
            <h3 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
              {lightbox.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="font-vcr shrink-0 cursor-pointer self-start rounded-xl border border-[#1F4068] bg-[#0B132B]/85 px-3 py-1.5 text-xs font-semibold text-[#F8FAFC] transition hover:border-[#FF6B35] hover:text-[#FF6B35]"
          >
            ESC / Close
          </button>
        </div>

        <div className="relative mt-5 overflow-hidden rounded-2xl border border-[#1F4068] bg-[#0B132B]/85">
          <TourPhoto
            src={activePhoto.src}
            alt={activePhoto.caption || lightbox.title}
            className="max-h-[45dvh] w-full object-contain sm:max-h-[54vh]"
          />
          {lightbox.photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onStep(-1)}
                className="font-vcr absolute top-1/2 left-2.5 -translate-y-1/2 cursor-pointer rounded-full border border-[#1F4068] bg-[#0B132B]/90 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:border-[#FF6B35] hover:text-[#FF6B35] sm:left-3 sm:px-3.5 sm:py-2"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => onStep(1)}
                className="font-vcr absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-full border border-[#1F4068] bg-[#0B132B]/90 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:border-[#FF6B35] hover:text-[#FF6B35] sm:right-3 sm:px-3.5 sm:py-2"
              >
                Next
              </button>
            </>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
          <p className="font-semibold text-[#F7B801]">{activePhoto.caption}</p>
          <span className="font-vcr rounded-full bg-[#0B132B]/85 px-3 py-1 font-semibold text-[#F8FAFC]">
            Photo {lightbox.index + 1} of {lightbox.photos.length}
          </span>
        </div>

        {lightbox.photos.length > 1 && (
          <div className={`mt-3 grid gap-2 sm:gap-2.5 ${gridCols}`}>
            {lightbox.photos.map((photo, idx) => (
              <button
                key={photo.src + idx}
                type="button"
                onClick={() => onSelectIndex(idx)}
                className={`h-14 cursor-pointer overflow-hidden rounded-xl border transition-all duration-200 sm:h-16 ${idx === lightbox.index ? "border-[#FF6B35] ring-2 ring-[#F7B801]/60" : "border-[#1F4068] opacity-75 hover:opacity-100"}`}
              >
                <TourPhoto
                  src={photo.src}
                  alt={photo.caption}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        <div className="mt-5 grid gap-3 rounded-2xl border border-[#1F4068] bg-[#0B132B]/75 p-4 text-sm backdrop-blur-md sm:grid-cols-2">
          <div>
            <p className="font-vcr text-[11px] font-semibold tracking-wider text-[#CBD5E1]/75 uppercase">
              Overview / Details
            </p>
            <p className="mt-1 leading-relaxed text-[#F8FAFC]/90">
              {lightbox.summary}
            </p>
          </div>
          <div>
            <p className="font-vcr text-[11px] font-semibold tracking-wider text-[#F7B801] uppercase">
              Reflection / Takeaway
            </p>
            <p className="mt-1 leading-relaxed text-[#F8FAFC]/90">
              {lightbox.reflection}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
