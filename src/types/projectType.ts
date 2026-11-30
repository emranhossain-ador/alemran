import type { StaticImageData } from "next/image";

export interface ProjectType{
    image: StaticImageData;
    name: string;
    description: string;
    liveLink: string;
    githubLink: string;
    tags: string[];
}
