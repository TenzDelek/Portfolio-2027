export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const site = {
  name: "Tenzin Delek",
  role: "Design Engineer",
  description: "Digital Garage of Tenzin Delek",
  bio: "Design engineer based in India, working at WeBuddhist. Crafts and writings about my journey in tech and life.",
  email: "tibetdelek@gmail.com",
  twitterHandle: "@delek101",
  links: {
    x: "https://x.com/delek101",
    linkedin: "https://www.linkedin.com/in/tenzdelek/",
    github: "https://github.com/TenzDelek",
    medium: "https://medium.com/@tibetdelek",
  },
} as const;

export const socialProfiles = Object.values(site.links);
