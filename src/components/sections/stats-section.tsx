import { cn } from "@/lib/utils";
import type { StatsSection } from "@/lib/content/types";

type StatsSectionProps = {
  section: StatsSection;
};

export function StatsSectionView({ section }: StatsSectionProps) {
  return (
    <section className="py-[56px]">
      <div className="penta-container">
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 overflow-hidden rounded-[6px] bg-card p-5 shadow-none sm:grid-cols-3 md:flex md:flex-wrap md:items-stretch md:gap-x-6 md:gap-y-4 md:px-[26px] md:py-[24px]">
          {section.data.items.map((item) => {
            const isLong = item.value.length > 12;

            return (
              <div
                key={item.id}
                className={cn(
                  "min-h-[64px] px-2 py-2 md:min-h-[70px] md:min-w-fit md:flex-1 md:px-3",
                  isLong && "col-span-2 sm:col-span-3 md:col-span-1",
                )}
              >
                <span className="block text-[15px] font-normal leading-[1.35] text-(--color-text-sub) md:text-[16px]">
                  {item.label}
                </span>
                <strong className="mt-1.5 block text-[18px] font-bold leading-[1.2] tracking-[-0.03em] text-(--color-text-primary) md:mt-2 md:whitespace-nowrap md:text-[24px]">
                  {item.value}
                </strong>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
