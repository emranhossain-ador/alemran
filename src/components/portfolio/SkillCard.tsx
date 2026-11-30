import type { SkillType } from "../../types/skillType";
import SkillBar from "../motion/SkillBar";

interface SkillProps {
    skill: SkillType;
}

const SkillCard = ({ skill }: SkillProps) => {
    return (
        <div className="group h-full rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10">
            <h3 className="text-center font-display text-2xl font-bold transition-colors duration-300 group-hover:text-primary">{skill.title}</h3>
            <div className="mt-7 space-y-5">

                {
                    skill.skills.map((s, index) => (
                        <SkillBar key={s.techName} name={s.techName} percent={s.persent} delay={index * 90} />
                    ))
                }

            </div>
        </div>
    );
};

export default SkillCard;
