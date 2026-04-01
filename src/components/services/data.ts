export const SERVICES = [
  {
    slug: "software",
    title: "Custom Software Development",
    tag: "Web · APIs · Integrations",
    description:
      "Design and build robust web applications, internal tools, and integrations that match your business workflows.",
    longDescription:
      "We deliver end-to-end custom software tailored to your processes. From greenfield web apps and REST/GraphQL APIs to legacy integrations and internal tools, we focus on maintainable architecture, clear documentation, and smooth handoffs so your team can own the product long after launch.",
    highlights: [
      "Web applications (React, Next.js, Node, etc.)",
      "API design and integration",
      "Internal tools and dashboards",
      "Legacy modernization and refactors",
    ],
  },
  {
    slug: "mobile-app",
    title: "Mobile App Development",
    tag: "iOS · Android · Cross‑platform",
    description:
      "From MVPs to production apps, we craft performant mobile experiences that stay in sync with your backend.",
    longDescription:
      "YetFix builds native and cross-platform mobile apps that feel fast and reliable. We work with your existing APIs or help define new ones, so your app and backend evolve together. Whether you need an MVP to validate an idea or a production app with offline support and push notifications, we can get you there.",
    highlights: [
      "iOS and Android native or React Native / Flutter",
      "API integration and offline-first design",
      "App Store and Play Store submission support",
      "Ongoing maintenance and updates",
    ],
  },
  {
    slug: "ui-ux",
    title: "UI/UX Design",
    tag: "Product · Dashboard · Marketing",
    description:
      "Research‑driven interfaces that are clear, fast to learn, and enjoyable for the people who use them every day.",
    longDescription:
      "Our design practice combines user research, information architecture, and visual design to create interfaces that solve real problems. We work on product UIs, admin dashboards, marketing sites, and design systems so your brand and product experience stay consistent and scalable.",
    highlights: [
      "User research and usability testing",
      "Wireframes, prototypes, and high-fidelity UI",
      "Design systems and component libraries",
      "Collaboration with your dev team for handoff",
    ],
  },
  {
    slug: "staff-augmentation",
    title: "Staff Augmentation",
    tag: "Engineers · Designers · PMs",
    description:
      "Plug experienced YetFix talent into your team to accelerate delivery without compromising on quality.",
    longDescription:
      "When you need extra capacity or specific skills without a long-term hire, we provide vetted engineers, designers, and product leads who slot into your workflows. They work in your tools, follow your processes, and communicate in your time zone so you can ship faster while keeping quality high.",
    highlights: [
      "Frontend, backend, and full-stack engineers",
      "UI/UX designers and product managers",
      "Flexible engagement (project or ongoing)",
      "Seamless collaboration with your team",
    ],
  },
] as const;

export type ServiceSlug = (typeof SERVICES)[number]["slug"];

export function getServiceBySlug(slug: string) {
  return SERVICES.find((s) => s.slug === slug) ?? null;
}
