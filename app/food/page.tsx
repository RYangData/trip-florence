"use client";

import { FloPageShell } from "@/components/FloNav";
import { FoodGuide } from "@/components/FoodGuide";
import { useLang, pick } from "@/lib/i18n/lang";

export default function FoodPage() {
  const { lang } = useLang();
  return (
    <FloPageShell
      eyebrow={pick(lang, "Eat & drink", "吃与喝")}
      title={pick(lang, "Food & Michelin", "美食与米其林")}
      intro={pick(
        lang,
        "The Florence food canon: the famous schiacciata sandwich (All'Antico Vinaio), the classic affogato (Vivoli), proper trattorias, and the Michelin tables — from Gucci Osteria to 3-star Enoteca Pinchiorri. Tap a card to locate it.",
        "佛罗伦萨的美食经典：出名的 schiacciata 三明治（All'Antico Vinaio）、经典 affogato（Vivoli）、地道小馆，以及米其林餐厅——从 Gucci Osteria 到三星 Enoteca Pinchiorri。点卡片可定位。"
      )}
    >
      <FoodGuide />
    </FloPageShell>
  );
}
