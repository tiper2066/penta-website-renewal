"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { cn } from "@/lib/utils";
import type { FooterContent } from "@/lib/content/types";

type FooterAccordionProps = {
  groups: FooterContent["groups"];
  className?: string;
};

export function FooterAccordion({ groups, className }: FooterAccordionProps) {
  const [openTitle, setOpenTitle] = useState<string | null>(null);

  return (
    <div className={cn("divide-y divide-[#d9d9d9] border-y border-[#d9d9d9]", className)}>
      {groups.map((group) => {
        const isOpen = openTitle === group.title;

        return (
          <div key={group.title}>
            <button
              type="button"
              onClick={() => setOpenTitle(isOpen ? null : group.title)}
              className="flex w-full items-center justify-between py-4 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-[16px] font-extrabold text-(--color-text-primary)">{group.title}</span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 text-(--color-text-primary) transition-transform",
                  isOpen && "rotate-180",
                )}
                aria-hidden="true"
              />
            </button>
            {isOpen ? (
              <ul className="space-y-2.5 pb-5 text-[15px] font-medium leading-[1.45] text-(--color-text-sub)">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition-colors hover:text-(--color-text-accent)">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
