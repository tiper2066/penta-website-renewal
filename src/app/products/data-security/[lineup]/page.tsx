import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { TabLink } from "@/components/ui/tab-link";
import { getDataSecurityLineup, getDataSecurityLineups } from "@/lib/content/pages";
import { getSiteContent } from "@/lib/content/site";

const lineupContent = getDataSecurityLineups();
const defaultLineup = lineupContent.items[0];

export function generateStaticParams() {
  return lineupContent.items.map((lineup) => ({ lineup: lineup.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lineup: string }>;
}): Promise<Metadata> {
  const { lineup: slug } = await params;
  const lineup = getDataSecurityLineup(slug) ?? defaultLineup;

  return {
    title: `${lineup.label} - 적용 환경별 D.AMO 라인업 | Penta Security`,
    description: lineup.description,
  };
}

export default async function DataSecurityLineupPage({
  params,
}: {
  params: Promise<{ lineup: string }>;
}) {
  const { lineup: slug } = await params;
  const activeLineup = getDataSecurityLineup(slug);

  if (!activeLineup) {
    redirect(`/products/data-security/${defaultLineup.slug}`);
  }

  const content = getSiteContent();
  const { hero, tabsAriaLabel, items } = lineupContent;

  return (
    <div className="bg-[#f2f2f2] text-(--color-text-primary)">
      <SiteHeader navigation={content.navigation} footer={content.footer} />

      <main className="bg-[#f2f2f2] pb-[100px]">
        <section className="bg-[#f2f2f2] pb-[40px] pt-[64px] md:pb-[50px] md:pt-[110px]">
          <div className="penta-container">
            <h1 className="text-balance text-[36px] font-black leading-[1.15] tracking-[-0.03em] text-(--color-text-primary) md:text-[60px]">
              {hero.title}
            </h1>
            <p className="mt-[18px] max-w-[720px] text-[16px] leading-[26px] text-(--color-text-sub) md:max-w-none md:text-[18px] md:leading-[30px]">
              {hero.description}
            </p>
          </div>
        </section>

        <section className="bg-[#f2f2f2]">
          <div className="penta-container">
            <div className="flex flex-wrap justify-start gap-3 md:gap-5" role="tablist" aria-label={tabsAriaLabel}>
              {items.map((lineup) => {
                const isActive = lineup.slug === activeLineup.slug;

                return (
                  <TabLink
                    key={lineup.slug}
                    href={`/products/data-security/${lineup.slug}`}
                    active={isActive}
                  >
                    {lineup.label}
                  </TabLink>
                );
              })}
            </div>

            <p className="mt-7 mb-7 text-[20px] font-bold leading-[32px] text-(--color-text-primary) md:text-[26px] md:leading-[38px]">
              {activeLineup.description}
            </p>

            <div className="flex flex-col gap-4">
              {activeLineup.cards.map((card) => (
                <RevealOnScroll key={`${slug}-${card.title}`}>
                  <article className="rounded-xl border border-[#e5e8ed] bg-[#fafbfc] px-5 py-6 md:px-9 md:py-8">
                    <div className="mb-[18px] flex items-center gap-4">
                      <span className="h-6 w-1 shrink-0 rounded-sm bg-(--color-text-accent)" aria-hidden="true" />
                      <h2 className="text-[20px] font-bold text-(--color-text-primary) md:text-[22px]">{card.title}</h2>
                    </div>

                    <div className="space-y-4 pl-3 text-[15px] leading-[26px] text-(--color-text-sub) md:pl-5">
                      {card.blocks.map((block, index) => (
                        <section key={`${card.title}-${block.heading ?? index}`}>
                          {block.heading ? (
                            <h3 className="mb-1 font-semibold text-(--color-text-primary)">{block.heading}</h3>
                          ) : null}
                          <ul>
                            {block.items.map((item) => (
                              <li key={item}>· {item}</li>
                            ))}
                          </ul>
                        </section>
                      ))}
                    </div>
                  </article>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter footer={content.footer} navigation={content.navigation} />
    </div>
  );
}
