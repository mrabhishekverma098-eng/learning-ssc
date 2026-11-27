import type { SeedMockTest, SeedResource, SeedVideo } from "./types.ts";

// ─────────────────────────────── VIDEOS ───────────────────────────────
// Real NPTEL lectures found on YouTube (Nov 2026). NPTEL content is published under Creative
// Commons. Confirm the licence on each video page before re-hosting anything other than an embed.
// Admins can add, edit, reorder or remove videos from /admin/videos.
const NPTEL = "NPTEL (Creative Commons; check source)";

export const videos: SeedVideo[] = [
  { subject: "solid-mechanics", title: "Strength of Materials: full lecture series (IIT Kharagpur)", url: "https://www.youtube.com/playlist?list=PL27C4A6AEA552F9E6", channel: "nptelhrd", description: "Complete NPTEL course by Prof. S.K. Bhattacharyya, Department of Civil Engineering, IIT Kharagpur. Good for building concepts from scratch.", difficulty: "intermediate", license: NPTEL },
  { subject: "solid-mechanics", topic: "som-torsion", title: "Lecture 18: Torsion I", url: "https://www.youtube.com/watch?v=IQB0bJRCRxo", channel: "nptelhrd", description: "Torsion of circular shafts: assumptions, the torsion equation and shear stress distribution.", difficulty: "intermediate", license: NPTEL },
  { subject: "solid-mechanics", topic: "som-columns", title: "Lecture 37: Stability of Columns I", url: "https://www.youtube.com/watch?v=ZSQ_5lRj5gI", channel: "nptelhrd", description: "Introduces buckling and Euler's critical load for columns.", difficulty: "intermediate", license: NPTEL },
  { subject: "surveying", topic: "sur-chain", title: "Surveying, Module 1 Lecture 1 (IIT Kanpur)", url: "https://www.youtube.com/watch?v=chhuq_t40rY", channel: "nptelhrd", description: "The opening lecture of Prof. Bharat Lohani's NPTEL surveying course: what surveying is, its principles and its classification.", difficulty: "beginner", license: NPTEL },
  { subject: "surveying", title: "Surveying, Module 2 Lecture 2 (IIT Kanpur)", url: "https://www.youtube.com/watch?v=XTaKUobVu8A", channel: "nptelhrd", duration: "58 min", description: "Continues Prof. Bharat Lohani's NPTEL surveying course.", difficulty: "beginner", license: NPTEL },
  { subject: "soil-mechanics", title: "Soil Mechanics, Lecture 2 (IIT Bombay)", url: "https://www.youtube.com/watch?v=UZ4OSBkJZWY", channel: "nptelhrd", description: "From the IIT Bombay NPTEL soil mechanics series: early lectures cover soil formation and basic properties.", difficulty: "beginner", license: NPTEL },
  { subject: "soil-mechanics", topic: "soil-compaction", title: "Lecture 15: Compaction of Soils V", url: "https://www.youtube.com/watch?v=-NVfrc3z5uA", channel: "nptelhrd", description: "Field compaction and compaction control, the last part of the compaction module.", difficulty: "intermediate", license: NPTEL },
  { subject: "fluid-mechanics", topic: "fm-properties", title: "Fluid Mechanics, Lecture 1 (IIT Bombay)", url: "https://www.youtube.com/watch?v=F_7OhKUYV5c", channel: "nptelhrd", description: "Prof. T.I. Eldho's introduction to fluid mechanics and fluid properties.", difficulty: "beginner", license: NPTEL },
  { subject: "fluid-mechanics", topic: "fm-statics", title: "Fluid Mechanics, Lecture 3: Fluid Statics", url: "https://www.youtube.com/watch?v=DpsRNq5mlVQ", channel: "nptelhrd", description: "Hydrostatic pressure, Pascal's law and pressure measurement.", difficulty: "beginner", license: NPTEL },
  { subject: "concrete-structures", topic: "rcc-design-philosophy", title: "Reinforced Concrete: Working Stress Method", url: "https://www.youtube.com/watch?v=j-7aVssJk8I", channel: "nptelhrd", description: "Prof. N. Dhang (IIT Kharagpur) explains the working stress method and how it differs from limit state design.", difficulty: "intermediate", license: NPTEL },
  { subject: "concrete-structures", topic: "rcc-columns-footings", title: "Design of Footings, Part I", url: "https://www.youtube.com/watch?v=8ATp13mOhvg", channel: "nptelhrd", description: "Types of footings and the basics of isolated footing design.", difficulty: "intermediate", license: NPTEL },
];

// ───────────────────────────── RESOURCES ─────────────────────────────
// External links only. Nothing here is copied; each entry is a summary plus a link.
export const resources: SeedResource[] = [
  { title: "SSC official website: notices & syllabus", source: "Staff Selection Commission", type: "official", description: "The authoritative source for the SSC JE notification, official syllabus, exam calendar, admit cards, answer keys and results. Check here before relying on any third-party summary.", url: "https://ssc.gov.in", difficulty: "beginner", access: "free", license: "Government of India" },
  { title: "NPTEL: free IIT/IISc engineering courses", source: "NPTEL", type: "course", description: "Full video courses and notes on every Civil Engineering subject, free to watch. Optional proctored certification exams are paid.", url: "https://nptel.ac.in", difficulty: "intermediate", access: "free", license: "Creative Commons (per course)" },
  { title: "NPTEL online courses portal", source: "NPTEL / SWAYAM", type: "course", description: "Current and archived NPTEL course runs with weekly assignments, useful for structured self-study.", url: "https://onlinecourses.nptel.ac.in", difficulty: "intermediate", access: "free", license: "Creative Commons (per course)" },
  { title: "NPTEL course archive", source: "NPTEL", type: "course", description: "Older NPTEL web and video courses grouped by discipline. Open Civil Engineering for downloadable transcripts.", url: "https://archive.nptel.ac.in", difficulty: "intermediate", access: "free", license: "Creative Commons (per course)" },
  { title: "Civil Engineering NPTEL (YouTube channel)", source: "NPTEL", type: "video-channel", description: "A YouTube channel of NPTEL civil engineering courses, including transportation, environmental and structural subjects.", url: "https://www.youtube.com/@CivilEngineeringNPTEL", difficulty: "intermediate", access: "free", license: "Creative Commons (per video)" },
  { title: "SWAYAM: government MOOC platform", source: "Ministry of Education", type: "course", description: "Free courses, including polytechnic and diploma-level civil engineering courses that match the SSC JE level.", url: "https://swayam.gov.in", difficulty: "beginner", access: "free", license: "Per course" },
  { title: "National Digital Library of India", source: "IIT Kharagpur / Ministry of Education", type: "reference", description: "A searchable catalogue of textbooks, lecture notes and question papers from Indian institutions. Access varies by item.", url: "https://ndl.iitkgp.ac.in", difficulty: "intermediate", access: "free", license: "Per item" },
  { subject: "concrete-structures", title: "IS 456:2000: Plain and Reinforced Concrete code", source: "Bureau of Indian Standards (via Public.Resource.Org)", type: "standard-code", description: "The RCC design code behind most Concrete Structures questions: limit state design, covers, span/depth ratios and detailing rules.", url: "https://law.resource.org/pub/in/bis/S03/is.456.2000.pdf", difficulty: "advanced", access: "free", license: "Made public by Public.Resource.Org" },
  { title: "Indian Standards collection (Public.Resource.Org)", source: "Public.Resource.Org", type: "standard-code", description: "An index of Indian Standards made public for education, including many civil engineering codes (cement, steel, soil testing and more).", url: "https://law.resource.org/pub/in/manifest.in.html", difficulty: "advanced", access: "free", license: "Made public by Public.Resource.Org" },
  { subject: "estimating-costing-valuation", title: "CPWD: specifications & schedule of rates", source: "Central Public Works Department", type: "official", description: "CPWD specifications, the Delhi Schedule of Rates and Analysis of Rates. Use it to understand how items are specified and how rates are analysed.", url: "https://cpwd.gov.in", difficulty: "intermediate", access: "free", license: "Government of India" },
  { subject: "transportation-infrastructure", title: "Ministry of Road Transport & Highways", source: "MoRTH", type: "official", description: "Road policies, specifications for road and bridge works, and road development programmes such as Bharatmala.", url: "https://morth.nic.in", difficulty: "intermediate", access: "free", license: "Government of India" },
  { subject: "highway-pavements", title: "Indian Roads Congress (IRC) codes", source: "Indian Roads Congress", type: "standard-code", description: "The publisher of IRC:37 (flexible pavements), IRC:58 (rigid pavements) and geometric design codes. Code documents are sold, so learn the key provisions from summaries.", url: "https://irc.nic.in", difficulty: "advanced", access: "paid", license: "Copyrighted: purchase required" },
  { subject: "water-wastewater", title: "CPHEEO manuals: water supply, sewerage, MSW", source: "Ministry of Housing & Urban Affairs", type: "official", description: "The source of Indian design norms such as lpcd demand, sewer design and MSW management practice. The manuals are free to download.", url: "https://cpheeo.gov.in", difficulty: "intermediate", access: "free", license: "Government of India" },
  { subject: "air-pollution", title: "Central Pollution Control Board", source: "CPCB", type: "official", description: "National Ambient Air Quality Standards, the AQI methodology, and environmental rules including the Solid Waste Management Rules.", url: "https://cpcb.nic.in", difficulty: "beginner", access: "free", license: "Government of India" },
  { subject: "general-awareness", title: "NCERT textbooks (free PDFs)", source: "NCERT", type: "textbook", description: "The best base for static GK. Classes 6–10 science, history, geography and polity books cover most General Awareness questions.", url: "https://ncert.nic.in/textbook.php", difficulty: "beginner", access: "free", license: "NCERT (free for personal study)" },
  { subject: "general-awareness", title: "Press Information Bureau (PIB)", source: "Government of India", type: "official", description: "Official press releases, a reliable primary source for current affairs on schemes, appointments and national events.", url: "https://pib.gov.in", difficulty: "beginner", access: "free", license: "Government of India" },
  { subject: "engineering-mechanics", title: "OpenStax University Physics, Volume 1", source: "OpenStax (Rice University)", type: "textbook", description: "A free, openly licensed textbook. The chapters on vectors, Newton's laws, work-energy, momentum and static equilibrium support Engineering Mechanics.", url: "https://openstax.org/details/books/university-physics-volume-1", difficulty: "beginner", access: "free", license: "CC BY 4.0" },
  { title: "MADE EASY: SSC JE exam page", source: "MADE EASY", type: "practice", description: "A coaching institute's SSC JE information page and paid courses and test series. Listed for reference only; no content is reproduced here.", url: "https://www.madeeasy.in/exams/ssc-je", difficulty: "intermediate", access: "paid", license: "Copyrighted" },
  { title: "Testbook: SSC JE syllabus article", source: "Testbook", type: "practice", description: "A free article summarising the SSC JE syllabus and pattern. Its test series is paid. Verify any detail against the official notice.", url: "https://testbook.com/ssc-je/syllabus", difficulty: "beginner", access: "free", license: "Copyrighted" },
];

// ───────────────────────────── MOCK TESTS ─────────────────────────────
// Blueprints describe how many questions to draw per subject. When the bank has fewer
// questions than a blueprint asks for, the engine uses what is available and says so.
const paper2Split = [
  { subject: "engineering-mechanics", count: 4 },
  { subject: "solid-mechanics", count: 9 },
  { subject: "structural-analysis", count: 5 },
  { subject: "construction-materials-management", count: 9 },
  { subject: "estimating-costing-valuation", count: 6 },
  { subject: "concrete-structures", count: 9 },
  { subject: "steel-structures", count: 5 },
  { subject: "surveying", count: 8 },
  { subject: "soil-mechanics", count: 9 },
  { subject: "fluid-mechanics", count: 7 },
  { subject: "hydraulics", count: 4 },
  { subject: "hydrology", count: 3 },
  { subject: "irrigation-engineering", count: 4 },
  { subject: "water-wastewater", count: 7 },
  { subject: "air-pollution", count: 2 },
  { subject: "municipal-solid-waste", count: 2 },
  { subject: "transportation-infrastructure", count: 3 },
  { subject: "highway-pavements", count: 2 },
  { subject: "traffic-engineering", count: 2 },
];

export const mockTests: SeedMockTest[] = [
  {
    slug: "paper-1-mini-mock-1",
    title: "Paper I Mini Mock 1",
    kind: "mixed",
    description: "50 questions in 30 minutes with Paper I marking (+1 / −0.25). A quick, full-syllabus check.",
    durationMin: 30,
    marksCorrect: 1,
    marksWrong: 0.25,
    blueprint: [
      { subject: "reasoning", count: 10 },
      { subject: "general-awareness", count: 8 },
      { subject: "engineering-mechanics", count: 2 },
      { subject: "solid-mechanics", count: 3 },
      { subject: "structural-analysis", count: 2 },
      { subject: "construction-materials-management", count: 3 },
      { subject: "estimating-costing-valuation", count: 2 },
      { subject: "concrete-structures", count: 3 },
      { subject: "steel-structures", count: 2 },
      { subject: "surveying", count: 2 },
      { subject: "soil-mechanics", count: 3 },
      { subject: "fluid-mechanics", count: 2 },
      { subject: "hydraulics", count: 1 },
      { subject: "hydrology", count: 1 },
      { subject: "irrigation-engineering", count: 1 },
      { subject: "water-wastewater", count: 2 },
      { subject: "air-pollution", count: 1 },
      { subject: "municipal-solid-waste", count: 1 },
      { subject: "transportation-infrastructure", count: 1 },
    ],
  },
  {
    slug: "paper-2-mini-mock-1",
    title: "Paper II Mini Mock 1",
    kind: "mixed",
    description: "40 Civil Engineering questions in 48 minutes with Paper II marking (+3 / −1).",
    durationMin: 48,
    marksCorrect: 3,
    marksWrong: 1,
    blueprint: [
      { subject: "engineering-mechanics", count: 2 },
      { subject: "solid-mechanics", count: 4 },
      { subject: "structural-analysis", count: 2 },
      { subject: "construction-materials-management", count: 4 },
      { subject: "estimating-costing-valuation", count: 2 },
      { subject: "concrete-structures", count: 4 },
      { subject: "steel-structures", count: 2 },
      { subject: "surveying", count: 3 },
      { subject: "soil-mechanics", count: 4 },
      { subject: "fluid-mechanics", count: 3 },
      { subject: "hydraulics", count: 2 },
      { subject: "hydrology", count: 1 },
      { subject: "irrigation-engineering", count: 2 },
      { subject: "water-wastewater", count: 2 },
      { subject: "air-pollution", count: 1 },
      { subject: "transportation-infrastructure", count: 1 },
      { subject: "highway-pavements", count: 1 },
    ],
  },
  {
    slug: "structures-revision",
    title: "Structures Mixed Revision",
    kind: "mixed",
    description: "Mechanics, SOM, structural analysis, RCC and steel: 25 questions in 30 minutes.",
    durationMin: 30,
    marksCorrect: 3,
    marksWrong: 1,
    blueprint: [
      { subject: "engineering-mechanics", count: 4 },
      { subject: "solid-mechanics", count: 8 },
      { subject: "structural-analysis", count: 5 },
      { subject: "concrete-structures", count: 5 },
      { subject: "steel-structures", count: 3 },
    ],
  },
  {
    slug: "geotech-water-revision",
    title: "Geotech & Water Resources Revision",
    kind: "mixed",
    description: "Soil, fluid mechanics, hydraulics, hydrology and irrigation: 25 questions in 30 minutes.",
    durationMin: 30,
    marksCorrect: 3,
    marksWrong: 1,
    blueprint: [
      { subject: "soil-mechanics", count: 7 },
      { subject: "fluid-mechanics", count: 6 },
      { subject: "hydraulics", count: 4 },
      { subject: "hydrology", count: 4 },
      { subject: "irrigation-engineering", count: 4 },
    ],
  },
  {
    slug: "environment-transport-revision",
    title: "Environment & Transportation Revision",
    kind: "mixed",
    description: "Water and wastewater, air, MSW, highways, pavements and traffic: 25 questions in 30 minutes.",
    durationMin: 30,
    marksCorrect: 3,
    marksWrong: 1,
    blueprint: [
      { subject: "water-wastewater", count: 7 },
      { subject: "air-pollution", count: 3 },
      { subject: "municipal-solid-waste", count: 3 },
      { subject: "transportation-infrastructure", count: 5 },
      { subject: "highway-pavements", count: 4 },
      { subject: "traffic-engineering", count: 3 },
    ],
  },
  {
    slug: "paper-1-full-mock-1",
    title: "Paper I Full-Length Mock (blueprint)",
    kind: "full-paper-1",
    description: "The real Paper I pattern: 200 questions (50 Reasoning, 50 GA, 100 Civil), 120 minutes, +1 / −0.25. It draws as many questions as the bank currently holds.",
    durationMin: 120,
    marksCorrect: 1,
    marksWrong: 0.25,
    blueprint: [{ subject: "reasoning", count: 50 }, { subject: "general-awareness", count: 50 }, ...paper2Split],
  },
  {
    slug: "paper-2-full-mock-1",
    title: "Paper II Full-Length Mock (blueprint)",
    kind: "full-paper-2",
    description: "The real Paper II pattern: 100 Civil Engineering questions, 120 minutes, +3 / −1. It draws as many questions as the bank currently holds.",
    durationMin: 120,
    marksCorrect: 3,
    marksWrong: 1,
    blueprint: paper2Split,
  },
];

// Hindi titles/descriptions for the mock tests above (same slug, same blueprint).
const MOCK_HI: Record<string, { title: string; description: string }> = {
  "paper-1-mini-mock-1": { title: "पेपर-I मिनी मॉक 1", description: "30 मिनट में 50 प्रश्न, पेपर-I अंकन (+1 / −0.25)। पूरे पाठ्यक्रम की त्वरित जाँच।" },
  "paper-2-mini-mock-1": { title: "पेपर-II मिनी मॉक 1", description: "48 मिनट में सिविल इंजीनियरिंग के 40 प्रश्न, पेपर-II अंकन (+3 / −1)।" },
  "structures-revision": { title: "संरचना मिश्रित पुनरावृत्ति", description: "यांत्रिकी, ठोस यांत्रिकी, संरचनात्मक विश्लेषण, RCC व इस्पात: 30 मिनट में 25 प्रश्न।" },
  "geotech-water-revision": { title: "भू-तकनीकी एवं जल संसाधन पुनरावृत्ति", description: "मृदा, तरल यांत्रिकी, द्रवचालिकी, जलविज्ञान व सिंचाई: 30 मिनट में 25 प्रश्न।" },
  "environment-transport-revision": { title: "पर्यावरण एवं परिवहन पुनरावृत्ति", description: "जल-अपशिष्ट जल, वायु, ठोस अपशिष्ट, राजमार्ग, पेवमेंट व यातायात: 30 मिनट में 25 प्रश्न।" },
  "paper-1-full-mock-1": { title: "पेपर-I पूर्ण-अवधि मॉक (ब्लूप्रिंट)", description: "वास्तविक पेपर-I पैटर्न: 200 प्रश्न (50 तर्क, 50 सामान्य जागरूकता, 100 सिविल), 120 मिनट, +1 / −0.25। प्रश्न बैंक में उपलब्ध प्रश्नों से बनता है।" },
  "paper-2-full-mock-1": { title: "पेपर-II पूर्ण-अवधि मॉक (ब्लूप्रिंट)", description: "वास्तविक पेपर-II पैटर्न: सिविल इंजीनियरिंग के 100 प्रश्न, 120 मिनट, +3 / −1। प्रश्न बैंक में उपलब्ध प्रश्नों से बनता है।" },
};
for (const m of mockTests) m.hi = MOCK_HI[m.slug];

export interface SeedAnnouncement {
  title: string;
  body: string;
  url: string;
  pinned: number;
  hi?: { title: string; body: string };
}

export const announcements: SeedAnnouncement[] = [
  {
    title: "Syllabus verified against the official SSC JE 2026 notice",
    body: "Every topic is now mapped to Sections 13–14 of the SSC notice dated 02.09.2026. Topics beyond the notice are marked Supplementary. See the Syllabus page for the change log.",
    url: "/syllabus",
    pinned: 1,
    hi: {
      title: "पाठ्यक्रम आधिकारिक SSC JE 2026 अधिसूचना से सत्यापित",
      body: "हर विषय अब 02.09.2026 की SSC अधिसूचना के खंड 13–14 से जोड़ा गया है। अधिसूचना से बाहर के विषय 'पूरक' चिह्नित हैं। परिवर्तन सूची पाठ्यक्रम पृष्ठ पर देखें।",
    },
  },
  {
    title: "Now in Hindi: हिन्दी में भी उपलब्ध",
    body: "Switch language from the header. Your progress, bookmarks and even an active test carry over. Hindi content is marked 'under review' until a subject expert verifies it.",
    url: "/exam",
    pinned: 0,
    hi: {
      title: "अब हिन्दी में उपलब्ध",
      body: "हेडर से भाषा बदलें। आपकी प्रगति, बुकमार्क और चल रहा टेस्ट भी साथ रहते हैं। विषय विशेषज्ञ की जाँच तक हिन्दी सामग्री पर 'समीक्षाधीन' लिखा रहता है।",
    },
  },
  {
    title: "Welcome to the SSC JE Civil portal",
    body: "Start with the Exam Overview, then follow the Study Roadmap. Your progress, bookmarks and test history are saved in this browser.",
    url: "/exam",
    pinned: 0,
    hi: {
      title: "SSC JE सिविल पोर्टल में आपका स्वागत है",
      body: "परीक्षा अवलोकन से शुरू करें, फिर अध्ययन रोडमैप का पालन करें। आपकी प्रगति, बुकमार्क और टेस्ट इतिहास इसी ब्राउज़र में सहेजे जाते हैं।",
    },
  },
  {
    title: "Always confirm dates on the official SSC website",
    body: "Exam dates, vacancies and the syllabus can change each cycle. Treat ssc.gov.in as the final word.",
    url: "https://ssc.gov.in",
    pinned: 0,
    hi: {
      title: "तिथियाँ हमेशा आधिकारिक SSC वेबसाइट पर जाँचें",
      body: "परीक्षा तिथियाँ, रिक्तियाँ और पाठ्यक्रम हर चक्र में बदल सकते हैं। ssc.gov.in को अंतिम स्रोत मानें।",
    },
  },
  {
    title: "Formula sheets are live for every Civil subject",
    body: "Open any subject and use the Formulas section, or browse them all in the Notes Library.",
    url: "/notes",
    pinned: 0,
    hi: {
      title: "हर सिविल विषय की सूत्र-सूची उपलब्ध",
      body: "किसी भी विषय में 'सूत्र' अनुभाग खोलें या नोट्स लाइब्रेरी में सभी देखें।",
    },
  },
];
