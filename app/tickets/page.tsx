"use client";

import { FloPageShell } from "@/components/FloNav";
import { flights, bookingRef, pisaStay, florenceStay } from "@/lib/florence";
import { useLang, pick } from "@/lib/i18n/lang";
import { Masked } from "@/components/Masked";

export default function TicketsPage() {
  const { lang } = useLang();
  const stays = [pisaStay, florenceStay];
  return (
    <FloPageShell
      eyebrow={pick(lang, "Confirmed bookings", "已确认预订")}
      title={pick(lang, "Flights & stays", "航班与住宿")}
      intro={pick(
        lang,
        "The locked-in logistics: Ryanair to and from Pisa, and the two Airbnbs (one night in Pisa on arrival, then Florence Sat–Mon).",
        "已锁定的行程要素：往返比萨的瑞安航班，以及两处民宿（抵达当晚住比萨，之后周六至周一住佛罗伦萨）。"
      )}
    >
      <div className="mx-auto max-w-3xl space-y-8">
        {/* Flights */}
        <section>
          <h2 className="mb-3 font-serif text-xl font-semibold text-tealdeep">✈️ {pick(lang, "Flights", "航班")}</h2>
          <div className="space-y-3">
            {flights.map((f) => (
              <div key={f.code} className="rounded-2xl border border-teal/15 bg-white/70 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-teal px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                    {pick(lang, "Confirmed", "已确认")}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wide text-gold">{f.code}</span>
                  <span className="text-xs text-ink/60">{f.date}</span>
                </div>
                <h3 className="mt-1 font-serif text-lg font-semibold text-tealdeep">{pick(lang, f.route, f.routeZh)}</h3>
                <p className="text-sm font-semibold text-terracottadeep">
                  {f.from} {f.dep} → {f.to} {f.arr}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink/75">{pick(lang, f.note, f.noteZh)}</p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[11px] text-ink/55"><Masked>{bookingRef}</Masked></p>
        </section>

        {/* Boarding passes — real Ryanair mobile passes for the outbound FR1413 */}
        <section>
          <h2 className="mb-1 font-serif text-xl font-semibold text-tealdeep">🎫 {pick(lang, "Boarding passes", "登机牌")}</h2>
          <p className="mb-3 text-sm text-ink/70">
            {pick(
              lang,
              "Outbound FR1413 (Sat 4 Sep, STN → PSA, gate closes 20:10). The passes are blurred here for privacy.",
              "去程 FR1413（9 月 4 日，斯坦斯特德 → 比萨，20:10 停止登机）。出于隐私考虑，登机牌已作模糊处理。"
            )}
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { who: "Richard", seat: "•••", queue: pick(lang, "Priority", "优先"), src: "/boarding/richard-fr1413.png", ref: "••••••" },
              { who: "Tessie", seat: "•••", queue: pick(lang, "Non-Priority", "非优先"), src: "/boarding/tessie-fr1413.png", ref: "••••••" },
              { who: "Peter", seat: "•••", queue: pick(lang, "Priority", "优先"), src: "/boarding/peter-fr1413.png", ref: "••••••" },
              { who: "Hope", seat: "•••", queue: pick(lang, "Non-Priority", "非优先"), src: "/boarding/hope-fr1413.png", ref: "••••••" },
            ].map((b) => (
              <div key={b.who} className="rounded-2xl border border-gold/30 bg-white/70 p-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-serif text-base font-semibold text-tealdeep">{b.who}</span>
                  <span className="shrink-0 rounded-full bg-teal/10 px-2 py-0.5 text-[11px] font-semibold text-tealdeep">
                    {pick(lang, "Seat", "座位")} <Masked>{b.seat}</Masked> · {b.queue}
                  </span>
                </div>
                <a href={b.src} target="_blank" rel="noreferrer" title={pick(lang, "Open full-size", "全屏打开")}>
                  <img
                    src={b.src}
                    alt={`${b.who} — Ryanair FR1413 boarding pass, blurred for privacy`}
                    className="w-full rounded-lg ring-1 ring-gold/25 transition hover:ring-gold"
                  />
                </a>
                <p className="mt-1 text-[10px] text-ink/50">{pick(lang, "Ref", "订座号")} <Masked>{b.ref}</Masked></p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[11px] text-ink/55">
            {pick(
              lang,
              "All four on FR1413 (STN → PSA, Sat 4 Sep). Booking references and seats are hidden for privacy. Priority: Richard & Peter. (Return FR587 passes appear in the app closer to Mon 7 Sep.)",
              "四人同乘 FR1413（斯坦斯特德 → 比萨，9 月 4 日）。订座号与座位已隐藏以保护隐私。优先登机：Richard 与 Peter。（回程 FR587 登机牌将在 9 月 7 日临近时于 App 中出现。）"
            )}
          </p>
        </section>

        {/* Stays */}
        <section>
          <h2 className="mb-3 font-serif text-xl font-semibold text-tealdeep">🏠 {pick(lang, "Stays", "住宿")}</h2>
          <div className="space-y-3">
            {stays.map((s) => (
              <div key={s.name} className="rounded-2xl border border-teal/15 bg-white/70 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-teal px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                    {pick(lang, "Confirmed", "已确认")}
                  </span>
                  {s.checkIn && <span className="text-xs text-ink/60">{s.checkIn}{s.checkOut ? ` → ${s.checkOut}` : ""}</span>}
                </div>
                <h3 className="mt-1 font-serif text-lg font-semibold text-tealdeep">{s.name}</h3>
                <p className="text-sm text-terracottadeep"><Masked>{s.area}</Masked></p>
                {s.note && <p className="mt-1 text-sm leading-relaxed text-ink/75">{s.note}</p>}
                <a
                  href={s.maps}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block text-[12px] font-semibold text-terracotta hover:underline"
                >
                  {pick(lang, "Open in Maps ↗", "在地图中打开 ↗")}
                </a>
              </div>
            ))}
          </div>
        </section>

        <p className="text-center text-xs text-ink/55">
          {pick(
            lang,
            "Flight & stay details are from the confirmations. Restaurant prices/hours elsewhere are estimates (≈) — always confirm on the venue's own page.",
            "航班与住宿信息来自确认单。其他页面的餐厅价格/营业时间为估计（≈）——请以商家官方页面为准。"
          )}
        </p>
      </div>
    </FloPageShell>
  );
}
