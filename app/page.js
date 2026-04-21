import Image from "next/image";
import portfolio from "@/data/portfolio.json";
import ItemCard from "@/components/ItemCard";
import SectionHeader from "@/components/SectionHeader";

const navItems = [
  ["الأعمال", "#achievements"],
  ["الأبحاث", "#research"],
  ["الفعاليات", "#events"],
  ["التدريب", "#training"],
  ["التكريمات", "#honors"],
  ["تواصل", "#contact"]
];

function groupByYear(items) {
  return items.reduce((groups, item) => {
    groups[item.year] = groups[item.year] || [];
    groups[item.year].push(item);
    return groups;
  }, {});
}

function Stat({ value, label }) {
  return (
    <div className="border-r border-line pr-5 first:border-r-0 first:pr-0 md:first:border-r md:first:pr-5">
      <p className="text-3xl font-black text-ink">{value}</p>
      <p className="mt-1 text-sm font-bold text-muted">{label}</p>
    </div>
  );
}

export default function Home() {
  const { profile, achievements, research, events, training, honors } = portfolio;
  const eventsByYear = groupByYear(events);

  return (
    <main className="bg-white">
      <header className="sticky top-0 z-30 border-b border-line bg-white/92 backdrop-blur-xl">
        <div className="container-page flex min-h-16 items-center justify-between gap-5">
          <a href="#" className="text-lg font-black text-ink">
            {profile.name}
          </a>
          <nav className="hidden items-center gap-5 text-sm font-bold text-muted lg:flex">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} className="transition hover:text-mint">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-line bg-white">
        <div className="absolute inset-0 hairline-bg opacity-45" aria-hidden="true" />
        <div className="container-page relative grid min-h-[calc(100vh-4rem)] items-center gap-10 py-14 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="relative order-2 lg:order-1">
            <div className="relative mx-auto aspect-[9/16] max-h-[720px] w-full max-w-[420px] overflow-hidden rounded-lg border border-line bg-soft shadow-soft">
              <Image
                src="/images/hero-portrait.png"
                alt="صورة شخصية في بانر الصفحة الرئيسية"
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 38vw, 92vw"
              />
            </div>
          </div>

          <div className="order-1 max-w-3xl lg:order-2">
            <p className="mb-5 inline-flex rounded-full border border-line bg-white px-4 py-2 text-sm font-black text-mint shadow-card">
              ملف أعمال احترافي في تكنولوجيا الأزياء
            </p>
            <h1 className="text-balance text-4xl font-black leading-[1.25] text-ink md:text-6xl">
              {profile.role}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-9 text-muted">{profile.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#achievements"
                className="rounded-md bg-mint px-6 py-3 text-sm font-black text-white shadow-card transition hover:bg-ink"
              >
                عرض الأعمال
              </a>
              <a
                href="#contact"
                className="rounded-md border border-line bg-white px-6 py-3 text-sm font-black text-ink transition hover:border-mint hover:text-mint"
              >
                تواصل
              </a>
            </div>

            <div className="mt-11 grid grid-cols-3 gap-5 rounded-lg border border-line bg-white p-5 shadow-card">
              <Stat value={achievements.length} label="إنجازات" />
              <Stat value={events.length} label="فعاليات" />
              <Stat value={training.length} label="برامج تدريب" />
            </div>
          </div>

          <div className="hidden">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-soft shadow-soft lg:aspect-[5/6]">
              <Image
                src="/images/hero-tech-fashion.png"
                alt=""
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 46vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/85 via-white/18 to-transparent" />
              <div className="absolute bottom-0 right-0 p-6">
                <p className="max-w-sm text-lg font-black leading-8 text-ink">
                  ذكاء اصطناعي، إنتاج رقمي، وأقمشة ذكية قابلة للتطبيق.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="achievements" className="section-pad bg-white">
        <div className="container-page">
          <SectionHeader
            eyebrow="الإنجازات"
            title="محطات عملية في الابتكار والتحول الرقمي"
            description="أعمال مختارة تبرز البحث، التطبيق، التدريب، والتأثير المباشر في قطاع الأزياء والصناعات النسيجية."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((item) => (
              <ItemCard key={`${item.title}-${item.year}`} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section id="research" className="section-pad border-y border-line bg-soft">
        <div className="container-page">
          <SectionHeader
            eyebrow="الأبحاث"
            title="بحث علمي منشور في الأقمشة الذكية"
            description="عرض واضح للبحث المنشور وروابط DOI والنشر الأكاديمي والتغطية المرتبطة برسالة الدكتوراه."
          />
          <div className="grid gap-5">
            {research.map((item) => (
              <ItemCard key={`${item.title}-${item.year}`} item={item} featured />
            ))}
          </div>
        </div>
      </section>

      <section id="events" className="section-pad bg-white">
        <div className="container-page">
          <SectionHeader
            eyebrow="الفعاليات والمعارض"
            title="مشاركات ومعارض مرتبة حسب السنة"
            description="تنظيم زمني يساعد الزائر على تتبع المشاركات المهنية في السعودية وسوريا والفعاليات المتخصصة."
          />
          <div className="space-y-10">
            {Object.entries(eventsByYear)
              .sort(([a], [b]) => Number(b) - Number(a))
              .map(([year, items]) => (
                <div key={year} className="rounded-lg border border-line bg-white p-5 shadow-card">
                  <div className="mb-5 flex items-center justify-between gap-4 border-b border-line pb-4">
                    <h3 className="text-2xl font-black text-ink">{year}</h3>
                    <span className="rounded-full bg-soft px-3 py-1 text-sm font-black text-muted">
                      {items.length} مشاركات
                    </span>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2">
                    {items.map((item) => (
                      <ItemCard key={`${item.title}-${item.year}`} item={item} compact />
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      <section id="training" className="section-pad border-y border-line bg-soft">
        <div className="container-page">
          <SectionHeader
            eyebrow="التدريب"
            title="تدريب وتمكين وتطوير مهارات قابلة للتطبيق"
            description="ورش وبرامج تدريبية ركزت على تمكين المتدربين، تطوير المناهج، وربط التدريب بسوق العمل وخطوط الإنتاج."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {training.map((item) => (
              <ItemCard key={`${item.title}-${item.year}`} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section id="honors" className="section-pad bg-white">
        <div className="container-page">
          <SectionHeader
            eyebrow="التكريمات"
            title="جوائز وتقديرات مهنية"
            description="تكريمات مرتبطة بالمشاركات، المشاريع، البحث العلمي، والتدريب في مجال تكنولوجيا الأزياء."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {honors.map((item) => (
              <ItemCard key={`${item.title}-${item.year}`} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-pad border-t border-line bg-white">
        <div className="container-page">
          <div className="rounded-lg border border-line bg-soft p-6 shadow-card md:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
              <div>
                <p className="mb-3 text-sm font-black text-mint">تواصل</p>
                <h2 className="text-3xl font-black leading-tight text-ink md:text-4xl">
                  متاحة للتدريب والتعاون
                </h2>
                <p className="mt-4 text-lg leading-9 text-muted">{profile.availability}</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {profile.contacts.map((item) => (
                  <a
                    key={item.title}
                    href={item.link}
                    target={item.link.startsWith("http") ? "_blank" : undefined}
                    rel={item.link.startsWith("http") ? "noreferrer" : undefined}
                    className="rounded-lg border border-line bg-white p-5 shadow-card transition hover:-translate-y-1 hover:border-mint/40"
                  >
                    <span className="text-sm font-black text-brass">{item.title}</span>
                    <p className="mt-3 font-bold leading-7 text-ink">{item.description}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
