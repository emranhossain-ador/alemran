import {
    SiExpress,
    SiJavascript,
    SiJsonwebtokens,
    SiLaravel,
    SiMongodb,
    SiMysql,
    SiNextdotjs,
    SiNodedotjs,
    SiPhp,
    SiReact,
    SiStripe,
    SiTailwindcss,
    SiTypescript,
} from "react-icons/si";
import { ShieldCheck } from "lucide-react";
import type { TechnologyType } from "../types/technologyType";
import { FaBootstrap } from "react-icons/fa";

export const technologies: TechnologyType[] = [
    { name: "React.js", icon: SiReact, color: "#61DAFB" },
    { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
    { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
    { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
    { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
    { name: "PHP", icon: SiPhp, color: "#777BB4" },
    { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    { name: "Bootstrap", icon: FaBootstrap, color: "#563D7C" },
    { name: "Better Auth", icon: ShieldCheck, color: "#2DD4BF" },
    { name: "JWT", icon: SiJsonwebtokens, color: "#2DD4BF" },
    { name: "Stripe", icon: SiStripe, color: "#635BFF" },
];
