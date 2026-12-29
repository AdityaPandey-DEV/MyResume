// One entry per project. The home page shows the summary; /projects/<slug> shows the case study.
// Rule for this file: only write what you can explain in an interview.

export type Media =
  | { type: 'image'; src: string; alt: string; caption: string }
  | { type: 'video'; src: string; poster: string; caption: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  stack: string[];
  facts: { label: string; value: string }[];
  links: { label: string; href: string; note?: string }[];
  cover: { src: string; alt: string } | null;
  problem: string;
  role: string;
  built: { title: string; text: string }[];
  decisions: { title: string; text: string }[];
  media: Media[];
  next: string;
};

export const projects: Project[] = [
  {
    slug: 'campusfleet',
    name: 'CampusFleet',
    tagline: 'Bus booking, live tracking and attendance for a college campus',
    summary:
      'Students book a seat on a college bus, see where the bus is, and board with a QR pass or Face ID. Staff get their own portal to plan trips, take roll call and see who arrived.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL (Supabase)', 'Redis', 'Razorpay', 'Expo', 'Electron', 'FastAPI'],
    facts: [
      { label: 'Roles with their own portal', value: '10' },
      { label: 'My commits', value: '777 of 953' },
      { label: 'Test files', value: '184' },
    ],
    links: [
      { label: 'Live app', href: 'https://campusfleet.vercel.app', note: 'needs a college login, so watch the video below' },
      { label: 'Code', href: 'https://github.com/CampusFleet/platform' },
    ],
    cover: { src: '/projects/campusfleet/thumb.jpg', alt: 'CampusFleet: book a seat, track the bus live, board with a rotating QR pass or Face ID' },
    problem:
      'College buses at Graphic Era ran on paper lists. Students did not know which bus had a seat or when it would arrive, and staff could not tell who actually boarded. Anyone could show a screenshot of someone else’s pass.',
    role:
      'I lead the web platform and backend: the database, APIs, the role portals and the mobile and desktop apps, which wrap the web platform. I wrote 777 of the 953 commits; one other developer wrote the rest. A friend from the electronics department built the bus hardware.',
    built: [
      { title: 'Seat booking', text: 'Students pick a plan (semester pass or pay per trip through Razorpay), choose a seat and get a boarding chart before the bus leaves.' },
      { title: 'Live bus tracking', text: 'A map shows the bus, the stops left and an arrival estimate. Late students can ask the crew to wait.' },
      { title: 'Boarding checks', text: 'Students board with a rotating QR pass or Face ID. The transport engineer chooses which checks each bus uses.' },
      { title: 'Staff portals', text: 'The transport manager plans daily trips and crews, conductors take roll call, and teachers see which students in their class arrived.' },
    ],
    decisions: [
      {
        title: 'A QR pass that cannot be screenshotted',
        text: 'A static QR code can be shared on WhatsApp. Each pass instead carries an HMAC-SHA256 token tied to a short time window. The server checks the signature, allows a little clock drift and records each used token in Redis, so the same code works only once.',
      },
      {
        title: 'No double-booked seats',
        text: 'Two students can tap the same seat at the same moment. A Redis SETNX lock decides who gets it, and a PL/pgSQL function writes the booking and attendance in one database transaction, so a half-saved booking cannot happen.',
      },
      {
        title: 'Face ID without storing photos',
        text: 'A separate FastAPI service turns one image into a face template with quality and anti-spoofing scores, and keeps nothing. The platform stores only the template and does the matching, which keeps the biometric data in one place.',
      },
      {
        title: 'One web app, three platforms',
        text: 'The Expo and Electron apps load the real web platform and add native parts such as notifications and system sign-in. A new feature ships to web, phone and desktop with one deploy.',
      },
    ],
    media: [
      { type: 'video', src: '/projects/campusfleet/overview.mp4', poster: '/projects/campusfleet/overview-poster.jpg', caption: 'One day of CampusFleet across the ten roles (1 min, Hindi narration)' },
      { type: 'image', src: '/projects/campusfleet/student-seat-booking.jpg', alt: 'Student app showing a booked seat and a ready boarding chart for Bus 37', caption: 'Student books a seat and gets the boarding chart' },
      { type: 'image', src: '/projects/campusfleet/student-live-bus.jpg', alt: 'Live map of Bus 37 with arrival in about five minutes', caption: 'Live bus with arrival estimate' },
      { type: 'image', src: '/projects/campusfleet/student-face-id.jpg', alt: 'Face ID capture screen asking the student to turn their head', caption: 'Face ID setup with liveness check' },
      { type: 'image', src: '/projects/campusfleet/manager-trips.jpg', alt: 'Transport manager console listing today’s trips with bus, driver and conductor', caption: 'Transport manager plans today’s trips' },
      { type: 'image', src: '/projects/campusfleet/conductor-roll-call.jpg', alt: 'Conductor app roll call listing students on board and missing', caption: 'Conductor roll call' },
      { type: 'image', src: '/projects/campusfleet/engineer-boarding-checks.jpg', alt: 'Transit settings with GPS check-in, RFID card and Face ID toggles', caption: 'Engineer picks boarding checks per bus' },
    ],
    next: 'Pilot Face ID on more buses and add offline sync for the conductor app.',
  },
  {
    slug: 'funprinting',
    name: 'FunPrinting',
    tagline: 'Order prints online from print shops near campus',
    summary:
      'Students upload documents, pick a nearby print shop and pay online. The shop gets the order instantly in its desktop or mobile app and prints it.',
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'Socket.IO', 'Razorpay', 'Electron', 'Expo'],
    facts: [
      { label: 'My commits', value: '400+' },
      { label: 'Test files', value: '73' },
      { label: 'Team', value: '4 people, I led backend' },
    ],
    links: [
      { label: 'Live site', href: 'https://funprintingstore.vercel.app' },
      { label: 'Code', href: 'https://github.com/FunPrinting/FunPrinting-Web' },
    ],
    cover: { src: '/projects/funprinting/thumb.jpg', alt: 'FunPrinting: upload files, pick a shop and pay, the shop prints it instantly' },
    problem:
      'Before exams, students queue for a long time at campus print shops, and shops lose orders because they cannot handle files sent over WhatsApp.',
    role:
      'Backend and full-stack lead in a team of four. I designed the system, built the APIs, payments, order flow and real-time delivery to shops, and reviewed my teammates’ code.',
    built: [
      { title: 'Ordering', text: 'Upload PDF or Word files, choose pages, colour and copies, pick a shop, see the full price per file, and pay.' },
      { title: 'Shop apps', text: 'Shops get orders on an Electron desktop app connected to their printer, or on an Expo mobile app.' },
      { title: 'Payments and refunds', text: 'Razorpay checkout with a refund if the shop does not accept the order.' },
      { title: 'Pickup or delivery', text: 'Students collect prints from the shop or get them delivered.' },
    ],
    decisions: [
      {
        title: 'Real-time orders through a relay server',
        text: 'Vercel functions cannot hold WebSocket connections. A small Socket.IO server sits in between: the web app sends it a signed request, and it pushes the job to that shop’s room. Shop devices log in with a JWT, so one shop never sees another shop’s orders.',
      },
      {
        title: 'Trust the webhook, not the browser',
        text: 'A user can close the tab right after paying. An order is marked paid only after the Razorpay webhook arrives with a valid HMAC signature, and each shop’s share is split automatically.',
      },
      {
        title: 'Swappable file storage',
        text: 'Files go through one storage interface with Oracle Cloud and Cloudinary behind it. Switching provider is a config change, which helped when free-tier limits ran out.',
      },
    ],
    media: [
      { type: 'image', src: '/projects/funprinting/home.png', alt: 'FunPrinting landing page with Upload and print button', caption: 'Home page' },
      { type: 'image', src: '/projects/funprinting/order.png', alt: 'FunPrinting order page', caption: 'Order page' },
    ],
    next: 'Add shop ratings and estimated ready time based on each shop’s queue.',
  },
  {
    slug: 'cp-revision',
    name: 'CP Revision',
    tagline: 'Spaced-repetition revision for my 636 solved LeetCode and Codeforces problems',
    summary:
      'An installable app that brings each problem I have solved back right before I would forget it. I recall the approach first, then check it against my own code. Works offline on my phone.',
    stack: ['Next.js', 'TypeScript', 'PWA', 'Service worker', 'Gemini API'],
    facts: [
      { label: 'Problems', value: '636' },
      { label: 'With my code', value: '580' },
      { label: 'Server or database', value: 'None' },
    ],
    links: [
      { label: 'Live app', href: 'https://adityapandey-cp.vercel.app', note: 'open on your phone and install it' },
      { label: 'Code', href: 'https://github.com/AdityaPandey-DEV/CP-Progress-Sync' },
    ],
    cover: { src: '/projects/cp-revision/thumb.jpg', alt: 'CP Revision: recall first, check against my own code, rate it and it comes back on time' },
    problem:
      'I had solved 600+ problems but forgot most of them by interview time. Re-reading old code does not help much; you remember a solution by trying to recall it, at growing gaps.',
    role: 'Solo project. I rewrote it from scratch after the first version turned out to have the same 17 generic explanations copied across every problem.',
    built: [
      { title: 'A daily queue', text: 'Problems that are due, plus 10 new ones a day (adjustable). Forgotten ones come back at the end of the session.' },
      { title: 'Recall before reveal', text: 'Topic tags stay hidden because a tag like “Sliding Window” gives the answer away. Up to three hints, then the key idea, steps, complexity and my code.' },
      { title: 'Search and filters', text: 'By name or number, difficulty, platform, real LeetCode topic tags and my review status. Filters live in the URL.' },
      { title: 'Works on my phone offline', text: 'Installable PWA. A service worker caches the app and every problem I open, or all 636 with one button.' },
    ],
    decisions: [
      {
        title: 'My repo is the source of truth',
        text: 'A build script reads the leetcode/ and codeforces/ folders that LeetHub syncs, so a new solution shows up after the next push. Topic tags come from LeetCode’s API and are saved in the repo, not guessed.',
      },
      {
        title: 'Spaced repetition I can test',
        text: 'A simplified SM-2 (the algorithm behind Anki): Forgot resets the gap to 1 day, Good multiplies it by an ease factor, Easy and Hard adjust it. It is a pure function with 8 unit tests.',
      },
      {
        title: 'AI drafts, labelled until I check them',
        text: 'Gemini writes a first draft from the statement and my own code, ahead of time. The app shows “AI draft, not checked yet” until I rewrite it in my words and import my notes back into the repo.',
      },
      {
        title: 'No server, so nothing to attack',
        text: 'Progress stays in the browser with backup export and import; on import the newer review of each problem wins. The first version had open write APIs that let any visitor change my progress.',
      },
    ],
    media: [
      { type: 'image', src: '/projects/cp-revision/thumb.jpg', alt: 'Problem list on desktop and a review card on a phone', caption: 'Problem list and a review card on a phone' },
    ],
    next: 'Sync progress between devices with a small login, and a weekly report of the topics I forget most.',
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
