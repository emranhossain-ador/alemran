import Link from "next/link";
import SkillCard from "./SkillCard";
import { skillsData } from "../../data/skills";
import Reveal from "../motion/Reveal";
import SectionHeading from "../SectionHeading";
import { ArrowRight } from "lucide-react";

const SkillSection = () => {
    return (
        <section
            id="skills"
            className="relative scroll-mt-24 border-y border-border bg-secondary/40 py-24 sm:py-28"
        >
            <div className="pointer-events-none absolute inset-0 bg-mesh opacity-35" aria-hidden />

            <div className="relative mx-auto max-w-7xl px-5">
                <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <SectionHeading
                        align="left"
                        className="mb-0! max-w-xl! lg:max-w-2xl"
                        eyebrow="Expertise"
                        title={
                            <>
                                Skills &amp; <span className="text-gradient">technologies</span>
                            </>
                        }
                        subtitle="The tools and technologies I use to bring ideas to life. Hover a skill for details."
                    />

                    <Reveal delay={120} className="hidden lg:block">
                        <Link
                            href="/resume"
                            transitionTypes={["nav-forward"]}
                            className="group inline-flex items-center gap-2 rounded-xl border border-border bg-card/70 px-6 py-3.5 text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
                        >
                            See full resume
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </Reveal>
                </div>

                <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {skillsData.map((skill, i) => (
                        <Reveal key={skill.title} delay={i * 100} className="h-full">
                            <SkillCard skill={skill} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SkillSection;
