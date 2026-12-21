/**
 * portfolio.config.ts, made with the form at /builder.
 *
 * Everything on your page comes from this file. To change something, use the
 * form again and paste the new version over this one. On another device, load
 * this file in step 1 of the form first.
 *
 * Photos, videos and your CV go in the /public folder.
 * "/me.jpg" means the file public/me.jpg.
 */
import { definePortfolio } from "@/lib/config/define";

export default definePortfolio({
  // Fallback content for anything left out: "developer" | "designer" | "videoCreator"
  preset: "developer",
  // Themes: "mono" | "ocean" | "forest" | "sunset" | "orchid". colorMode: "light" | "dark" | "system"
  site: {
    url: "",
    language: "en",
    theme: "ocean",
    colorMode: "dark",
    showModeToggle: true,
    showThemePicker: false,
    showPresetSwitcher: false,
    blog: false,
    keywords: ["portfolio"],
  },
  // true = show, false = hide. Empty sections hide on their own.
  sections: {
    hero: true,
    projects: true,
    about: true,
    services: true,
    experience: true,
    education: true,
    skills: true,
    certifications: true,
    testimonials: true,
    contact: true,
  },
  // Your details
  profile: {
    name: "Christian Ekong",
    role: "AI Automation Specialist",
    location: "Remote",
    avatar: "/photo.jpg",
    availability: "Open to new projects",
  },
  hero: {
    greeting: "{firstName} makes videos and automates the work behind them.",
    intro: "I'm an AI video and automation specialist in Nigeria. I help businesses make short-form video, run ads and automate repetitive marketing work.",
    buttons: [
      { label: "See my work", href: "#projects" },
      { label: "Get in touch", href: "#contact" },
    ],
  },
  about: {
    body: "I've been making entertainment videos since 2020, and they've passed **1 billion views** in total.\n\nI now handle AI video automation for companies and businesses, and currently do this for a real estate company in Lagos. I've been running Facebook ads since 2019 and added TikTok ads in 2024. Our campaigns bring in at least **200 leads a day**, and the real estate videos I've edited have passed **10 million organic views**.\n\nI also build my own tools. One is a Make.com automation that posts to my LinkedIn. Another is Arcane Gambit, a 3D wizard chess app I made to learn how to ship a full product.\n\nIf you need videos, ads or an automation built, email me at create4chris@gmail.com.",
  },
  services: { subtitle: "Ways I can help your team.", items: [] },
  experience: { items: [] },
  education: {
    items: [
      {
        school: "University of Lagos",
        degree: "BSc Artificial Intelligence",
        start: "2021",
        end: "2025",
        href: "unilag.edu.ng",
      },
    ],
  },
  skills: { groups: [] },
  projects: { layout: "list", items: [] },
  certifications: { items: [] },
  testimonials: { items: [] },
  contact: {
    message: "Have a project in mind? Send me an email and I'll reply within two working days.",
    email: "create4chris@gmail.com",
  },
  socials: [
    {
      icon: "github",
      url: "https://github.com/create4chris-source",
      label: "GitHub",
      showInNav: true,
    },
    { icon: "email", url: "create4chris@gmail.com", label: "Email" },
  ],
});
