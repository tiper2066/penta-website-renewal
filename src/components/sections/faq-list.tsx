import { SectionHeading } from "@/components/ui/section-heading";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqListProps = {
  heading: string;
  items: FaqItem[];
};

export function FaqList({ heading, items }: FaqListProps) {
  return (
    <div className="penta-container">
      <SectionHeading>{heading}</SectionHeading>
      <div className="mt-8 flex flex-col gap-4 md:mt-10">
        {items.map((item) => (
          <article
            key={item.question}
            className="rounded-xl border border-[#e5e8ed] bg-white px-6 py-6 md:px-9 md:py-[30px]"
          >
            <div className="flex items-start gap-3.5">
              <span className="shrink-0 text-[20px] font-bold text-(--color-text-accent)">Q</span>
              <h3 className="text-[17px] font-semibold leading-7 text-(--color-text-primary) md:text-[19px]">
                {item.question}
              </h3>
            </div>
            <p className="mt-3.5 pl-0 text-[15px] leading-[26px] text-(--color-text-sub) md:pl-[30px] md:text-[16px] md:leading-[27px]">
              {item.answer}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
