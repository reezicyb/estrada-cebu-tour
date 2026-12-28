export const BACKGROUND_IMAGE = "/images/tour-bg.jpg";

export const TOUR_LANDING = {
  eyebrow: "Cebu Educational Company Tour • Nov 25–27, 2026",
  headline: "Industry & Company Visits Across Cebu",
  description:
    "A 3-day Cebu educational tour visiting technology companies, IT training and development centers, and scientific facilities—connecting classroom IT concepts with real-world industry practices, workflows, and workplace environments.",
  highlights: [
    "3 days • 6 morning & afternoon visits",
    "Daily field notes inside our tour journal",
    "Official tour completion certificate & reflections",
  ],
};

export const STUDENT_PROFILE = {
  photo: "/images/profile.jpg",
  name: "Raiko Rainer Jones R. Estrada",
  block: "Block BSIT-3E",
  course: "BS Information Technology",
  hometown: "Panabo City, Davao del Norte, Philippines",
  currentStay: "Cebu Educational Tour",
  status: "Active Student",
  role: "Educational Tour Participant",
  academicTerm: "SY 2026–2027",
  tourTitle: "Cebu Educational Company Tour",
  github: "https://github.com/reezicyb",
  githubHandle: "@reezicyb",
};

export const TOUR_JOURNAL = {
  title: "Cebu Educational Tour Journal Book",
  subtitle: "Company Visit Notes, Observations & Daily Reflections",
  summary:
    "Compiled soft-copy journal for Raiko Rainer Jones R. Estrada featuring the HCDC Learning Journal cover and all six company visit notes across Cebu.",
  highlights: [
    "HCDC Learning Journal soft-copy cover",
    "Day 1–3 notes: Mata, MarioSof, CubeWorks, SanSan, Rivan IT & PAGASA",
    "Reflections & key takeaways from every visit",
  ],
  photos: [
    {
      src: "/images/Journal-Cover.jpeg",
      label: "Cover",
      caption: "HCDC Learning Journal — Raiko Rainer Jones R. Estrada",
    },
    {
      src: "/images/Mata-Notes.jpeg",
      label: "Day 1 AM",
      caption: "Mata Technologies Inc (Nov 25, 2026)",
    },
    {
      src: "/images/MarioSoft-Notes.jpeg",
      label: "Day 1 PM",
      caption: "MarioSof Solution Inc (Nov 25, 2026)",
    },
    {
      src: "/images/CubeWorks-Notes.jpeg",
      label: "Day 2 AM",
      caption: "CubeWorks Technology (Nov 26, 2026)",
    },
    {
      src: "/images/SanSan-Notes.jpeg",
      label: "Day 2 PM",
      caption: "SanSan Global Development Center Inc (Nov 26, 2026)",
    },
    {
      src: "/images/RivanIT-Notes.jpeg",
      label: "Day 3 AM",
      caption: "Rivan IT Cebu (Nov 27, 2026)",
    },
    {
      src: "/images/PAGASA-Notes.jpeg",
      label: "Day 3 PM",
      caption: "PAGASA Visayas Planetarium (Nov 27, 2026)",
    },
  ],
};

export const TOUR_CERTIFICATE = {
  title: "Educational Tour Certificate of Completion",
  subtitle: "Official Participation & Company Tour Record",
  recipient: STUDENT_PROFILE.name,
  program: `${STUDENT_PROFILE.course} • ${STUDENT_PROFILE.block}`,
  event: STUDENT_PROFILE.tourTitle,
  term: STUDENT_PROFILE.academicTerm,
  notes:
    "Recognizes active participation and completion of the required educational tour company visits, briefings, and documented field logs across Cebu (Nov 25–27, 2026).",
  image: "/images/certificate-completion.jpg",
};

export const NIGHT_RIDE_PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="520" viewBox="0 0 800 520">
      <rect width="800" height="520" fill="#162447"/>
      <rect x="28" y="28" width="744" height="464" rx="20" fill="#0B132B" stroke="#1F4068" stroke-width="2" stroke-dasharray="8 8"/>
      <circle cx="400" cy="210" r="44" fill="#1F4068"/>
      <path d="M384 210h32M400 194v32" stroke="#F7B801" stroke-width="3.5" stroke-linecap="round"/>
      <text x="400" y="292" text-anchor="middle" fill="#F8FAFC" font-family="monospace" font-size="20" font-weight="600">Add photo to public/images/</text>
      <text x="400" y="324" text-anchor="middle" fill="#FF6B35" font-family="monospace" font-size="14" font-weight="600">Cebu Tour • Student Portfolio</text>
    </svg>
  `);
