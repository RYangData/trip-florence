"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { useLang, pick } from "@/lib/i18n/lang";

/** The masthead every inner page opens with — asymmetric by construction. */
export function V2Head({
  eyebrow,
  title,
  lede,
  num,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  num: string;
}) {
  return (
    <Reveal as="header" className="v2-head">
      <div>
        <p className="v2-head__num">{num}</p>
        <p className="eyebrow" style={{ marginTop: "0.9rem" }}>
          {eyebrow}
        </p>
        <h1 className="h1" style={{ marginTop: "0.75rem" }}>
          {title}
        </h1>
      </div>
      <p className="v2-head__lede lede">{lede}</p>
    </Reveal>
  );
}

export function V2Foot() {
  const { lang } = useLang();
  return (
    <footer className="v2-foot">
      <span className="fleuron" style={{ fontSize: "1.1rem" }}>
        ❊
      </span>
      <p className="v2-foot__line" style={{ marginTop: "0.9rem" }}>
        {pick(
          lang,
          "Four days, and the light on the river at seven.",
          "四天，以及七点钟落在河面上的光。",
        )}
      </p>
      <p className="v2-foot__meta">
        {pick(
          lang,
          "Firenze · 4–7 September 2026 · a private journal",
          "佛罗伦萨 · 2026 年 9 月 4–7 日 · 私人手记",
        )}
      </p>
      <Link href="/" className="v2-foot__back">
        {pick(lang, "← the first edition", "← 第一版")}
      </Link>
    </footer>
  );
}

/** Page frame: masthead, content, footer. */
export function V2Shell({
  eyebrow,
  title,
  lede,
  num,
  children,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  num: string;
  children: ReactNode;
}) {
  return (
    <>
      <div className="v2-shell">
        <V2Head eyebrow={eyebrow} title={title} lede={lede} num={num} />
        <div className="rule" style={{ marginBottom: "2.5rem" }} />
        {children}
      </div>
      <V2Foot />
    </>
  );
}
