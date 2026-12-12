"use client";

import { FloPageShell } from "@/components/FloNav";
import { Itinerary } from "@/components/Itinerary";
import { useLang, pick } from "@/lib/i18n/lang";

export default function ItineraryPage() {
  const { lang } = useLang();
  return (
    <FloPageShell
      eyebrow={pick(lang, "Day by day", "逐日行程")}
      title={pick(lang, "Itinerary", "行程")}
      intro={pick(
        lang,
        "Saturday & Sunday are the main sightseeing days — optimised into tight walkable clusters. Monday is a work-from-the-flat day; Peter & Hope's picks are indoor & close by (36°C). Switch days below.",
        "周六与周日为主要观光日——已优化为紧凑的步行区块。周一为居家工作日；Peter 与 Hope 的选择皆为室内且就近（36°C）。在下方切换日期。"
      )}
    >
      <Itinerary />
    </FloPageShell>
  );
}
