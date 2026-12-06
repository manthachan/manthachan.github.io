export const profile = {
  name: "Samantha Chan",
  role: "Lead Engineer",
  location: "Hong Kong SAR",
  tagline: "14+ years in engineering",
  badges: ["Hong Kong SAR", "14+ years in engineering", "Web · Mobile · Leadership"],
  about: [
    "I lead engineers building web and mobile products that help people discover and connect with opportunities. My work sits where user needs, product direction and engineering delivery meet.",
    "I care about two things in equal measure: shipping well-built products, and growing the people who build them. I manage and coach engineers, partner closely with Product, Design and Analytics, and work to make how teams build, release and support software better over time.",
  ],
  focusAreas: [
    "Web and mobile product engineering",
    "Technical leadership and decision-making",
    "Engineering management and coaching",
    "Experimentation and analytics (A/B testing)",
    "Cross-team API integration and staged rollouts",
    "Analytics platform rollouts",
  ],
  footer: "Engineering leadership · Product engineering · Mentoring",
};

const CURRENT = "Sep 2022 - Present";
const PREVIOUS = "Jan 2015 - Aug 2022";

export const achievements = [
  {
    period: CURRENT,
    era: "current",
    title: "Leading engineering teams",
    text: "Lead engineers building web and mobile experiences that help people discover and connect with opportunities.",
  },
  {
    period: CURRENT,
    era: "current",
    title: "Growing engineers",
    text: "Manage and coach engineers, with a focus on supporting each person's career development.",
  },
  {
    period: CURRENT,
    era: "current",
    title: "Delivery and engineering practice",
    text: "Guide technical decisions, address delivery risks early, and improve how teams build, release and support their products.",
  },
  {
    period: CURRENT,
    era: "current",
    title: "Turning needs into priorities",
    text: "Partner with Product, Design and Analytics to translate user needs into clear engineering priorities.",
  },
  {
    period: PREVIOUS,
    era: "previous",
    title: "Hands-on technical leadership",
    text: "Provided hands-on technical leadership for search and job discovery experiences.",
  },
  {
    period: PREVIOUS,
    era: "previous",
    title: "Analytics platform rollout",
    text: "Helped lead the rollout of a new analytics platform across multiple Asian markets.",
  },
  {
    period: PREVIOUS,
    era: "previous",
    title: "Experimentation across markets",
    text: "Owned multiple A/B tests across Australia, New Zealand and Asia, contributing to implementation and measurement.",
  },
  {
    period: PREVIOUS,
    era: "previous",
    title: "Unified experience across platforms",
    text: "Worked with web, mobile and platform teams to align API integrations and plan a staged rollout toward a unified experience.",
  },
];

export const experience = [
  { title: "Lead Engineer", period: CURRENT, location: "Hong Kong SAR", bullets: [] },
  {
    title: "Principal Software Engineer",
    period: PREVIOUS,
    bullets: [
      "Provided hands-on technical leadership for search and job discovery experiences",
    ],
  },
  {
    title: "Analyst Programmer",
    period: "Jul 2011 - Nov 2014",
    bullets: [
      "Built corporate websites, portals, mobile sites and Facebook apps for clients",
      "Designed UI and page layouts, and maintained live websites",
      "Prepared project documentation and user guides",
    ],
  },
  {
    title: "Project Specialist",
    period: "Sep 2007 - Sep 2010",
    bullets: [
      "Delivered projects to agreed timeline, budget and quality standards",
      "Partnered with business units across regions to implement solutions",
      "Managed advertising client relationships and provided customer service",
    ],
  },
];

export const skillGroups = [
  {
    label: "Languages / Frameworks",
    items: [
      "TypeScript",
      "JavaScript",
      "React",
      "Node.js",
      "GraphQL",
      "HTML5",
      "CSS",
      "C++",
      "PHP",
      "MySQL",
      "jQuery",
    ],
  },
  {
    label: "Cloud & AI",
    items: ["AWS", "Generative AI and LLM-powered product features"],
  },
  {
    label: "Engineering Tools",
    items: [
      "GitHub",
      "Jira",
      "Confluence",
      "Datadog",
      "Splunk",
      "New Relic",
      "PagerDuty",
      "Snyk",
      "Buildkite",
      "Renovate",
    ],
  },
  {
    label: "Ways of Working",
    items: ["Agile delivery", "Stakeholder management", "OKR planning", "A/B testing"],
  },
  {
    label: "Soft Skills",
    items: [
      "People leadership",
      "Coaching",
      "Cross-regional collaboration",
      "Stakeholder communication",
    ],
  },
];
