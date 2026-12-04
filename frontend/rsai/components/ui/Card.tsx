import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <section
      className={`bg-surface border border-border-subtle rounded-xl shadow-xs p-6 ${className}`.trim()}
    >
      {children}
    </section>
  );
}
