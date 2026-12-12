"use client";

import { FloPageShell } from "@/components/FloNav";
import { musicEvents } from "@/lib/florence";
import { useLang, pick } from "@/lib/i18n/lang";

const GENRE: Record<string, { en: string; zh: string; emoji: string }> = {
  classical: { en: "Classical", zh: "古典", emoji: "🎻" },
  opera: { en: "Opera", zh: "歌剧", emoji: "🎭" },
  festival: { en: "Festival", zh: "音乐节", emoji: "🎧" },
};

export default function MusicPage() {
  const { lang } = useLang();
  const fits = musicEvents.filter((e) => e.fits);
  const misses = musicEvents.filter((e) => !e.fits);

  return (
    <FloPageShell
      eyebrow={pick(lang, "Live music this weekend", "本周末的现场音乐")}
      title={pick(lang, "Music & performances", "音乐与演出")}
      intro={pick(
        lang,
        "What's on during your Sat 5 / Sun 6 Sept window — real listings from the venues' own 2026 calendars. Dates are a year out, so reconfirm on each official link before booking.",
        "你们 9 月 5 日（周六）/ 6 日（周日）在的这段时间有什么演出——均取自各场馆官方 2026 年日历的真实信息。日期尚早，预订前请通过各官方链接再确认。"
      )}
    >
      <div className="mx-auto max-w-3xl space-y-4">
        {fits.map((e) => (
          <div key={e.id} className="card-soft rounded-2xl p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-teal px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-cream">
                {GENRE[e.genre].emoji} {pick(lang, GENRE[e.genre].en, GENRE[e.genre].zh)}
              </span>
              <span className="text-xs font-bold uppercase tracking-wide text-gold">
                {e.date} · {e.time}
              </span>
              <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-semibold text-plum">
                {pick(lang, "fits your weekend", "适合你们的周末")}
              </span>
            </div>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-tealdeep">
              {pick(lang, e.title, e.titleZh)}
            </h3>
            <p className="text-sm font-semibold text-terracottadeep">{pick(lang, e.venue, e.venueZh)}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{pick(lang, e.blurb, e.blurbZh)}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a href={e.link} target="_blank" rel="noreferrer" className="text-[13px] font-semibold text-terracotta hover:underline">
                {pick(lang, e.linkLabel, e.linkLabelZh)}
              </a>
              <a href={e.maps} target="_blank" rel="noreferrer" className="text-[13px] font-semibold text-tealdeep/70 hover:underline">
                {pick(lang, "Open in Maps ↗", "在地图中打开 ↗")}
              </a>
            </div>
          </div>
        ))}

        {misses.length > 0 && (
          <div className="mt-8">
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">
              {pick(lang, "Just outside your window", "刚好错过的时段")}
            </h4>
            {misses.map((e) => (
              <div key={e.id} className="rounded-2xl border border-ink/10 bg-white/40 p-4 opacity-80">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-ink/50">{e.date} · {e.time}</span>
                </div>
                <h3 className="mt-1 font-serif text-lg font-semibold text-ink/70">{pick(lang, e.title, e.titleZh)}</h3>
                <p className="text-xs text-ink/55">{pick(lang, e.venue, e.venueZh)}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink/60">{pick(lang, e.blurb, e.blurbZh)}</p>
                <a href={e.link} target="_blank" rel="noreferrer" className="mt-2 inline-block text-[12px] font-semibold text-terracotta/80 hover:underline">
                  {pick(lang, e.linkLabel, e.linkLabelZh)}
                </a>
              </div>
            ))}
          </div>
        )}

        <p className="pt-2 text-center text-xs text-ink/55">
          {pick(
            lang,
            "Note: St. Mark's church opera (La Bohème etc.) and the Maggio Musicale opera season mostly begin 10 Sept+, just after you leave. The Sunday chamber concert by the Ponte Vecchio is the standout that lands in your window.",
            "注：圣马可教堂歌剧（《波希米亚人》等）与五月音乐节歌剧季多在 9 月 10 日后开演，恰在你们离开之后。落在你们时段内、最值得一看的是老桥旁的周日室内乐音乐会。"
          )}
        </p>
      </div>
    </FloPageShell>
  );
}
