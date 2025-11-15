import type { SVGProps } from "react";

export function ImpactHydrogenLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center space-x-3">
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
      >
        <circle cx="20" cy="20" r="15" stroke="hsl(var(--primary))" strokeWidth="2" />
        <circle cx="20" cy="20" r="4" fill="hsl(var(--accent))" />
        <circle cx="5" cy="20" r="3" fill="hsl(var(--accent))" />
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="font-bold text-foreground text-lg uppercase">Impact</span>
        <span className="font-bold text-primary text-lg uppercase">Hydrogen</span>
      </div>
    </div>
  );
}
