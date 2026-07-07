export type LinkItem = {
  label: string;
  href: string;
};

export type SiteContent = {
  site: {
    name: string;
    locale: string;
  };
  navigation: NavigationContent;
  footer: FooterContent;
};

export type NavigationContent = {
  logo: {
    label: string;
    image: string;
    href: string;
  };
  items: LinkItem[];
  search: {
    enabled: boolean;
    placeholder: string;
  };
};

export type HomePageContent = {
  slug: string;
  title: string;
  sections: HomeSection[];
};

export type HomeSection =
  | HeroSection
  | NewsSection
  | SubscribeSection
  | ProductTabsSection
  | StatsSection
  | AwardsSection;

export type BaseSection<TType extends string, TData> = {
  id: string;
  type: TType;
  enabled: boolean;
  data: TData;
};

export type HeroSection = BaseSection<
  "hero",
  {
    eyebrow: string;
    title: string;
    visualPreset: string;
    backgroundImage: string | null;
  }
>;

export type NewsSection = BaseSection<
  "news",
  {
    moreLink: LinkItem;
    items: Array<{
      id: string;
      badge: string;
      title: string;
      date: string;
      href: string;
    }>;
  }
>;

export type SubscribeSection = BaseSection<
  "subscribe",
  {
    layoutPreset: string;
    items: SubscribeItem[];
  }
>;

export type SubscribeItem =
  | {
      id: string;
      type: "text";
      value: string;
    }
  | {
      id: string;
      type: "input";
      name: string;
      placeholder: string;
    }
  | {
      id: string;
      type: "button";
      label: string;
      href: string;
    };

export type ProductTabsSection = BaseSection<
  "productTabs",
  {
    headline: string;
    tabs: ProductTab[];
  }
>;

export type ProductTab = {
  id: string;
  label: string;
  category: string;
  productName: string;
  logo: string;
  description: string;
  button: LinkItem;
  visual: {
    type: "asset" | "preset";
    value: string;
  };
};

export type StatsSection = BaseSection<
  "stats",
  {
    items: Array<{
      id: string;
      label: string;
      value: string;
    }>;
  }
>;

export type AwardsSection = BaseSection<
  "awards",
  {
    items: Array<{
      id: string;
      logo: string;
      title: string;
      description: string;
    }>;
  }
>;

export type FooterContent = {
  groups: Array<{
    title: string;
    items: LinkItem[];
  }>;
  legal: {
    privacy: LinkItem;
    utilityLinks: LinkItem[];
    companyInfo: string;
    copyright: string;
  };
};

export type PageMeta = {
  title: string;
  description: string;
};

export type ProductOverviewContent = {
  slug: string;
  meta: PageMeta;
  hero: {
    title: string;
    subtitle: string;
    description: string;
    primaryCta: LinkItem;
    secondaryCta: LinkItem;
    visual: {
      image: string;
      alt: string;
    };
  };
  problem: {
    heading: string;
    description: string;
  };
  benefits: {
    heading: string;
    imagePlaceholder: string;
    items: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  lineup: {
    heading: string;
    items: Array<{
      slug: string;
      name: string;
      description: string;
    }>;
  };
  awardsPlaceholder: string;
  composition: {
    heading: string;
    placeholder: string;
  };
  faq: {
    heading: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
};

export type LineupDetailBlock = {
  heading?: string;
  items: string[];
};

export type LineupDetailCard = {
  title: string;
  blocks: LineupDetailBlock[];
};

export type LineupDetailItem = {
  slug: string;
  label: string;
  description: string;
  cards: LineupDetailCard[];
};

export type LineupDetailContent = {
  hero: {
    title: string;
    description: string;
  };
  tabsAriaLabel: string;
  items: LineupDetailItem[];
};
