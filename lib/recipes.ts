// Recipes — post-gym / everyday cooking notes, kept in the same bilingual shape
// as the rest of the app. Add new recipes to the `recipes` array.

export interface RecipeStep {
  en: string;
  zh: string;
}

export interface RecipeIngredient {
  en: string;
  zh: string;
}

export interface RecipeSection {
  heading: string;
  headingZh: string;
  intro?: string;
  introZh?: string;
  ingredients?: RecipeIngredient[];
  steps?: RecipeStep[];
}

export interface Recipe {
  id: string;
  title: string;
  titleZh: string;
  tagline: string;
  taglineZh: string;
  tags: string[];
  servings: string;
  servingsZh: string;
  note?: string;
  noteZh?: string;
  sections: RecipeSection[];
}

export const recipes: Recipe[] = [
  {
    id: "all-in-one-veg-stir-fry",
    title: "All-in-One Vegetable Stir-Fry Sauce",
    titleZh: "一体式蔬菜炒酱",
    tagline: "A veg-only powerhouse — a filling, high-umami post-gym stir-fry with a make-ahead sauce.",
    taglineZh: "纯素蔬菜主力——扎实、鲜味十足的健身后炒菜，配可提前做好的酱汁。",
    tags: ["Vegetarian", "Post-gym", "Meal-prep", "Stir-fry"],
    servings: "1–2 big portions (~800g veg)",
    servingsZh: "1–2 大份（约 800 克蔬菜）",
    note:
      "Adapted from the chicken 'All-in-One Sauce' plan into a vegetable-only version. To make up for the missing 650g of chicken, bulk up the vegetables (aim for ~800g total) so it stays a filling post-gym meal, and swap the animal-based sauce ingredients for vegetarian/vegan alternatives.",
    noteZh:
      "由鸡肉版「一体式酱汁」改成纯蔬菜版。为弥补少掉的 650 克鸡肉，把蔬菜加量（目标约 800 克），让它仍是扎实的健身后餐，并将酱汁中的动物性材料换成素食/纯素替代品。",
    sections: [
      {
        heading: "Part 1 · Pre-Gym Prep — The Vegetable Mix (upscaled)",
        headingZh: "第一部分 · 健身前备料 — 蔬菜组合（加量）",
        intro:
          "Since vegetables shrink and aren't as calorie-dense as chicken, go heavy on the hearty ones. Keep the ginger and black beans separate for the wok.",
        introZh:
          "蔬菜会缩水、热量密度也不如鸡肉，所以多放耐炒的种类。姜和豆豉单独留着下锅用。",
        ingredients: [
          { en: "Mushrooms — DOUBLE up (your 'meaty' base), sliced", zh: "蘑菇——加倍（作为「肉感」基底），切片" },
          { en: "Small bell peppers, cubed (increased)", zh: "小甜椒，切块（加量）" },
          { en: "Snow peas, trimmed (increased)", zh: "荷兰豆，去筋（加量）" },
          { en: "Baby corn, halved (increased)", zh: "玉米笋，对半切（加量）" },
          { en: "Optional: broccoli florets or snap peas for extra crunch & bulk", zh: "可选：西兰花小朵或甜脆豆，增加脆感与分量" },
          { en: "Ginger — 1-inch piece, smashed or sliced (keep separate for the wok)", zh: "姜——约 2.5 厘米一段，拍碎或切片（单独留着下锅）" },
          { en: "Fermented black beans — 2.5 tbsp, rinsed & lightly mashed (keep separate with the ginger)", zh: "豆豉——2.5 汤匙，冲洗后轻轻压碎（与姜一起单独放）" },
        ],
      },
      {
        heading: "Part 1 · The 'All-in-One' Sauce Jug",
        headingZh: "第一部分 · 「一体式」酱汁瓶",
        intro: "Swapped for plant-based umami boosters. Combine everything in a jar or shaker, shake very well to dissolve the cornstarch, and store in the fridge.",
        introZh: "改用植物性鲜味来源。把所有材料放进罐子或摇壶，用力摇匀让玉米淀粉溶解，冷藏保存。",
        ingredients: [
          { en: "Aromatics (in the sauce): 2 cloves garlic, minced + 1 spring onion (whites only), sliced", zh: "香料（放入酱汁）：蒜 2 瓣切末 + 小葱 1 根（只用葱白）切段" },
          { en: "3 tbsp light soy sauce", zh: "生抽 3 汤匙" },
          { en: "1.5 tbsp vegetarian oyster sauce (aka mushroom stir-fry sauce)", zh: "素蚝油 1.5 汤匙（常标为「香菇炒酱」）" },
          { en: "1.5 tsp sugar", zh: "糖 1.5 茶匙" },
          { en: "1.5 tsp mushroom powder / vegetable bouillon (or ½ tsp MSG)", zh: "菇粉/蔬菜高汤精 1.5 茶匙（或味精 ½ 茶匙）" },
          { en: "½ tsp black pepper", zh: "黑胡椒 ½ 茶匙" },
          { en: "Thickener: 1.5 tbsp cornstarch", zh: "勾芡：玉米淀粉 1.5 汤匙" },
          { en: "Liquid: 1.5 cups vegetable stock", zh: "液体：蔬菜高汤 1.5 杯" },
        ],
      },
      {
        heading: "Part 2 · Post-Gym Cooking Flow",
        headingZh: "第二部分 · 健身后烹饪流程",
        intro:
          "Because we aren't searing chicken, sear the mushrooms first to give them a deeply savoury, browned flavour before adding the rest of the vegetables.",
        introZh:
          "因为不用煎鸡肉，先把蘑菇煎出焦香，再下其余蔬菜。",
        steps: [
          { en: "Sear the mushrooms: heat 2 tbsp oil in the wok over medium-high. Add the sliced mushrooms in a single layer. Leave untouched ~1 min for a golden sear, then toss another 1–2 min.", zh: "煎蘑菇：锅中放 2 汤匙油，中大火。蘑菇片平铺单层，静置约 1 分钟煎出金黄，再翻炒 1–2 分钟。" },
          { en: "Aromatics: push mushrooms to the side (or remove if crowded). Add 1 tbsp oil to the centre, drop in the ginger and black beans. Fry 20 sec to 'wake up' the beans.", zh: "爆香：把蘑菇拨到一边（锅挤就先盛出）。中间加 1 汤匙油，下姜和豆豉，煸 20 秒「唤醒」豆豉。" },
          { en: "Toss the veggies: add peppers, baby corn and any hearty vegetables. Stir-fry 2–3 min. Add snow peas in the last minute so they stay crisp.", zh: "下蔬菜：加甜椒、玉米笋及其他耐炒蔬菜，翻炒 2–3 分钟。最后 1 分钟再下荷兰豆，保持脆爽。" },
          { en: "Deglaze: splash 1 tbsp Shaoxing wine around the hot edges of the pan and let it hiss and evaporate.", zh: "烹香：沿锅热边淋 1 汤匙绍兴酒，让它嗤声并挥发。" },
          { en: "Braise & thicken: give the sauce jug a hard shake (cornstarch settles) and pour it all over the vegetables.", zh: "烩煮勾芡：把酱汁瓶用力摇匀（淀粉会沉底），全部倒在蔬菜上。" },
          { en: "Finish: stir immediately and constantly. Let it bubble until glossy and thickened to coat the veg (~2–3 min). Toss in the spring onion greens, kill the heat, and serve over rice or noodles.", zh: "收尾：立刻不停翻炒，煮到酱汁油亮浓稠、裹住蔬菜（约 2–3 分钟）。撒入葱绿，关火，浇在米饭或面上即可。" },
        ],
      },
    ],
  },
];
