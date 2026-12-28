import Image from "next/image";

type CaseStudyFigureProps = {
  src: string;
  caption: string;
  available: boolean;
};

export function CaseStudyFigure({ src, caption, available }: CaseStudyFigureProps) {
  if (!available) return null;

  return (
    <figure className="nf-case-study-figure mb-12 w-full">
      <div className="overflow-hidden rounded-[16px] border border-[var(--hair)] bg-card shadow-[var(--shadow-card)]">
        <Image
          src={src}
          alt={caption}
          width={2040}
          height={1290}
          className="h-auto w-full"
          sizes="(max-width: 680px) 100vw, 680px"
        />
      </div>
      <figcaption className="mt-2.5 font-sans text-[14px] leading-[1.5] text-ink-3">
        {caption}
      </figcaption>
    </figure>
  );
}