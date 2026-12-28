export const ABOUT_IDS = {
  MAIN_CONTENT: "about-main-content",
  HEADLINE: "about-headline",
  STATS_CARD: "about-stats-card",
  COLLAGE: "about-collage",
  STORY_HEADING: "about-story-heading",
} as const;

export const ABOUT_ASSETS = {
  HERO_TEAM: "/assets/about/hero-team.webp",
  TEAM_WORKSPACE: "/assets/about/team-workspace.webp",
  TEAM_BOARDROOM: "/assets/about/team-boardroom.webp",
  TEAM_PLANNING: "/assets/about/team-planning.webp",
  TEAM_REVIEW: "/assets/about/team-review.webp",
  TEAM_CELEBRATION: "/assets/about/team-celebration.webp",
} as const;

export const ABOUT_IMAGE_SIZES = {
  HERO: "(max-width: 1536px) 100vw, 1536px",
  COLLAGE: "(max-width: 1024px) 100vw, 41vw",
  STORY: "(max-width: 1024px) 100vw, 50vw",
} as const;

export const ABOUT_COPY = {
  SKIP_TO_CONTENT: "Skip to main content",
  HEADLINE_START: "Connecting Fashion,",
  HEADLINE_ACCENT: "Celebrating Culture,",
  HEADLINE_END: "and Empowering Communities.",
  HERO_IMAGE_ALT: "Six smiling teammates gathered around a laptop in an office",
  INSIGHT_TITLE: "We combine insight",
  INSIGHT_BODY:
    "Empowering style to inspire, connect, and create opportunities.",
  CREATE_STORE_CTA: "Create Store",
  COLLAGE_ARIA: "Who we are",
  STATEMENT:
    "At Labiso, we are passionate about celebrating modest fashion, empowering independent sellers, and bringing communities together through unique styles that inspire confidence, express individuality, and create meaningful connections.",
} as const;

export const ABOUT_SEO = {
  TITLE: "About Us | Labiso",
  DESCRIPTION:
    "Labiso connects modest fashion, culture, and community. Learn how we empower independent sellers of new and pre-loved modest wear.",
} as const;
