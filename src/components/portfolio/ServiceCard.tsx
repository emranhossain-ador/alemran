import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceType } from "../../types/service";

interface ServiceProps {
    infoData: ServiceType;
    index?: number;
}

const ServiceCard = ({ infoData, index }: ServiceProps) => {
    const { icon: Icon, title, description, technology } = infoData;

    return (
        <div className="spot-card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10">
            {/* Sweep */}
            <span className="pointer-events-none absolute inset-x-0 -top-px h-px bg-linear-to-r from-transparent via-primary/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="flex items-start justify-between">
                <span className="grid h-13 w-13 place-items-center rounded-2xl bg-primary/12 text-primary transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-lg group-hover:shadow-primary/30">
                    <Icon className="h-6 w-6" />
                </span>
                {index !== undefined ? (
                    <span className="font-mono text-xs font-bold text-muted-foreground/50 transition-colors duration-300 group-hover:text-primary/70">
                        {String(index + 1).padStart(2, "0")}
                    </span>
                ) : null}
            </div>

            <h3 className="mt-5 font-display text-xl font-bold transition-colors duration-300 group-hover:text-primary">
                {title}
            </h3>
            <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">{description}</p>

            <ul className="mt-5 flex flex-wrap gap-1.5">
                {technology.map((tech) => (
                    <li
                        key={tech}
                        className="rounded-full border border-border bg-secondary/60 px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors duration-300 group-hover:border-primary/30 group-hover:text-foreground"
                    >
                        {tech}
                    </li>
                ))}
            </ul>

            <Link
                href="/contact"
                transitionTypes={["nav-forward"]}
                className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary transition-all duration-300 group-hover:translate-x-1"
            >
                Start a project
                <ArrowRight className="h-4 w-4" />
            </Link>
        </div>
    );
};

export default ServiceCard;
