type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  invert?: boolean;
};

export function SectionHeading({ eyebrow, title, text, invert = false }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p
          className={`mb-3 text-sm font-semibold uppercase ${
            invert ? "text-stone-300" : "text-stone-700"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`text-3xl font-semibold sm:text-4xl ${invert ? "text-white" : "text-neutral-950"}`}>
        {title}
      </h2>
      {text ? (
        <p className={`mt-4 text-base leading-7 ${invert ? "text-neutral-300" : "text-neutral-600"}`}>
          {text}
        </p>
      ) : null}
    </div>
  );
}
