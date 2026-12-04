import type { ReactNode } from "react";
import { ViewTransition } from "react";


const transitionMap = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  default: "page-fade",
} as const;

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={transitionMap} exit={transitionMap} default="page-fade">
      {children}
    </ViewTransition>
  );
}
