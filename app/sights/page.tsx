"use client";

import { FloPageShell } from "@/components/FloNav";
import { SightsGuide } from "@/components/SightsGuide";
import { useLang, pick } from "@/lib/i18n/lang";

export default function SightsPage() {
  const { lang } = useLang();
  return (
    <FloPageShell
      eyebrow={pick(lang, "What to see", "看什么")}
      title={pick(lang, "Top sights", "必看景点")}
      intro={pick(
        lang,
        "Florence's greatest hits, plus 'good to cover' extras. Monday hits 36°C — tap ❄️ Indoor to show only the air-conditioned, close-to-the-flat picks for Peter & Hope.",
        "佛罗伦萨的精华，外加「值得一看」的补充。周一高达 36°C——点 ❄️ 室内 仅显示有空调、离公寓近、适合 Peter 与 Hope 的选择。"
      )}
    >
      <SightsGuide />
    </FloPageShell>
  );
}
