// Everything personal shown on the site lives here, so edits never touch the UI.

export const profile = {
  firstName: 'Akshat',
  fullName: 'Akshat Gupta',
  role: 'Full-Stack Developer',
  tagline: 'I break things in localhost so they never break in production.',
  // Above the fold: what Akshat does in one sentence, and what a visitor can reach out about.
  pitch: 'I build full-stack web apps and practical tools: backends, APIs, databases and the interfaces on top of them.',
  availability: 'Open to internships & full-time roles',
  location: 'Delhi, India',
  photo: '/akshat.webp',
  about:
    "I'm a final-year B.Tech Computer Science student at SRMIST who builds full-stack web apps and practical tools: backends, APIs, databases and the interfaces on top of them. Right now I'm an iOS & AI Engineering Intern at BizCareerChaos. Let's build something that actually works!",
  facts: ['Delhi, India', 'B.Tech CSE · SRMIST', 'Class of 2027'],
}

export const education = {
  school: 'SRM Institute of Science and Technology',
  short: 'SRMIST',
  degree: 'B.Tech, Computer Science',
  dates: 'Aug 2023 – Aug 2027',
}

export const socials = {
  email: 'akshatgcodes@gmail.com',
  github: 'https://github.com/akshatgcodes',
  linkedin: 'https://www.linkedin.com/in/akshatgcodes/',
  website: 'https://akshatgcodes.in',
}

// The resume section. Replace the PDF in /public/resume and regenerate the preview when it changes.
export const resume = {
  file: '/resume/Akshat-Gupta-Resume.pdf',
  downloadName: 'Akshat-Gupta-Resume.pdf',
  preview: '/resume/resume-preview.webp',
  updated: 'Nov 2026',
  highlights: [
    { value: 'B.Tech CSE · 8.87 CGPA', detail: 'SRMIST, class of 2027' },
    { value: '3 internships', detail: 'iOS & AI · web · data' },
    { value: '20+ projects', detail: 'live, tested, open source' },
    { value: 'Best Emerging Innovator', detail: "Aarush '26 hackathon" },
  ],
}

// Songs behind the hero soundwaves, played in order and looped. `itunesId` is the Apple Music
// track id; its free 30-second preview is what actually plays.
export const playlist = [
  { title: 'Compass', artist: 'The Neighbourhood', itunesId: 1440532827 },
  { title: 'Nightcall', artist: 'Kavinsky', itunesId: 1442447970 },
  { title: 'Midnight City', artist: 'M83', itunesId: 828259377 },
  { title: 'Do I Wanna Know?', artist: 'Arctic Monkeys', itunesId: 663097965 },
  { title: 'Blinding Lights', artist: 'The Weeknd', itunesId: 1499378607 },
  { title: 'Softcore', artist: 'The Neighbourhood', itunesId: 1440532753 },
]
