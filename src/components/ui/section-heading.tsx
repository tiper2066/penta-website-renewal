import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  children: ReactNode;
  className?: string;
};

export function SectionHeading({ children, className }: SectionHeadingProps) {
  return (
    <h2
      className={cn(
        "text-[30px] font-bold leading-tight text-(--color-text-primary) md:text-[36px]",
        className,
      )}
    >
      {children}
    </h2>
  );
}
