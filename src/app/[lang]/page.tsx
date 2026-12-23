import { notFound } from "next/navigation";
import { LandscapeScene } from "@/components/LandscapeScene";
import { HeroCountries } from "@/components/HeroCountries";
import { Monogram } from "@/components/Logo";
import { ContactForm } from "@/components/ContactForm";
import { getDictionary, isLocale } from "@/lib/i18n";
import { pdfPath, showGermanySection } from "@/lib/site";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-shu-deep">
      <span className="h-px w-8 bg-shu" />
      {children}
    </p>
  );
}

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = await getDictionary(lang);

  return (
    <>
      {/* HERO */}
      <section>
        <div className="mx-auto max-w-page px-6 pb-10 pt-10 md:pb-8 lg:pt-12">
          <p className="rise mb-6 text-xs font-bold tracking-[0.3em] text-shu-deep">
            {t.hero.eyebrow}
          </p>
          <h1 className="rise rise-2 max-w-4xl text-balance text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-[4.25rem]">
            {t.hero.title}
          </h1>
          <p className="rise rise-3 mt-6 max-w-2xl text-lg leading-relaxed text-mute">
            {t.hero.subtitle}
          </p>
          <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-shu-cta px-7 py-3.5 font-semibold text-white transition hover:bg-shu-deep"
            >
              {t.hero.ctaPrimary}
            </a>
            <a
              href={pdfPath}
              download
              className="rounded-full border border-navy/30 px-7 py-3.5 font-semibold transition hover:border-shu hover:text-shu"
            >
              {t.hero.ctaSecondary} ↓
            </a>
          </div>
        </div>
        {/* mobile: Germany ↔ Japan route; md and up: animated landscape */}
        <div className="mx-auto w-full max-w-[20rem] px-6 pb-10 md:hidden">
          <HeroCountries from={t.hero.routeFrom} to={t.hero.routeTo} />
        </div>
        <div className="hidden md:block">
          <LandscapeScene variant="hero" />
        </div>
      </section>

      {/* PROPOSITION */}
      <section className="mx-auto grid max-w-page gap-8 px-6 py-20 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <SectionLabel>{t.proposition.label}</SectionLabel>
        </div>
        <p className="text-2xl leading-relaxed lg:col-span-9 lg:text-3xl lg:leading-snug">
          {t.proposition.body}
        </p>
      </section>

      {/* SERVICES */}
      <section id="services" className="border-t border-line/70 bg-paper-deep/60">
        <div className="mx-auto max-w-page px-6 py-20">
          <SectionLabel>{t.services.label}</SectionLabel>
          <h2 className="max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">
            {t.services.title}
          </h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {t.services.items.map((s) => (
              <article
                key={s.no}
                className="group flex flex-col rounded-2xl border border-line/80 bg-white p-8 transition hover:-translate-y-1 hover:border-shu hover:shadow-lg"
              >
                <span className="text-4xl font-black text-shu">{s.no}</span>
                <h3 className="mt-6 text-xl font-bold leading-snug">{s.title}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-mute">{s.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-paper-deep px-3 py-1 text-xs font-medium text-navy-soft"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ON THE GROUND IN GERMANY */}
      {showGermanySection && (
        <section id="germany" className="border-t border-line/70">
          <div className="mx-auto max-w-page px-6 py-20">
            <SectionLabel>{t.germany.label}</SectionLabel>
            <h2 className="max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">
              {t.germany.title}
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-mute">{t.germany.intro}</p>
            <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {t.germany.items.map((s) => (
                <li key={s.title} className="border-t-2 border-shu pt-5">
                  <h3 className="text-lg font-bold leading-snug">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-mute">{s.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* PROCESS */}
      <section id="process" className="bg-navy text-paper">
        <div className="mx-auto max-w-page px-6 py-20">
          <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-white/70">
            <span className="h-px w-8 bg-white/40" />
            {t.process.label}
          </p>
          <h2 className="max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">
            {t.process.title}
          </h2>
          <p className="mt-4 max-w-2xl text-paper/70">{t.process.intro}</p>
          <ol className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-5">
            {t.process.steps.map((s, i) => (
              <li key={s.title} className="border-t border-white/20 pt-6">
                <span className="text-3xl font-black text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-bold leading-snug">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/70">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* EXAMPLE */}
      <section className="mx-auto max-w-page px-6 py-20">
        <div className="grid gap-8 rounded-2xl border-l-4 border-shu bg-paper-deep p-8 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-4">
            <SectionLabel>{t.example.label}</SectionLabel>
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
              {t.example.title}
            </h2>
          </div>
          <div className="space-y-4 lg:col-span-8">
            <p className="text-lg leading-relaxed">{t.example.body}</p>
            <p className="text-sm text-mute">{t.example.note}</p>
          </div>
        </div>
      </section>

      {/* ENGAGEMENT + AUDIENCE */}
      <section className="mx-auto grid max-w-page gap-12 border-t border-line/70 px-6 py-20 md:grid-cols-2">
        {[t.engagement, t.audience].map((block) => (
          <div key={block.title}>
            <h2 className="text-2xl font-black tracking-tight">{block.title}</h2>
            <ul className="mt-6 space-y-3">
              {block.items.map((it) => (
                <li key={it} className="flex gap-3 leading-relaxed">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-shu" />
                  {it}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-mute">{block.note}</p>
          </div>
        ))}
      </section>

      {/* TEAM */}
      <section id="team" className="border-t border-line/70 bg-paper-deep/60">
        <div className="mx-auto max-w-page px-6 py-20">
          <SectionLabel>{t.team.label}</SectionLabel>
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            {t.team.title}
          </h2>
          <p className="mt-4 text-mute">{t.team.subtitle}</p>
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {t.team.members.map((m) => (
              <article
                key={m.name}
                className="rounded-2xl border border-line/80 bg-white p-8"
              >
                <div className="flex items-center gap-5">
                  <Monogram initials={m.initials} />
                  <div>
                    <h3 className="text-xl font-bold">{m.name}</h3>
                    <p className="mt-1 text-sm font-medium text-shu-deep">{m.role}</p>
                  </div>
                </div>
                <p className="mt-6 leading-relaxed text-mute">{m.bio}</p>
                <a
                  href={m.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${m.name} — LinkedIn`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy transition hover:text-shu-deep"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                  </svg>
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-page px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>{t.contact.label}</SectionLabel>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              {t.contact.title}
            </h2>
            <p className="mt-6 leading-relaxed text-mute">{t.contact.body}</p>
            <p className="mt-8 flex items-center gap-3 font-medium">
              <span className="h-3 w-3 rounded-full bg-shu" />
              {t.contact.location}
            </p>
            {/* hero already shows this map on mobile, so only from md up */}
            <div className="mt-10 hidden max-w-[22rem] md:block">
              <HeroCountries from={t.hero.routeFrom} to={t.hero.routeTo} />
            </div>
          </div>
          <div className="rounded-2xl border border-line/80 bg-white p-8 lg:col-span-7">
            <ContactForm
              lang={lang}
              t={t.contact.form}
              privacyHref={`/${lang}/privacy`}
            />
          </div>
        </div>
      </section>
    </>
  );
}
