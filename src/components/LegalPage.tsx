import type { Dict } from "@/dictionaries/en";

type Doc = { title: string; blocks: { h: string; p: string }[] };

export function LegalPage({ doc, notice }: { doc: Doc; notice: string }) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <p className="mb-8 rounded-lg border border-shu/40 bg-shu/5 px-4 py-3 text-sm font-medium text-shu-deep">
        {notice}
      </p>
      <h1 className="text-4xl font-black tracking-tight">{doc.title}</h1>
      <div className="mt-10 space-y-8">
        {doc.blocks.map((b) => (
          <section key={b.h}>
            <h2 className="text-lg font-bold">{b.h}</h2>
            <p className="mt-2 whitespace-pre-line leading-relaxed text-mute">
              {b.p}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}

export type LegalDict = Dict["legal"];
