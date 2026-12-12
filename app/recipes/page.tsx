"use client";

import { FloPageShell } from "@/components/FloNav";
import { recipes } from "@/lib/recipes";
import { useLang, pick } from "@/lib/i18n/lang";

export default function RecipesPage() {
  const { lang } = useLang();

  return (
    <FloPageShell
      eyebrow={pick(lang, "From the kitchen", "厨房出品")}
      title={pick(lang, "Recipes", "食谱")}
      intro={pick(
        lang,
        "A small, growing collection of go-to recipes — starting with a veg-only, high-umami post-gym stir-fry with a make-ahead sauce.",
        "一个逐渐扩充的常用食谱集——先从一道纯素、鲜味十足、可提前备酱的健身后炒菜开始。"
      )}
    >
      <div className="mx-auto max-w-3xl space-y-8">
        {recipes.map((r) => (
          <article key={r.id} className="card-soft rounded-2xl p-6">
            <div className="flex flex-wrap items-center gap-2">
              {r.tags.map((t) => (
                <span key={t} className="rounded-full bg-teal/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-tealdeep">
                  {t}
                </span>
              ))}
            </div>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-tealdeep">{pick(lang, r.title, r.titleZh)}</h2>
            <p className="mt-1 text-sm leading-relaxed text-ink/75">{pick(lang, r.tagline, r.taglineZh)}</p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-gold">
              {pick(lang, "Makes", "分量")}: {pick(lang, r.servings, r.servingsZh)}
            </p>

            {r.note && (
              <p className="mt-3 rounded-xl border border-gold/25 bg-gold/5 p-3 text-[13px] leading-relaxed text-ink/70">
                {pick(lang, r.note, r.noteZh ?? r.note)}
              </p>
            )}

            <div className="mt-5 space-y-6">
              {r.sections.map((s, i) => (
                <section key={i}>
                  <h3 className="font-serif text-lg font-semibold text-terracottadeep">{pick(lang, s.heading, s.headingZh)}</h3>
                  {s.intro && (
                    <p className="mt-1 text-[13px] leading-relaxed text-ink/70">{pick(lang, s.intro, s.introZh ?? s.intro)}</p>
                  )}
                  {s.ingredients && (
                    <ul className="mt-2 space-y-1">
                      {s.ingredients.map((ing, j) => (
                        <li key={j} className="flex gap-2 text-[13px] leading-snug text-ink/80">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                          <span>{pick(lang, ing.en, ing.zh)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.steps && (
                    <ol className="mt-2 space-y-2">
                      {s.steps.map((st, j) => (
                        <li key={j} className="flex gap-3 text-[13px] leading-relaxed text-ink/80">
                          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-teal text-[11px] font-bold text-cream">
                            {j + 1}
                          </span>
                          <span>{pick(lang, st.en, st.zh)}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                </section>
              ))}
            </div>
          </article>
        ))}
      </div>
    </FloPageShell>
  );
}
