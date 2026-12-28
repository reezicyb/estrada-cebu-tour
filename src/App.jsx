import { useCallback, useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import LightboxModal from "./components/LightboxModal";
import {
  BACKGROUND_IMAGE,
  STUDENT_PROFILE,
  TOUR_CERTIFICATE,
  TOUR_JOURNAL,
  TOUR_LANDING,
} from "./data/tourData";
import { TOUR_STOPS } from "./data/tourStops";
import ArcadeSection from "./sections/ArcadeSection";
import JournalCertSection from "./sections/JournalCertSection";
import LandingSection from "./sections/LandingSection";
import ProfileSection from "./sections/ProfileSection";
import TimelineSection from "./sections/TimelineSection";

export default function App() {
  const [activeSection, setActiveSection] = useState("landing");
  const [activeDay, setActiveDay] = useState("All");
  const [cardPhotoMap, setCardPhotoMap] = useState({});
  const [journalPhotoIdx, setJournalPhotoIdx] = useState(0);
  const [lightbox, setLightbox] = useState(null);

  const visibleStops =
    activeDay === "All"
      ? TOUR_STOPS
      : TOUR_STOPS.filter((s) => s.day === activeDay);
  const totalStopPhotos = TOUR_STOPS.reduce(
    (sum, s) => sum + s.photos.length,
    0,
  );

  const navigateTo = (id) => {
    setActiveSection(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openStopLightbox = (stop, idx = 0) =>
    setLightbox({
      title: stop.title,
      subtitle: `${stop.code} • ${stop.schedule} • ${stop.location}`,
      summary: stop.summary,
      reflection: stop.reflection,
      photos: stop.photos,
      index: idx,
    });

  const openJournalLightbox = (idx = journalPhotoIdx) =>
    setLightbox({
      title: TOUR_JOURNAL.title,
      subtitle: TOUR_JOURNAL.subtitle,
      summary: TOUR_JOURNAL.summary,
      reflection: TOUR_JOURNAL.highlights.join(" • "),
      photos: TOUR_JOURNAL.photos,
      index: idx,
    });

  const openCertificateLightbox = () =>
    setLightbox({
      title: TOUR_CERTIFICATE.title,
      subtitle: `${TOUR_CERTIFICATE.event} • ${TOUR_CERTIFICATE.term}`,
      summary: `${TOUR_CERTIFICATE.recipient} (${TOUR_CERTIFICATE.program})`,
      reflection: TOUR_CERTIFICATE.notes,
      photos: [
        {
          src: TOUR_CERTIFICATE.image,
          caption: `${TOUR_CERTIFICATE.title} — ${TOUR_CERTIFICATE.recipient}`,
        },
      ],
      index: 0,
    });

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const stepLightbox = useCallback((delta) => {
    setLightbox((prev) =>
      !prev || prev.photos.length <= 1
        ? prev
        : {
            ...prev,
            index:
              (prev.index + delta + prev.photos.length) % prev.photos.length,
          },
    );
  }, []);

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip bg-[#0B132B] text-[#F8FAFC] selection:bg-[#FF6B35] selection:text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <img
          src={BACKGROUND_IMAGE}
          alt=""
          className="h-full w-full scale-105 object-cover blur-[3px] brightness-75 saturate-95"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B132B]/75 via-[#0B132B]/70 to-[#0B132B]/85" />
      </div>

      <Header
        academicTerm={STUDENT_PROFILE.academicTerm}
        activeSection={activeSection}
        onNavigate={navigateTo}
      />

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-8 sm:px-8 sm:py-12">
        {activeSection === "landing" && (
          <LandingSection landing={TOUR_LANDING} onNavigate={navigateTo} />
        )}
        {activeSection === "profile" && (
          <ProfileSection
            profile={STUDENT_PROFILE}
            stopsCount={TOUR_STOPS.length}
            totalStopPhotos={totalStopPhotos}
            journalPagesCount={TOUR_JOURNAL.photos.length}
          />
        )}
        {activeSection === "stops" && (
          <TimelineSection
            stops={visibleStops}
            allStopsCount={TOUR_STOPS.length}
            activeDay={activeDay}
            onSelectDay={setActiveDay}
            cardPhotoMap={cardPhotoMap}
            onSelectPhoto={(stopId, idx) =>
              setCardPhotoMap((prev) => ({ ...prev, [stopId]: idx }))
            }
            onOpenLightbox={openStopLightbox}
          />
        )}
        {activeSection === "journal-certificate" && (
          <JournalCertSection
            journal={TOUR_JOURNAL}
            certificate={TOUR_CERTIFICATE}
            photoIdx={journalPhotoIdx}
            onSelectPhotoIdx={setJournalPhotoIdx}
            onOpenJournal={openJournalLightbox}
            onOpenCertificate={openCertificateLightbox}
          />
        )}
        {activeSection === "arcade" && <ArcadeSection />}
      </main>

      <Footer profile={STUDENT_PROFILE} />
      <LightboxModal
        lightbox={lightbox}
        onClose={closeLightbox}
        onStep={stepLightbox}
        onSelectIndex={(idx) =>
          setLightbox((prev) => (prev ? { ...prev, index: idx } : prev))
        }
      />
    </div>
  );
}
