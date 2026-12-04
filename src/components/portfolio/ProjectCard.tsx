import Image from "next/image";
import Link from "next/link";
import type { ProjectType } from "../../types/projectType";
import { LuGithub } from "react-icons/lu";
import { ArrowUpRight, ExternalLink } from "lucide-react";

interface ProjectProps {
    project: ProjectType;
    /** Renders the larger variant used on /projects. */
    large?: boolean;
}

const ProjectCard = ({ project, large = false }: ProjectProps) => {
    const { image, name, description, tags, githubLink, liveLink, category, year } = project;

    return (
        <article
            className={`spot-card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 ${
                large ? "" : ""
            }`}
        >
            {/* Screenshot */}
            <div
                className={`relative overflow-hidden bg-linear-to-br from-primary/25 to-accent/25 ${
                    large ? "h-52 sm:h-60" : "h-44"
                }`}
            >
                <Image
                    src={image}
                    alt={`${name} preview`}
                    width={image.width}
                    height={image.height}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95"></div>

                {/* Category + year chips */}
                <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                        {category}
                    </span>
                    {year ? (
                        <span className="rounded-full border border-white/10 bg-black/35 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.1em] text-white/80 backdrop-blur-md">
                            {year}
                        </span>
                    ) : null}
                </div>

                {/* Quick actions that slide up over the image */}
                <div className="absolute bottom-4 right-4 flex translate-y-3 gap-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {liveLink ? (
                        <a
                            href={liveLink}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open ${name} live site`}
                            className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-black/30 transition-transform duration-300 hover:scale-110"
                        >
                            <ExternalLink className="h-4 w-4" />
                        </a>
                    ) : null}
                    {githubLink ? (
                        <a
                            href={githubLink}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open ${name} source code`}
                            className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-black/50 text-white backdrop-blur-md transition-transform duration-300 hover:scale-110"
                        >
                            <LuGithub className="h-4 w-4" />
                        </a>
                    ) : null}
                </div>
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-bold transition-colors duration-300 group-hover:text-primary">
                        {name}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>

                <p className={`mt-2 flex-1 text-sm leading-relaxed text-muted-foreground ${large ? "" : "line-clamp-4"}`}>
                    {description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                    {tags.slice(0, large ? tags.length : 5).map((tag) => (
                        <span
                            key={tag}
                            className="rounded-full border border-border bg-secondary/70 px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors duration-300 group-hover:border-primary/30 group-hover:text-foreground"
                        >
                            {tag}
                        </span>
                    ))}
                    {!large && tags.length > 5 ? (
                        <span className="rounded-full bg-secondary/70 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                            +{tags.length - 5}
                        </span>
                    ) : null}
                </div>

                <div className="mt-5 flex items-center gap-4 border-t border-border pt-4">
                    <Link
                        href={liveLink}
                        target="_blank"
                        className="group/live inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-accent"
                    >
                        <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5" />
                        Live Demo
                    </Link>

                    {githubLink ? (
                        <Link
                            href={githubLink}
                            target="_blank"
                            className="group/code inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
                        >
                            <LuGithub className="h-4 w-4 transition-transform duration-300 group-hover/code:scale-110" />
                            Source
                        </Link>
                    ) : (
                        <span className="text-sm font-medium text-muted-foreground/60">Private repo</span>
                    )}
                </div>
            </div>
        </article>
    );
};

export default ProjectCard;
