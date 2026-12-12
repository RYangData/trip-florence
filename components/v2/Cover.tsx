"use client";

import { useEffect, useRef } from "react";
import { tripMeta, t } from "@/lib/florence-v2";
import { useLang, pick } from "@/lib/i18n/lang";

const HERO_1920 =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Florence_Duomo_from_Michelangelo_hill.jpg/1920px-Florence_Duomo_from_Michelangelo_hill.jpg";
const HERO_1280 =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Florence_Duomo_from_Michelangelo_hill.jpg/1280px-Florence_Duomo_from_Michelangelo_hill.jpg";

export function Cover() {
  const { lang } = useLang();
  const ref = useRef<HTMLDivElement | null>(null);

  // The whole entrance runs off one custom property, --cover-p (0 → 1), written
  // straight to the DOM from a rAF-throttled passive scroll listener. The title
  // fades and scales up; the photograph drifts and grows behind it.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const write = () => {
      frame = 0;
      const travel = Math.max(1, el.offsetHeight * 0.85);
      const p = Math.min(1, Math.max(0, window.scrollY / travel));
      el.style.setProperty("--cover-p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(write);
    };
    write();
    // Tells the nav it is sitting on top of a photograph, not on paper.
    document.documentElement.setAttribute("data-v2cover", "");
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      document.documentElement.removeAttribute("data-v2cover");
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const facts: [string, string][] = [
    [pick(lang, "Dates", "日期"), t(lang, tripMeta.window)],
    [pick(lang, "Nights", "住宿"), t(lang, tripMeta.nights)],
    [pick(lang, "Base", "住处"), t(lang, tripMeta.base)],
    [pick(lang, "Travelling", "同行"), t(lang, tripMeta.travellers)],
    [pick(lang, "Joining", "加入"), t(lang, tripMeta.joining)],
    [pick(lang, "Position", "坐标"), tripMeta.coords],
  ];

  return (
    <div className="v2-cover" ref={ref}>
      <div className="v2-cover__media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO_1920}
          srcSet={`${HERO_1280} 1280w, ${HERO_1920} 1920w`}
          sizes="100vw"
          alt={pick(
            lang,
            "Florence at dusk seen from the hills — Brunelleschi's dome above the rooftops",
            "自山丘望向黄昏中的佛罗伦萨——布鲁内莱斯基的穹顶浮在屋顶之上",
          )}
          fetchPriority="high"
        />
      </div>

      <div className="v2-cover__inner">
        <div>
          <p className="v2-cover__kicker">
            {pick(lang, "A journal · Toscana", "旅行手记 · 托斯卡纳")}
          </p>
          <h1 className="v2-cover__title">
            {t(lang, tripMeta.place)}
            <i>.</i>
          </h1>
          <p className="v2-cover__sub">
            {pick(
              lang,
              "Four days, four of us, and one short street between the Accademia and the cathedral.",
              "四天、四个人，以及学院美术馆与大教堂之间那条短短的街。",
            )}
          </p>
        </div>

        <dl className="v2-cover__facts">
          {facts.map(([k, v]) => (
            <div className="v2-cover__fact" key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="v2-cover__scroll" aria-hidden="true">
        <span>{pick(lang, "Scroll", "向下")}</span>
        <i />
      </div>
    </div>
  );
}
