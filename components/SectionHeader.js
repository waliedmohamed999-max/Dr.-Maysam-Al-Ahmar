export default function SectionHeader({ eyebrow, title, description, align = "start" }) {
  const isCenter = align === "center";

  return (
    <div className={`mb-10 ${isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <div
        className={`mb-4 flex items-center gap-3 ${
          isCenter ? "justify-center" : "justify-start"
        }`}
      >
        <span className="h-px w-10 bg-brass" />
        <p className="text-sm font-black text-mint">{eyebrow}</p>
      </div>
      <h2 className="text-balance text-3xl font-black leading-tight text-ink md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-8 text-muted md:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
