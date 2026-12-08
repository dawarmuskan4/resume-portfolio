import RevealSection from "./reveal-section";

export default function SectionIntro({ title }: { title: string }) {
  return (
    <RevealSection className="mb-12">
      <h2 className="font-heading text-[40px] leading-[1.05] font-extrabold sm:text-[52px]">{title}</h2>
    </RevealSection>
  );
}
