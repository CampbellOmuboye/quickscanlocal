import { SVGProps } from "react";

export function RvoLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 120 40"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="RVO Logo"
      {...props}
    >
      <text
        x="0"
        y="28"
        fontFamily="Verdana, Arial, sans-serif"
        fontSize="30"
        fontWeight="bold"
        fill="hsl(var(--foreground))"
      >
        RVO
      </text>
    </svg>
  );
}
