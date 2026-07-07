import siteContent from "@/content/site.json";
import homePage from "@/content/pages/home.json";

import type { HomePageContent, HomeSection, SiteContent } from "./types";

export function getSiteContent(): SiteContent {
  return siteContent as SiteContent;
}

export function getHomePageContent(): HomePageContent {
  return homePage as HomePageContent;
}

export function getEnabledHomeSections(): HomeSection[] {
  return getHomePageContent().sections.filter((section) => section.enabled);
}
