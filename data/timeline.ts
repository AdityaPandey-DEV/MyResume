// The journey section. Dates come from GitHub repo creation dates and the LeetCode API
// (checked 29 Dec 2026), or from my resume where no public record exists.
// kind decides the colour of the dot: web, ai, dsa or life.

export type Milestone = {
  date: string;
  kind: 'web' | 'ai' | 'dsa' | 'life';
  title: string;
  text: string;
  link?: { label: string; href: string };
};

export const timeline: Milestone[] = [
  {
    date: 'Jul 2023',
    kind: 'life',
    title: 'Started B.Tech CSE at Graphic Era Hill University',
    text: 'Bhimtal campus. Began with C++ and DSA basics.',
  },
  {
    date: 'Mar 2025',
    kind: 'ai',
    title: 'First machine learning project',
    text: 'Compared several classifiers for diabetes, breast cancer and heart disease prediction.',
    link: { label: 'Code', href: 'https://github.com/AdityaPandey-DEV/disease-classification-ml' },
  },
  {
    date: '2025',
    kind: 'life',
    title: 'Secretary, Robotics Club',
    text: 'Run workshops and inter-college competitions for 50+ members.',
  },
  {
    date: 'Sep 2025',
    kind: 'web',
    title: 'Started FunPrinting',
    text: 'Online printing for campus print shops, built with a team of four. I led the backend: payments, orders and real-time delivery to shops.',
    link: { label: 'Case study', href: '/projects/funprinting/' },
  },
  {
    date: 'Oct 2025',
    kind: 'web',
    title: 'Started UniExamPrep',
    text: 'An open archive of previous-year papers, notes and syllabi for Graphic Era students.',
    link: { label: 'Archive', href: 'https://uniexamprep.github.io/PYQ/' },
  },
  {
    date: 'Jan 2026',
    kind: 'dsa',
    title: 'Put every solution in one repo',
    text: 'Set up automatic syncing of my LeetCode and Codeforces solutions to GitHub.',
    link: { label: 'Repo', href: 'https://github.com/AdityaPandey-DEV/CP-Progress-Sync' },
  },
  {
    date: 'Mar 2026',
    kind: 'dsa',
    title: 'First LeetCode contest',
    text: 'Weekly Contest 492, starting rating 1477. Earned every monthly challenge badge from March to September.',
  },
  {
    date: 'May 2026',
    kind: 'dsa',
    title: 'Infosys HackWithInfy: top performer',
    text: 'National coding contest. Shortlisted for the L2 interview round.',
  },
  {
    date: '2026',
    kind: 'ai',
    title: 'Smart India Hackathon finalist',
    text: 'Our team built an AI-driven institutional analytics and counselling system.',
  },
  {
    date: 'Aug 2026',
    kind: 'dsa',
    title: 'Peak contest rating 1708',
    text: 'Weekly Contest 515, five months after my first contest.',
  },
  {
    date: 'Aug 2026',
    kind: 'web',
    title: 'Started CampusFleet',
    text: 'Bus booking, live tracking and attendance for my college, with portals for ten roles and Face ID boarding.',
    link: { label: 'Case study', href: '/projects/campusfleet/' },
  },
  {
    date: 'Sep 2026',
    kind: 'dsa',
    title: 'LeetCode 200 Days badge',
    text: 'Solved at least one problem on 200 different days of the year.',
  },
  {
    date: 'Dec 2026',
    kind: 'ai',
    title: 'Rebuilt my revision app',
    text: 'Spaced repetition over my 636 solved problems, offline on my phone, with AI drafts I check before trusting.',
    link: { label: 'Case study', href: '/projects/cp-revision/' },
  },
  {
    date: '2027',
    kind: 'life',
    title: 'Graduating, looking for SDE roles',
    text: 'Full-stack, backend or AI-product teams.',
    link: { label: 'Email me', href: 'mailto:adityapandey.dev.in@gmail.com' },
  },
];

// The three things I want a reviewer to remember, each backed by something they can check.
export const pillars = [
  {
    kind: 'web' as const,
    title: 'Web development',
    text: 'Two full products in use on my campus: web, mobile and desktop apps, payments and real-time updates.',
    proof: '777 commits on CampusFleet',
    href: '#work',
  },
  {
    kind: 'ai' as const,
    title: 'AI features',
    text: 'Face ID boarding with anti-spoofing, and Gemini-written study notes I review before trusting.',
    proof: 'Smart India Hackathon 2026 finalist',
    href: '/projects/campusfleet/',
  },
  {
    kind: 'dsa' as const,
    title: 'DSA',
    text: 'Daily practice in C++, weekly contests, and every solution synced to GitHub.',
    proof: '729 solved · rating 1701',
    href: '#dsa',
  },
];
