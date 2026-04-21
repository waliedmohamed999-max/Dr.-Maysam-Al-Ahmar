const categoryLabels = {
  achievement: "إنجاز",
  research: "بحث",
  event: "فعالية",
  training: "تدريب",
  honor: "تكريم",
  social: "تواصل",
  contact: "تواصل"
};

const visualThemes = {
  achievement: {
    label: "ابتكار",
    bg: "from-[#0c6a69] via-[#174b5c] to-[#111827]",
    accent: "#d6a64b"
  },
  research: {
    label: "بحث علمي",
    bg: "from-[#152238] via-[#20465f] to-[#0c6a69]",
    accent: "#8fd6ce"
  },
  event: {
    label: "مشاركة",
    bg: "from-[#111827] via-[#384152] to-[#8a641f]",
    accent: "#f0c36a"
  },
  training: {
    label: "تدريب",
    bg: "from-[#0f4f46] via-[#167a72] to-[#f7f9fb]",
    accent: "#ffffff"
  },
  honor: {
    label: "تكريم",
    bg: "from-[#5d4217] via-[#a47524] to-[#f4e7c8]",
    accent: "#ffffff"
  },
  contact: {
    label: "تواصل",
    bg: "from-[#111827] via-[#0c6a69] to-[#f7f9fb]",
    accent: "#ffffff"
  },
  social: {
    label: "منصة",
    bg: "from-[#111827] via-[#0c6a69] to-[#f7f9fb]",
    accent: "#ffffff"
  }
};

function VisualIcon({ category, accent }) {
  const stroke = accent;
  const common = {
    fill: "none",
    stroke,
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  if (category === "research") {
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24 opacity-95" aria-hidden="true">
        <path {...common} d="M38 24h44l22 38-22 38H38L16 62z" />
        <path {...common} d="M38 24l22 38-22 38M82 24 60 62l22 38M16 62h88" opacity="0.75" />
        <circle cx="60" cy="62" r="7" fill={stroke} opacity="0.95" />
        <circle cx="38" cy="24" r="4" fill={stroke} />
        <circle cx="82" cy="100" r="4" fill={stroke} />
      </svg>
    );
  }

  if (category === "event") {
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24 opacity-95" aria-hidden="true">
        <path {...common} d="M24 82h72M34 82V42h52v40M44 42V30m32 12V30" />
        <path {...common} d="M44 58h32M44 70h22" opacity="0.75" />
        <path {...common} d="M30 94h60" />
        <circle cx="44" cy="30" r="5" fill={stroke} />
        <circle cx="76" cy="30" r="5" fill={stroke} />
      </svg>
    );
  }

  if (category === "training") {
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24 opacity-95" aria-hidden="true">
        <path {...common} d="M24 78c5-14 18-22 36-22s31 8 36 22" />
        <circle {...common} cx="60" cy="38" r="14" />
        <path {...common} d="M28 88h64M38 88v12m44-12v12M35 28h50" opacity="0.7" />
        <path {...common} d="M36 28v22m48-22v22" opacity="0.7" />
      </svg>
    );
  }

  if (category === "honor") {
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24 opacity-95" aria-hidden="true">
        <circle {...common} cx="60" cy="46" r="24" />
        <path {...common} d="m48 70-8 28 20-10 20 10-8-28" />
        <path {...common} d="m49 46 8 8 16-18" opacity="0.85" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24 opacity-95" aria-hidden="true">
      <path {...common} d="M32 82h56M42 82V48l18-14 18 14v34" />
      <path {...common} d="M52 82V62h16v20M30 48l30-24 30 24" opacity="0.85" />
      <path {...common} d="M88 28h12v12M100 28 78 50" />
    </svg>
  );
}

function CardVisual({ item, featured, compact }) {
  const theme = visualThemes[item.category] || visualThemes.achievement;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${theme.bg} ${
        featured ? "min-h-full" : compact ? "h-36" : "h-44"
      }`}
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -right-10 top-4 h-32 w-32 rounded-full border border-white/70" />
        <div className="absolute bottom-5 left-6 h-24 w-24 rounded-full border border-white/60" />
        <div className="absolute inset-x-8 top-1/2 h-px bg-white/70" />
      </div>
      <div className="relative flex h-full min-h-[inherit] flex-col justify-between p-5 text-white">
        <div className="flex items-start justify-between gap-3">
          <span className="rounded-full bg-white/95 px-3 py-1 text-sm font-black text-mint">
            {item.year}
          </span>
          <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-black backdrop-blur">
            {theme.label}
          </span>
        </div>
        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black text-white/70">
              {categoryLabels[item.category] || item.category}
            </p>
            <p className="mt-2 max-w-[13rem] text-lg font-black leading-7">
              {item.title}
            </p>
          </div>
          <VisualIcon category={item.category} accent={theme.accent} />
        </div>
      </div>
    </div>
  );
}

export default function ItemCard({ item, featured = false, compact = false }) {
  return (
    <article
      className={`group relative h-full overflow-hidden rounded-lg border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:border-mint/35 hover:shadow-soft ${
        featured ? "grid md:grid-cols-[0.42fr_0.58fr]" : "flex flex-col"
      }`}
    >
      <CardVisual item={item} featured={featured} compact={compact} />

      <div className={`${compact ? "p-5" : "p-6"} flex flex-1 flex-col`}>
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="text-xs font-black text-brass">
            {categoryLabels[item.category] || item.category}
          </span>
          <span className="text-xs font-bold text-muted">{item.year}</span>
        </div>
        <h3 className="text-xl font-black leading-8 text-ink">{item.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-muted md:text-base">
          {item.description}
        </p>
        <a
          href={item.link || "#"}
          target={item.link && item.link !== "#" ? "_blank" : undefined}
          rel={item.link && item.link !== "#" ? "noreferrer" : undefined}
          className="mt-6 inline-flex w-fit items-center rounded-md border border-line bg-white px-4 py-2 text-sm font-black text-ink transition hover:border-mint hover:bg-mint hover:text-white"
        >
          عرض التفاصيل
        </a>
      </div>
    </article>
  );
}
