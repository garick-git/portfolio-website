import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import wegoImg from "@/public/wegoImg.png";
import { LuCode, LuUsers} from "react-icons/lu";
import pokemonImg from "@/public/pokemonImg.png";
import worklinkImg from "@/public/worklinkImg.png";
import hooplogicImg from "@/public/hooplogicImg.png";
import huntsyncImg from "@/public/huntsyncImg.png";
import phoebeImg from "@/public/phoebe.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const projectsData = [
  {
    title: "Phoebe",
    description:
      "A satellite-viewing app that tells you when to go outside to see the ISS, Tiangong, or Hubble, and whether clouds will get in the way. I built all of it, including a live 3D globe of about 16,700 satellites, the Django and PostgreSQL back end, the AWS deployment with CI/CD, and Ask Phoebe, an AI assistant that answers questions in plain English and checks its numbers against real data.",
    tags: ["Django", "PostgreSQL", "Next.js", "TypeScript", "AWS", "GitHub Actions"],
    imageUrl: phoebeImg,
    href: "https://github.com/garick-git/phoebe",
  },
  {
    title: "Hunt-Sync API Audit",
    description:
      "An AI-assisted security audit of HuntSync, a hunting-club management platform. I designed the testing process, ran every one of its 152 API endpoints through it with pytest, grew the test suite by 500+ tests, and found defects in 68 endpoints, including payment and safety features, each documented with a failing test and a suggested fix for the founding engineer.",
    tags: ["Python", "Django", "PostgreSQL", "pytest", "Docker", "Claude"],
    imageUrl: huntsyncImg,
    href: "https://huntsafetechnologies.com/",
  },
  {
    title: "Pokémon Gallery",
    description:
      "A simple Pokémon gallery built with Next.js, TypeScript, and Tailwind CSS on top of the PokéAPI. Uses a two-step fetch that loads all requests in parallel, interfaces modeled on the real API response, and explicit loading and error states. WCAG Accessible with ARIA live regions, alert roles, and alt text.",
    tags: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Vercel"],
    imageUrl: pokemonImg,
    href: "https://github.com/garick-git/pokemon-gallery",
  },
  {
    title: "HoopLogic",
    description:
      "A full-stack basketball analytics app. I cut stat load times by 14 seconds across 7,000+ players, synced 90,000+ games of data weekly from a third-party REST API into MySQL through a CI/CD pipeline, and built interactive D3.js charts for player metrics.",
    tags: ["React", "Python", "Flask", "MySQL", "D3.js", "REST API"],
    imageUrl: hooplogicImg,
    href: "https://github.com/garick-git/hooplogic",
  },
  {
    title: "WeGo",
    description:
      "A Transportation-as-a-Service simulation modeling autonomous vaccine delivery to a hospital with real-time order tracking. I built the entire front end, helped shape the API responses it consumed, and worked in 8 Scrum sprints on a 7-person team.",
    tags: ["JavaScript", "Python", "Mapbox", "NoSQL"],
    imageUrl: wegoImg,
    href: "https://github.com/garick-git/wego",
  },
  {
    title: "WorkLink",
    description:
      "A task-delegation ERP app, where managers create organizations, assign work, and track progress, with a separate employee view for updating assignments. I built both interfaces.",
    tags: ["React", "JavaScript", "HTML5", "CSS3"],
    imageUrl: worklinkImg,
    href: "https://github.com/garick-git/worklink",
  },
] as const;

// Ordered by category: languages, front end, back end, testing, infra/tools, other
export const skillsData = [
  "TypeScript",
  "Python",
  "React",
  "Next.js",
  "Django",
  "PostgreSQL",
  "AWS",
  "Docker",
  "GitHub Actions",
  "REST APIs",
  "SQL",
  "Claude API",
  "Tailwind CSS",
  "JavaScript",
  // "Flask",
  "D3.js",
  // "GraphQL",
  "WebSockets",
  // "Stripe",
  "Vitest",
  "pytest",
  "Playwright",
  "Git",
  // "SAP S/4HANA",
] as const;

// Newest first
export const experiencesData = [
  {
    title: "Product Engineer",
    location: "Austin, TX",
    description:
      "At The Internet of Team, I'm a product engineer building DigiMEP, an HVAC diagnostics platform that turns field readings into verified repairs and equipment insights. I work across the full stack, from the technicians' mobile field app and the office web portal to the API, database, and integrations behind them, and I help shape the roadmap by turning feedback from technicians and customers into shipped features.",
    icon: React.createElement(LuCode),
    date: "2026 - Present",
  },
  {
    title: "Front-End Software Engineer",
    location: "Austin, TX",
    description:
      "As the sole front-end developer at Jeff Martin Auctioneers, I led the replacement of a legacy ERP with a Dockerized Next.js and TypeScript system, building 176 React components and working with backend engineers on REST API design for 8 services. I interviewed staff to shape Figma designs, owned 2 WCAG accessibility epics, maintained a 50+ test Vitest suite, and built a WebSocket-powered live auction display with Dolby livestreaming.",
    icon: React.createElement(LuCode),
    date: "2024 - 2026",
  },
  {
    title: "Web Development Intern",
    location: "Austin, TX",
    description:
      "At Cooledtured, an e-commerce company, I refactored a legacy front end into a modern React, TypeScript, GraphQL, and Tailwind UI on a Shopify Hydrogen headless storefront, building new components and pages, resolving 9 tickets, and reviewing code across 15 pull requests alongside senior engineers and designers.",
    icon: React.createElement(LuCode),
    date: "2023 - 2024",
  },
  {
    title: "Lead Guest Relations Agent",
    location: "Austin, TX",
    description:
      "At St. Edward's University, I was promoted to Lead Guest Relations Agent within a year, training 6+ new student staff and running scheduling and project planning for a team of 4. I coordinated directly with the Assistant Director of Events on 15+ third-party arrivals across 25+ event spaces and 200+ setups, resolved issues on call in English and Spanish, and contributed to $400K+ in conference revenue and 500+ events over two years.",
    icon: React.createElement(LuUsers),
    date: "2022 - 2024",
  },
  {
    title: "Full-Stack Software Intern",
    location: "Austin, TX",
    description:
      "At Renzoe Box, an Austin beauty-tech startup, I supported CRUD work in a React, Flask, and SQL stack and AWS infrastructure (Amplify, S3, Lambda) under senior engineers, and cut post-release defects by 50% through linting, Git-based code reviews, and documentation across 8 sprints.",
    icon: React.createElement(LuCode),
    date: "2022",
  },
  {
    title: "SAP Intern I & II",
    location: "Santiago, Chile",
    description:
      "At ERP Chile, I configured SAP S/4HANA HR and payroll modules for an international company, designing organizational structures, managing personnel and payroll data, and writing ABAP queries to make reporting faster.",
    icon: React.createElement(CgWorkAlt),
    date: "2021 - 2022",
  },
] as const;