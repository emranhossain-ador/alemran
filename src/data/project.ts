import type { ProjectType, ProjectCategory } from "../types/projectType";
import offerZone from "../assets/project-images/offerzone.png";
import shebaZone from "../assets/project-images/sheba-zone.png";
import devstack from "../assets/project-images/devstack.png";
import upliftly from "../assets/project-images/upliftly.png";
import rentivo from "../assets/project-images/rentivo.png";

export const projectInfo: ProjectType[] = [
    {
        image: offerZone,
        name: "OfferZone",
        description:
            "A modern, fully responsive e-commerce platform built with PHP, Laravel, Livewire, Alpine.js, and Tailwind CSS, featuring a clean UI and optimized mobile experience.",
        liveLink: "https://offerzonebd.com",
        githubLink: "https://github.com/emranhossain-ador/offerzonebd",
        tags: ["PHP", "Laravel", "Livewire", "Alpine.js", "Tailwind CSS"],
        category: "E-commerce",
        featured: true,
        year: "2026",
    },
    {
        image: shebaZone,
        name: "Sheba Zone",
        description:
            "A modern, fully responsive e-commerce platform built with PHP, Laravel, Livewire, Alpine.js, and Tailwind CSS, featuring a clean UI and optimized mobile experience.",
        liveLink: "https://sheba.phplime.com/",
        githubLink: "",
        tags: ["PHP", "Laravel", "Livewire", "Alpine.js", "Tailwind CSS"],
        category: "E-commerce",
        year: "2025",
    },
    {
        image: devstack,
        name: "Devstack",
        description:
            "A modern, fully responsive dev stack sharing platform built with React, TypeScript, Tailwind CSS, and daisyUI, featuring server-side rendering, API routes, and a clean, professional UI.",
        liveLink: "https://devstack-liard.vercel.app/",
        githubLink: "https://github.com/emranhossain-ador/devstack",
        tags: ["React", "TypeScript", "Tailwind CSS", "DaisyUI"],
        category: "Frontend",
        year: "2026",
    },
    {
        image: upliftly,
        name: "Upliftly",
        description:
            "Upliftly is a social development events platform that connects people who want to make a positive impact on their communities. Users can discover social events, join volunteer activities, and organize initiatives to create a better and more sustainable world.",
        liveLink: "https://upliftly-seven.vercel.app",
        githubLink: "https://github.com/emranhossain-ador/upliftly-client",
        tags: [
            "React",
            "TypeScript",
            "Tailwind CSS",
            "shadcn/ui",
            "Next.js",
            "Lucide React",
            "Better Auth",
            "Node.js",
            "Express.js",
            "MongoDB",
        ],
        category: "Full Stack",
        featured: true,
        year: "2026",
    },
    {
        image: rentivo,
        name: "Rentivo",
        description:
            "A full-stack equipment rental marketplace where users can explore, rent, and manage equipment with secure authentication, online payments, and role-based dashboards.",
        liveLink: "https://rentivo-liart.vercel.app",
        githubLink: "https://github.com/emranhossain-ador/rentivo-client",
        tags: [
            "Next.js",
            "React.js",
            "TypeScript",
            "Tailwind CSS",
            "shadcn/ui",
            "Lucide React",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Better Auth",
            "Stripe",
            "REST API",
            "Git",
            "GitHub",
        ],
        category: "Full Stack",
        featured: true,
        year: "2026",
    },
];

/** Unique categories in display order, derived from the data. */
export const projectCategories: ProjectCategory[] = [
    "Full Stack",
    "E-commerce",
    "Frontend",
];

export const featuredProjects = projectInfo.filter((project) => project.featured);
