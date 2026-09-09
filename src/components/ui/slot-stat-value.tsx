"use client";

import { useEffect, useRef, useState } from "react";

const DIGIT_HEIGHT_EM = 1.2;
const BASE_SPINS = 3;
const STAGGER_MS = 110;
const BASE_DURATION_MS = 900;
const EXTRA_DURATION_MS = 160;

function isDigit(char: string) {
  return char >= "0" && char <= "9";
}

function SlotDigit({
  digit,
  order,
  spinning,
}: {
  digit: string;
  order: number;
  spinning: boolean;
}) {
  const target = Number(digit);
  const targetIndex = (BASE_SPINS + order) * 10 + target;
  const reel = Array.from({ length: targetIndex + 1 }, (_, index) => String(index % 10));

  return (
    <span className="inline-flex h-[1.2em] w-[1ch] overflow-hidden">
      <span
        className="flex flex-col will-change-transform"
        style={{
          transform: spinning ? `translateY(-${targetIndex * DIGIT_HEIGHT_EM}em)` : "translateY(0)",
          transitionProperty: "transform",
          transitionDuration: spinning ? `${BASE_DURATION_MS + order * EXTRA_DURATION_MS}ms` : "0ms",
          transitionDelay: spinning ? `${order * STAGGER_MS}ms` : "0ms",
          transitionTimingFunction: "cubic-bezier(0.15, 0.75, 0.12, 1)",
        }}
      >
        {reel.map((value, index) => (
          <span key={index} className="flex h-[1.2em] items-center justify-center leading-[1.2]">
            {value}
          </span>
        ))}
      </span>
    </span>
  );
}

function SlotValueVisual({ value, spinning }: { value: string; spinning: boolean }) {
  let digitOrder = 0;

  return [...value].map((char, index) => {
    if (!isDigit(char)) {
      return <span key={index}>{char}</span>;
    }

    const order = digitOrder;
    digitOrder += 1;

    return <SlotDigit key={index} digit={char} order={order} spinning={spinning} />;
  });
}

type SlotStatValueProps = {
  value: string;
};

export function SlotStatValue({ value }: SlotStatValueProps) {
  const ref = useRef<HTMLElement>(null);
  const [armed, setArmed] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const hasDigit = [...value].some(isDigit);

  useEffect(() => {
    if (!hasDigit) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    setArmed(true);
  }, [hasDigit]);

  useEffect(() => {
    if (!armed) {
      return;
    }

    const element = ref.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        observer.disconnect();
        requestAnimationFrame(() => {
          setSpinning(true);
        });
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [armed]);

  return (
    <strong
      ref={ref}
      aria-label={value}
      className="mt-1.5 flex text-[18px] font-bold leading-[1.2] tracking-[-0.03em] text-(--color-text-primary) tabular-nums md:mt-2 md:whitespace-nowrap md:text-[24px]"
    >
      <span aria-hidden="true" className="flex items-baseline">
        {hasDigit && armed ? <SlotValueVisual value={value} spinning={spinning} /> : value}
      </span>
    </strong>
  );
}
