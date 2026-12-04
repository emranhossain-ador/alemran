import Link from "next/link";
import ProjectCard from "./ProjectCard";
import { featuredProjects } from "../../data/project";
import Reveal from "../motion/Reveal";
import SectionHeading from "../SectionHeading";
import { ArrowRight } from "lucide-react";

const FeatureProjectSection = () => {
    return (
        <section id="projects" className="relative scroll-mt-24 py-24 sm:py-28">
            <div className="mx-auto max-w-7xl px-5">
                <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <SectionHeading
                        align="left"
                        className="mb-0! max-w-xl! lg:max-w-2xl"
                        eyebrow="Portfolio"
                        title={
                            <>
                                Featured <span className="text-gradient">projects</span>
                            </>
                        }
                        subtitle="A selection of products I've designed and built end to end."
                    />

                    <Reveal delay={120} className="hidden lg:block">
                        <Link
                            href="/projects"
                            transitionTypes={["nav-forward"]}
                            className="group inline-flex items-center gap-2 rounded-xl border border-border bg-card/70 px-6 py-3.5 text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
                        >
                            View all projects
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </Reveal>
                </div>

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {featuredProjects.map((project, i) => (
                        <Reveal key={project.name} delay={i * 110} className="h-full">
                            <ProjectCard project={project} />
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={200} className="mt-10 lg:hidden">
                    <Link
                        href="/projects"
                        transitionTypes={["nav-forward"]}
                        className="group flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-sm font-bold text-primary-foreground shadow-[0_0_24px_-6px_var(--primary)] transition-all duration-300 hover:brightness-110"
                    >
                        View all projects
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </Reveal>
            </div>
        </section>
    );
};

export default FeatureProjectSection;
