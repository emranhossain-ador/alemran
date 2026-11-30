import SkillCard from "./SkillCard";
import { skillsData } from "../../data/skills";
import Reveal from "../motion/Reveal";
import SectionHeading from "../SectionHeading";

const SkillSection = () => {
    return (
        <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
            <SectionHeading
                eyebrow="Expertise"
                title="Skills & Technologies"
                subtitle="The tools and technologies I use to bring ideas to life. Hover a skill for details."
            />

            <div className="grid gap-6 md:grid-cols-3">

                {
                    skillsData.map((skill, i) => (
                        <Reveal key={i} delay={i * 110} className="h-full">
                            <SkillCard skill={skill} />
                        </Reveal>
                    ))
                }

            </div>


        </section>
    );
};

export default SkillSection;
