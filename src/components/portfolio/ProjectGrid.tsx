"use client";

import { useMemo, useState } from "react";
import { Search, SearchX, SlidersHorizontal } from "lucide-react";
import ProjectCard from "./ProjectCard";
import Reveal from "../motion/Reveal";
import { projectCategories, projectInfo } from "../../data/project";

type Filter = "All" | (typeof projectCategories)[number];

const filters: Filter[] = ["All", ...projectCategories];

/**
 * Searchable, filterable project gallery. Filtering remounts the cards so the
 * staggered reveal replays — the grid visibly re-arranges instead of snapping.
 */
const ProjectGrid = () => {
    const [active, setActive] = useState<Filter>("All");
    const [query, setQuery] = useState("");

    const visible = useMemo(() => {
        const needle = query.trim().toLowerCase();

        return projectInfo.filter((project) => {
            const matchesCategory = active === "All" || project.category === active;
            if (!matchesCategory) return false;
            if (!needle) return true;

            return (
                project.name.toLowerCase().includes(needle) ||
                project.description.toLowerCase().includes(needle) ||
                project.tags.some((tag) => tag.toLowerCase().includes(needle))
            );
        });
    }, [active, query]);

    return (
        <div>
            {/* Controls */}
            <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="mr-1 hidden items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground sm:flex">
                        <SlidersHorizontal className="h-3.5 w-3.5" />
                        Filter
                    </span>
                    {filters.map((filter) => {
                        const isActive = active === filter;
                        return (
                            <button
                                key={filter}
                                type="button"
                                onClick={() => setActive(filter)}
                                aria-pressed={isActive}
                                className={`relative cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm ${isActive
                                    ? "border-primary/50 bg-primary text-primary-foreground shadow-[0_0_20px_-6px_var(--primary)]"
                                    : "border-border bg-card/60 text-muted-foreground hover:-translate-y-0.5 hover:border-primary/40 hover:text-foreground"
                                    }`}
                            >
                                {filter}
                                <span
                                    className={`ml-2 font-mono text-[10px] ${isActive ? "text-primary-foreground/70" : "text-muted-foreground/70"}`}
                                >
                                    {filter === "All"
                                        ? projectInfo.length
                                        : projectInfo.filter((p) => p.category === filter).length}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Search */}
                <div className="relative w-full lg:w-80">
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 z-999 -translate-y-1/2 text-muted-foreground " />
                    <input
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Search projects or tech…"
                        aria-label="Search projects"
                        className="w-full rounded-full border border-border bg-card/70 py-3 pl-11 pr-4 text-sm outline-none backdrop-blur-md transition-all duration-300 placeholder:text-muted-foreground/70 focus:border-primary/60 focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_16%,transparent)]"
                    />
                </div>
            </div>

            {/* Result meta */}
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Showing{" "}
                <span className="text-primary">
                    {String(visible.length).padStart(2, "0")}
                </span>{" "}
                of {String(projectInfo.length).padStart(2, "0")} projects
            </p>

            {/* Grid */}
            {visible.length > 0 ? (
                <div key={`${active}-${query}`} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {visible.map((project, i) => (
                        <Reveal key={project.name} delay={i * 90} className="h-full">
                            <ProjectCard project={project} large />
                        </Reveal>
                    ))}
                </div>
            ) : (
                <Reveal className="grid place-items-center rounded-3xl border border-dashed border-border bg-card/40 px-6 py-20 text-center">
                    <span className="grid h-16 w-16 place-items-center rounded-2xl bg-secondary text-muted-foreground">
                        <SearchX className="h-7 w-7" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold">No projects match</h3>
                    <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                        Nothing found for “{query || active}”. Try another keyword or reset the filter.
                    </p>
                    <button
                        type="button"
                        onClick={() => {
                            setQuery("");
                            setActive("All");
                        }}
                        className="mt-6 cursor-pointer rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
                    >
                        Reset filters
                    </button>
                </Reveal>
            )}
        </div>
    );
};

export default ProjectGrid;
