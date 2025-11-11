import type { SVGProps } from "react";

export function H2MoleculeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <circle cx="7" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
      <line x1="10" y1="12" x2="14" y2="12" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
