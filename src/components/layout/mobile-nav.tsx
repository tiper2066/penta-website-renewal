"use client";

import { Globe, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import type { FooterContent, NavigationContent } from "@/lib/content/types";

type MobileNavProps = {
  navigation: NavigationContent;
  footer: FooterContent;
};

export function MobileNav({ navigation, footer }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-(--color-text-primary) transition-colors hover:bg-white/50"
        aria-label="메뉴 열기"
        aria-expanded={open}
        aria-haspopup="dialog"
      >
        <Menu className="h-6 w-6" />
      </button>

      <div
        className={cn(
          "fixed inset-0 z-50 transition-opacity duration-200",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!open}
      >
        <button
          type="button"
          aria-label="메뉴 닫기"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
          className="absolute inset-0 h-full w-full cursor-default bg-black/40"
        />

        <div
          role="dialog"
          aria-modal="true"
          aria-label="사이트 메뉴"
          className={cn(
            "absolute right-0 top-0 flex h-full w-[min(86vw,360px)] flex-col overflow-y-auto bg-background shadow-[-16px_0_48px_rgba(0,0,0,0.16)] transition-transform duration-300 ease-out",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex items-center justify-between px-6 py-5">
            <div className="flex items-center gap-3 text-(--color-text-primary)">
              {navigation.search.enabled ? (
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#222] transition-colors hover:bg-white/50"
                  aria-label={navigation.search.placeholder}
                >
                  <Search className="h-5 w-5" />
                </button>
              ) : null}
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-white/50"
                aria-label="Language"
              >
                <Globe className="h-5 w-5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-(--color-text-primary) transition-colors hover:bg-white/50"
              aria-label="메뉴 닫기"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav className="px-6 pb-4" aria-label="주요 메뉴">
            <ul className="flex flex-col">
              {navigation.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-[52px] items-center text-[20px] font-bold text-(--color-text-primary) transition-colors hover:text-(--color-text-accent)"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-2 border-t border-[#d9d9d9] px-6 py-6">
            {footer.groups.map((group) => (
              <section key={group.title} className="mb-6 last:mb-0">
                <h2 className="text-[15px] font-extrabold text-(--color-text-primary)">{group.title}</h2>
                <ul className="mt-3 space-y-2.5 text-[15px] font-medium leading-[1.45] text-(--color-text-sub)">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="transition-colors hover:text-(--color-text-accent)"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
