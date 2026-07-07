import dataSecurity from "@/content/pages/data-security.json";
import dataSecurityLineups from "@/content/pages/data-security-lineups.json";

import type {
  LineupDetailContent,
  LineupDetailItem,
  ProductOverviewContent,
} from "./types";

export function getDataSecurityPage(): ProductOverviewContent {
  return dataSecurity as ProductOverviewContent;
}

export function getDataSecurityLineups(): LineupDetailContent {
  return dataSecurityLineups as LineupDetailContent;
}

export function getDataSecurityLineup(slug: string): LineupDetailItem | undefined {
  return getDataSecurityLineups().items.find((item) => item.slug === slug);
}
