/**
 * Everything the site says lives in this file.
 *
 * To update your portfolio, edit the text here. The components read from
 * these objects, so you never have to touch markup to change a sentence,
 * add a skill or add a project.
 */

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

/** One of the four accent colors. Each theme defines what they look like. */
export type AccentColor = 'accent1' | 'accent2' | 'accent3' | 'accent4';

export type Fact = {
  label: string;
  /** Shown large, in the serif font. */
  value: string;
  /** Optional smaller lines under the value. */
  details?: string[];
  color: AccentColor;
};

export type ProjectImage = {
  /** Path inside /public. */
  src: string;
  alt: string;
  /** Intrinsic size of the image file, used by next/image to avoid layout shift. */
  width: number;
  height: number;
  /** "desktop" crops to a 16:10 window; "phone" shows the full screen in a phone frame. */
  frame: 'desktop' | 'phone';
};

export type Project = {
  /** Stable id, used for React keys and accessibility labels. */
  id: string;
  title: string;
  /** Short category, e.g. "AI product". */
  kind: string;
  year: string;
  /** One or two sentences shown on the project card. */
  summary: string;
  stack: string;
  problem: string;
  approach: string;
  learned: string;
  liveUrl?: string;
  codeUrl?: string;
  image?: ProjectImage;
  /**
   * For projects without a screenshot yet: shows a simple illustration
   * labeled "Prototype in progress" so the details panel stays balanced.
   */
  showPrototypePreview?: boolean;
  /** Shown in a "Currently working on" box when present. */
  currentlyWorkingOn?: string[];
  /** Color of the strip across the top of the card. */
  color: AccentColor;
};

/* ------------------------------------------------------------------ */
/* About me                                                            */
/* ------------------------------------------------------------------ */

export const profile = {
  name: 'Ipsita Rao',
  role: 'Full-stack developer',
  location: 'New York City & Jersey City',
  intro:
    'Full-stack developer with five years of experience building production web and mobile applications in React, TypeScript and Node.js. I take features from ambiguous requirements to shipped products, from reusable component libraries and API integrations to AI features built on LLM APIs, with structured outputs and evaluation to keep them reliable.',
  email: 'ipsita.rao@gmail.com',
  resumeUrl: '/resume.pdf',
  linkedinUrl: 'https://www.linkedin.com/in/ipsita-rao',
  githubUrl: 'https://github.com/ipsita999',
};

/** The three tiles to the right of the intro. */
export const facts: Fact[] = [
  {
    label: 'Open to',
    value: 'Full-stack and frontend roles, NYC or remote',
    color: 'accent1',
  },
  {
    label: 'Stack',
    value: 'React, TypeScript, Next.js, Node.js, PostgreSQL, Flutter',
    details: [
      'LLM integration with the Claude API and Zod structured outputs',
      'Real-time updates over WebSockets',
      'Testing with Vitest, Jest and Playwright',
    ],
    color: 'accent2',
  },
  {
    label: 'Tools',
    value: 'Git, Figma, Jira, Salesforce, Vercel, Claude Code, Cursor',
    color: 'accent3',
  },
];

export const background = {
  label: 'Background',
  text: "Studied psychology and cognitive science, then trained as a software engineer through General Assembly's Software Engineering Immersive. I bring a research-minded, user-first approach to every build.",
  color: 'accent4' as AccentColor,
};

export const mostRecently = {
  label: 'Most recently',
  organization: 'New York Film Academy',
  summary: 'Student portal, campus mobile app and Salesforce systems',
};

/** The contact section near the bottom of the page. */
export const contact = {
  label: 'Contact',
  /** The heading is split so the last part can be set in italics. */
  heading: "Let's work",
  headingEmphasis: 'together.',
  text: "I'm open to full-stack and frontend roles in New York City or remote. Send a note here, or reach me directly.",
};

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

/**
 * Shown in this order. The first project is featured in the hero and is
 * selected when the page loads.
 */
export const projects: Project[] = [
  {
    id: 'whats-ticking',
    title: "What's Ticking",
    kind: 'AI product',
    year: '2026',
    summary:
      "A stock market app for people who don't speak finance. Ask in plain English and get answers built from real market data.",
    stack: 'React · TypeScript · Claude API',
    problem:
      'Most finance tools assume you already know the jargon, and general-purpose chatbots can return inaccurate figures.',
    approach:
      'Claude sorts each question into one of seven validated intents, and my own code answers it from a 1,000-stock dataset, so the words never contradict the data.',
    learned:
      'The hardest issues surfaced at system boundaries. An evaluation suite raised routing accuracy from 74% to 93%, and search became 40 times faster across 31,000 symbols.',
    liveUrl: 'https://whatsticking.vercel.app',
    codeUrl: 'https://github.com/ipsita999/ticker-app',
    image: {
      src: '/img/wt.jpg',
      alt: "Screenshot of What's Ticking",
      width: 1440,
      height: 900,
      frame: 'desktop',
    },
    currentlyWorkingOn: [
      'Follow-up questions that remember the conversation, so you can ask "what about Apple?" next',
      'Price history charts and side-by-side stock comparisons',
      'A daily market brief in plain English, with a sector heatmap',
    ],
    color: 'accent1',
  },
  {
    id: 'food-crawl',
    title: 'Food Crawl App',
    kind: 'Mobile web',
    year: '2026',
    summary: 'A shared companion for a group food crawl through Jackson Heights.',
    stack: 'JavaScript · Netlify Functions',
    problem:
      'Group food crawls fall apart in a group chat: nobody knows the route, the hours, or where everyone is.',
    approach:
      "Friends join one shared crawl, follow the route with hours for every stop, rank places by category, complete side quests and add stops when plans change. Rankings and new stops sync across everyone's phones through Netlify Functions, so nobody needs an account.",
    learned: 'Designing for a phone in one hand on a busy sidewalk, where every tap has to count.',
    liveUrl: 'https://ipsis-food-crawl.netlify.app',
    image: {
      src: '/img/fc.jpg',
      alt: 'Screenshot of Food Crawl App',
      width: 780,
      height: 1688,
      frame: 'phone',
    },
    currentlyWorkingOn: [
      'A reusable template so any group can launch its own themed crawl in minutes',
      'A side-quest passport with check-ins at each stop',
      'A scavenger hunt mode for run clubs and community events',
    ],
    color: 'accent2',
  },
  {
    id: 'whenever',
    title: 'Whenever',
    kind: 'In progress',
    year: '2026',
    summary: 'A friendlier way for groups to find a day that works.',
    stack: 'Next.js · TypeScript · PostgreSQL · Google Calendar API',
    problem:
      'Scheduling polls are clunky on phones and make people share more of their calendar than they want to.',
    approach:
      "Pick your availability in a few taps and see the best days at a glance. Everyone joins through one group link with no accounts, and Google Calendar's free/busy API shares when you're busy without revealing what you're doing.",
    learned:
      'In active development: currently prototyping the touch-friendly availability grid and privacy-first free/busy calendar sync.',
    showPrototypePreview: true,
    color: 'accent3',
  },
];
