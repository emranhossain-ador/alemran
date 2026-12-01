import type { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";

export type TechnologyIcon = IconType | LucideIcon;

export interface TechnologyType {
    name: string;
    icon: TechnologyIcon;
    color: string;
}
