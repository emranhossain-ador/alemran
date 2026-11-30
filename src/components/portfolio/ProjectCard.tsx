import Image from "next/image";
import type { ProjectType } from "../../types/projectType";
import Link from "next/link";
import { LuGithub } from "react-icons/lu";
import { ExternalLink } from "lucide-react";

interface ProjectProps {
    project: ProjectType;
}

const ProjectCard = ({ project }: ProjectProps) => {

    const { image, name, description, tags, githubLink, liveLink } = project;

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10" >
            <div className="relative h-44 overflow-hidden bg-linear-to-br from-primary/25 to-accent/25">
                <Image src={image} alt={name} width={image.width} height={image.height} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
            </div>

            <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold transition-colors duration-300 group-hover:text-primary">{name}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                    {
                        tags.map((tag, i) =>
                            <span key={i} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground transition-all duration-300 group-hover:-translate-y-0.5">{tag}</span>
                        )
                    }
                </div>
                <div className="mt-5 flex gap-3">
                    <Link href={liveLink} target="_blank" className="group/live inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-accent">
                        <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5" />
                        Live Demo
                    </Link>
                    <Link href={githubLink} target="_blank" className="group/code inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground">
                        <LuGithub className=" h-4 w-4 transition-transform duration-300 group-hover/code:scale-110" />
                        Code
                    </Link>
                </div>
            </div>
        </article>
    );
};

export default ProjectCard;