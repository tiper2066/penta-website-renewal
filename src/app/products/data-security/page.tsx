import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { FaqList } from "@/components/sections/faq-list";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { PrimaryCtaLink } from "@/components/ui/primary-cta-link";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDataSecurityPage } from "@/lib/content/pages";
import { getSiteContent } from "@/lib/content/site";

const page = getDataSecurityPage();

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
};

export default function DataSecurityPage() {
  const content = getSiteContent();
  const { hero, problem, benefits, lineup, awardsPlaceholder, composition, faq } = page;

  return (
    <div className="bg-[#f2f2f2] text-(--color-text-primary)">
      <SiteHeader navigation={content.navigation} footer={content.footer} />

      <main>
        <section className="bg-[#f2f2f2] pb-[96px] pt-[64px] md:pb-[200px] md:pt-[110px]">
          <div className="penta-container grid items-start gap-10 md:grid-cols-[1fr_auto]">
            <div>
              <h1 className="text-balance text-[42px] font-black leading-[1.15] tracking-[-0.03em] text-(--color-text-primary) md:text-[60px]">
                {hero.title}
              </h1>
              <p className="mt-5 text-[30px] font-bold leading-tight text-(--color-text-primary)">
                {hero.subtitle}
              </p>
              <p className="mt-5 max-w-[760px] whitespace-pre-line text-[18px] leading-[30px] text-(--color-text-sub)">
                {hero.description}
              </p>
              <div className="mt-[34px] flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <PrimaryCtaLink
                  href={hero.primaryCta.href}
                  className="h-14 w-full justify-center px-[30px] text-[16px] sm:w-auto"
                >
                  {hero.primaryCta.label}
                  <ArrowRight className="h-4 w-4" />
                </PrimaryCtaLink>
                <Button
                  asChild
                  variant="outline"
                  className="h-14 w-full justify-center border-[#cccfd4] bg-white px-[30px] text-[16px] hover:border-primary sm:w-auto"
                >
                  <Link href={hero.secondaryCta.href}>
                    {hero.secondaryCta.label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <Image
              src={hero.visual.image}
              alt={hero.visual.alt}
              width={267}
              height={323}
              className="hidden h-[323px] w-auto justify-self-end md:block"
              priority
            />
          </div>
        </section>

        <RevealOnScroll>
          <section className="bg-[#f2f2f2]">
            <div className="penta-container">
              <h2 className="text-balance whitespace-pre-line text-[28px] font-bold leading-[1.42] text-(--color-text-primary) md:text-[34px]">
                {problem.heading}
              </h2>
              <p className="mt-6 max-w-[1060px] whitespace-pre-line text-[18px] leading-8 text-(--color-text-sub)">
                {problem.description}
              </p>
            </div>
          </section>
        </RevealOnScroll>

        <RevealOnScroll>
          <section className="bg-[#f2f2f2] py-[60px] md:py-[100px]">
            <div className="penta-container">
              <SectionHeading>{benefits.heading}</SectionHeading>
              <div className="mt-8 grid gap-4 md:mt-11 md:grid-cols-2 md:gap-6 xl:grid-cols-4">
                {benefits.items.map((benefit) => (
                  <article
                    key={benefit.number}
                    className="rounded-[10px] border border-[#e5e8ed] bg-white p-6 md:min-h-[260px] md:px-7 md:py-8"
                  >
                    <span className="text-[22px] font-bold text-(--color-text-accent)">{benefit.number}</span>
                    <h3 className="mt-3.5 text-[19px] font-semibold leading-[27px] text-(--color-text-primary)">
                      {benefit.title}
                    </h3>
                    <p className="mt-3.5 text-[15px] leading-6 text-(--color-text-sub)">{benefit.description}</p>
                  </article>
                ))}
              </div>
              <div className="mt-8 flex min-h-[200px] items-center justify-center overflow-hidden rounded-[14px] bg-[#7c7c7c] p-10 text-[15px] text-[#d6d9de] md:mt-11 md:min-h-[440px]">
                {benefits.imagePlaceholder}
              </div>
            </div>
          </section>
        </RevealOnScroll>

        <RevealOnScroll>
          <section className="bg-[#f2f2f2] pb-[60px] md:pb-[100px]">
            <div className="penta-container">
              <SectionHeading>{lineup.heading}</SectionHeading>
              <div className="mt-8 flex flex-col gap-4 md:mt-[43px]">
                {lineup.items.map((item) => (
                  <Link
                    key={item.name}
                    href={`/products/data-security/${item.slug}`}
                    className="flex flex-col gap-4 rounded-xl border border-[#e5e8ed] bg-white px-7 py-7 md:flex-row md:items-center md:gap-8 md:px-9"
                  >
                    <h3 className="rounded-[6px] bg-[#edf2ff] px-6 py-4 text-center text-[20px] font-semibold text-(--color-text-accent) md:min-w-[300px]">
                      {item.name}
                    </h3>
                    <p className="text-[16px] leading-[26px] text-(--color-text-sub)">{item.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </RevealOnScroll>

        <RevealOnScroll>
          <section className="bg-[#f2f2f2]">
            <div className="penta-container">
              <div className="flex h-[180px] items-center justify-center rounded-[14px] bg-[#7c7c7c] text-[15px] text-[#d6d9de] md:h-[260px]">
                {awardsPlaceholder}
              </div>
            </div>
          </section>
        </RevealOnScroll>

        <RevealOnScroll>
          <section className="bg-[#f2f2f2] py-[60px] md:py-[100px]">
            <div className="penta-container">
              <SectionHeading>{composition.heading}</SectionHeading>
              <div className="mt-8 flex h-[180px] items-center justify-center rounded-[14px] bg-[#7c7c7c] text-[15px] text-[#d6d9de] md:mt-[43px] md:h-[260px]">
                {composition.placeholder}
              </div>
            </div>
          </section>
        </RevealOnScroll>

        <RevealOnScroll>
          <section className="bg-[#f2f2f2] py-[60px] md:py-[100px]">
            <FaqList heading={faq.heading} items={faq.items} />
          </section>
        </RevealOnScroll>
      </main>

      <SiteFooter footer={content.footer} navigation={content.navigation} />
    </div>
  );
}
