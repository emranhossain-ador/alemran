import ProjectCard from "./ProjectCard";

import {projectInfo} from "../../data/project";
import Reveal from "../motion/Reveal";
import SectionHeading from "../SectionHeading";

const FeatureProjectSection = () => {
    return (
        <section id="projects" className="scroll-mt-20 bg-secondary/40 py-24">
            <div className="mx-auto max-w-6xl px-5">
                <SectionHeading
                    eyebrow="Portfolio"
                    title="Featured Projects"
                    subtitle="A selection of products I've designed and built end to end."
                />

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {
                        projectInfo.map((project, i) => (
                            <Reveal key={i} delay={i * 110} className="h-full">
                                <ProjectCard project={project} />
                            </Reveal>
                        ))
                    }
                </div>

            </div>
        </section>
    );
};

export default FeatureProjectSection;
