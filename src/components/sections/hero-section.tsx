"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import type { HeroSection } from "@/lib/content/types";

type HeroSectionProps = {
  section: HeroSection;
};

const TEXT_DARK = { r: 34, g: 34, b: 34 };
const TEXT_LIGHT = { r: 255, g: 255, b: 255 };
const FADE_TO_WHITE_START_SEC = 11;
const FADE_TO_WHITE_END_SEC = 12;
const FADE_TO_BLACK_START_SEC = 23;
const FADE_TO_BLACK_END_SEC = 24;

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function lerp(from: number, to: number, t: number) {
  return from + (to - from) * t;
}

function heroTextMix(currentTime: number, duration = FADE_TO_BLACK_END_SEC) {
  const fadeToBlackEnd =
    duration > 0 ? Math.min(FADE_TO_BLACK_END_SEC, duration) : FADE_TO_BLACK_END_SEC;
  const fadeToBlackStart = Math.min(
    FADE_TO_BLACK_START_SEC,
    fadeToBlackEnd - (FADE_TO_BLACK_END_SEC - FADE_TO_BLACK_START_SEC),
  );

  if (currentTime >= fadeToBlackStart) {
    return 1 - clamp01((currentTime - fadeToBlackStart) / (fadeToBlackEnd - fadeToBlackStart));
  }

  return clamp01((currentTime - FADE_TO_WHITE_START_SEC) / (FADE_TO_WHITE_END_SEC - FADE_TO_WHITE_START_SEC));
}

function heroTextColor(currentTime: number, duration = FADE_TO_BLACK_END_SEC) {
  const mix = heroTextMix(currentTime, duration);
  const r = Math.round(lerp(TEXT_DARK.r, TEXT_LIGHT.r, mix));
  const g = Math.round(lerp(TEXT_DARK.g, TEXT_LIGHT.g, mix));
  const b = Math.round(lerp(TEXT_DARK.b, TEXT_LIGHT.b, mix));
  return `rgb(${r} ${g} ${b})`;
}

export function HeroSectionView({ section }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const video = videoRef.current;
    if (!sectionEl || !video) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      video.pause();
      sectionEl.style.setProperty("--hero-text", heroTextColor(0));
      return;
    }

    let frame = 0;
    let lastColor = "";
    let playing = !video.paused;

    const applyColor = () => {
      const color = heroTextColor(video.currentTime, video.duration);
      if (color !== lastColor) {
        lastColor = color;
        sectionEl.style.setProperty("--hero-text", color);
      }
    };

    const tick = () => {
      applyColor();
      if (playing) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    const start = () => {
      playing = true;
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      playing = false;
      window.cancelAnimationFrame(frame);
      applyColor();
    };

    video.addEventListener("play", start);
    video.addEventListener("pause", stop);
    video.addEventListener("ended", stop);
    video.addEventListener("seeked", applyColor);
    video.addEventListener("timeupdate", applyColor);

    if (playing) {
      start();
    } else {
      stop();
    }

    return () => {
      playing = false;
      window.cancelAnimationFrame(frame);
      video.removeEventListener("play", start);
      video.removeEventListener("pause", stop);
      video.removeEventListener("ended", stop);
      video.removeEventListener("seeked", applyColor);
      video.removeEventListener("timeupdate", applyColor);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[500px] overflow-hidden pb-[96px] pt-[56px] [--hero-text:var(--color-text-primary)] lg:min-h-[720px] lg:pb-[160px] lg:pt-[112px]"
    >
      <Image
        src="/img/main-hero.jpeg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="z-0 object-cover"
        aria-hidden="true"
      />
      <video
        ref={videoRef}
        className="absolute inset-0 z-0 h-full w-full object-cover motion-reduce:hidden"
        autoPlay
        muted
        loop
        playsInline
        poster="/img/main-hero.jpeg"
        aria-hidden="true"
      >
        <source src="/video/main-hero.webm" type="video/webm" />
      </video>

      <div className="penta-container relative z-10 min-h-[280px] lg:min-h-[410px]">
        <div className="relative z-10">
          <p className="text-(--hero-text) text-[16px] font-normal leading-[1.45] tracking-[-0.03em] lg:text-[20px]">
            {section.data.eyebrow}
          </p>
          <h1 className="font-(family-name:--font-hero) text-(--hero-text) mt-3 max-w-[450px] whitespace-pre-line text-[clamp(48px,14vw,72px)] font-black leading-[0.94] tracking-normal lg:text-[80px]">
            {section.data.title}
          </h1>
        </div>
      </div>
    </section>
  );
}
