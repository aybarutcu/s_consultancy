import { notFound } from "next/navigation";
import { LandscapeScene } from "@/components/LandscapeScene";
import { HeroCountries } from "@/components/HeroCountries";
import { Monogram } from "@/components/Logo";
import { ContactForm } from "@/components/ContactForm";
import { getDictionary, isLocale } from "@/lib/i18n";
import { pdfPath } from "@/lib/site";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-shu">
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
          <p className="rise mb-6 text-xs font-bold tracking-[0.3em] text-shu">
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
              className="rounded-full bg-shu px-7 py-3.5 font-semibold text-white transition hover:bg-shu-deep"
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
            <p className="inline-flex items-center gap-2 rounded-full border border-gold bg-paper-deep px-4 py-1.5 text-xs text-mute">
              <span className="h-2 w-2 rounded-full bg-shu" />
              {t.hero.status}
            </p>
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
      <section id="services" className="border-t border-gold/70 bg-paper-deep/60">
        <div className="mx-auto max-w-page px-6 py-20">
          <SectionLabel>{t.services.label}</SectionLabel>
          <h2 className="max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">
            {t.services.title}
          </h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {t.services.items.map((s) => (
              <article
                key={s.no}
                className="group flex flex-col rounded-2xl border border-gold/80 bg-white p-8 transition hover:-translate-y-1 hover:border-shu hover:shadow-lg"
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

      {/* PROCESS */}
      <section id="process" className="bg-navy text-paper">
        <div className="mx-auto max-w-page px-6 py-20">
          <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-gold">
            <span className="h-px w-8 bg-gold" />
            {t.process.label}
          </p>
          <h2 className="max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">
            {t.process.title}
          </h2>
          <p className="mt-4 max-w-2xl text-paper/70">{t.process.intro}</p>
          <ol className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-5">
            {t.process.steps.map((s, i) => (
              <li key={s.title} className="border-t border-gold/40 pt-6">
                <span className="text-3xl font-black text-gold">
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
      <section className="mx-auto grid max-w-page gap-12 border-t border-gold/70 px-6 py-20 md:grid-cols-2">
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
      <section id="team" className="border-t border-gold/70 bg-paper-deep/60">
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
                className="rounded-2xl border border-gold/80 bg-white p-8"
              >
                <div className="flex items-center gap-5">
                  <Monogram initials={m.initials} />
                  <div>
                    <h3 className="text-xl font-bold">{m.name}</h3>
                    <p className="mt-1 text-sm font-medium text-shu">{m.role}</p>
                  </div>
                </div>
                <p className="mt-6 leading-relaxed text-mute">{m.bio}</p>
                <ul className="mt-6 divide-y divide-gold/50 border-y border-gold/50 text-sm">
                  {m.experience.map((e) => (
                    <li
                      key={e.org}
                      className="flex flex-wrap items-baseline justify-between gap-x-4 py-2.5"
                    >
                      <span>
                        <strong className="font-bold">{e.org}</strong>
                        <span className="text-mute"> — {e.role}</span>
                      </span>
                      <span className="text-xs text-mute">{e.period}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm">
                  <span className="font-bold">{t.team.languagesLabel}: </span>
                  <span className="text-mute">{m.languages}</span>
                </p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-xs text-mute">{t.team.note}</p>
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
          <div className="rounded-2xl border border-gold/80 bg-white p-8 lg:col-span-7">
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
