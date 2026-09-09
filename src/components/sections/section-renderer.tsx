import type { HomeSection } from "@/lib/content/types";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";

import { AwardsSectionView } from "./awards-section";
import { HeroSectionView } from "./hero-section";
import { NewsSectionView } from "./news-section";
import { ProductTabsSectionView } from "./product-tabs-section";
import { StatsSectionView } from "./stats-section";
import { SubscribeSectionView } from "./subscribe-section";

type SectionRendererProps = {
  section: HomeSection;
};

export function SectionRenderer({ section }: SectionRendererProps) {
  switch (section.type) {
    case "hero":
      return <HeroSectionView section={section} />;
    case "news":
      return (
        <RevealOnScroll>
          <NewsSectionView section={section} />
        </RevealOnScroll>
      );
    case "subscribe":
      return (
        <RevealOnScroll>
          <SubscribeSectionView section={section} />
        </RevealOnScroll>
      );
    case "productTabs":
      return (
        <RevealOnScroll>
          <ProductTabsSectionView section={section} />
        </RevealOnScroll>
      );
    case "stats":
      return (
        <RevealOnScroll>
          <StatsSectionView section={section} />
        </RevealOnScroll>
      );
    case "awards":
      return (
        <RevealOnScroll>
          <AwardsSectionView section={section} />
        </RevealOnScroll>
      );
  }
}
