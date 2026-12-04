import type { StaticImageData } from "next/image";

export type ProjectCategory = "E-commerce" | "Frontend" | "Full Stack";

export interface ProjectType {
    image: StaticImageData;
    name: string;
    description: string;
    liveLink: string;
    githubLink: string;
    tags: string[];
    /** Drives the filter chips on /projects. */
    category: ProjectCategory;
    /** Shown on the home page's featured grid. */
    featured?: boolean;
    /** Optional timeline marker. */
    year?: string;
}
