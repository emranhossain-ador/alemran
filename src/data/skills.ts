import type { SkillType } from "../types/skillType";


export const skillsData: SkillType[] = [
    {
        title: "Frontend",
        skills: [
            { techName: "React.js", persent: 40 },
            { techName: "Next.js", persent: 40 },
            { techName: "JavaScript", persent: 75 },
            { techName: "TypeScript", persent: 50 },
            { techName: "Tailwind CSS", persent: 95 },
            { techName: "Bootstrap", persent: 95 },
        ],
    },
    {
        title: "Backend & Database",
        skills: [
            { techName: "PHP", persent: 75 },
            { techName: "Laravel", persent: 75 },
            { techName: "Livewire", persent: 65 },
            { techName: "Node.js", persent: 30 },
            { techName: "Express.js", persent: 40 },
            { techName: "MySQL", persent: 80 },
            { techName: "MongoDB", persent: 50 },
        ],
    },
    {
        title: "Authentication & Payment",
        skills: [
            { techName: "Better Auth", persent: 50 },
            { techName: "JWT", persent: 60 },
            { techName: "Stripe", persent: 40 },
            { techName: "REST API", persent: 70 },
        ],
    },
    {
        title: "Tools & DevOps",
        skills: [
            { techName: "Git", persent: 60 },
            { techName: "GitHub", persent: 75 },
            { techName: "Vercel", persent: 70 },
            { techName: "Netlify", persent: 70 },
        ],
    },
];
