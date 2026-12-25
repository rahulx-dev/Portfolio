import { ReactNode } from "react";

interface HeroRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export default function HeroReveal({
  children,
  className = "",
}: HeroRevealProps) {
  return <div className={className}>{children}</div>;
}
