import type { LocaleCode } from "../core/types.js";
import { gearModels, otherProducts, pedalModels, type RealProduct } from "./gear.js";

/** A made-up music store selling real products. Stock, ratings and reviews are invented. */

export type ShopCategory = "guitar" | "bass" | "drums" | "synth" | "amp" | "pedal" | "pa" | "microphone" | "accessory";

export const SHOP_CATEGORIES: ShopCategory[] = ["guitar", "bass", "drums", "synth", "amp", "pedal", "pa", "microphone", "accessory"];

export const shopModels: Record<ShopCategory, RealProduct[]> = {
  guitar: gearModels.guitar,
  bass: gearModels.bass,
  drums: gearModels.drumKit,
  synth: gearModels.synth,
  amp: [...gearModels.guitarAmp, ...gearModels.bassAmp],
  pedal: Object.values(pedalModels).flat(),
  ...otherProducts,
};

export type ReturnReason = "faulty" | "wrongItem" | "changedMind" | "damagedInTransit";

export interface ShopWords {
  categories: Record<ShopCategory, string>;
  /** Product texts with {name} and {category}. */
  descriptions: string[];
  /** Review texts with {name}, from one star up: low, middle, high. */
  reviews: [low: string[], middle: string[], high: string[]];
  returnReasons: Record<ReturnReason, string>;
}

export const shopWords: Record<LocaleCode, ShopWords> = {
  en: {
    categories: {
      guitar: "Electric guitar",
      bass: "Bass guitar",
      drums: "Drum kit",
      synth: "Synthesizer",
      amp: "Amplifier",
      pedal: "Effects pedal",
      pa: "PA speaker",
      microphone: "Microphone",
      accessory: "Accessory",
    },
    descriptions: [
      "{name}: a {category} that survives the van, the load-in and the drummer.",
      "{name} is the {category} for people who turn it up to eleven.",
      "A {category} with more sustain than a prog solo. Meet {name}.",
      "{name}, a {category} built for the second encore.",
    ],
    reviews: [
      ["{name} gave up before the first chorus.", "{name} hummed louder than the band."],
      ["{name} does the job, like a decent support act.", "{name} is fine, though the manual reads like a concept album."],
      ["{name} is all killer, no filler.", "Played {name} all night and the neighbours know the riff now."],
    ],
    returnReasons: {
      faulty: "Crackles on every downbeat",
      wrongItem: "Ordered a bass, received a ballad-sized box of something else",
      changedMind: "The drummer says we already have three",
      damagedInTransit: "Arrived looking like it had been through a mosh pit",
    },
  },
  da: {
    categories: {
      guitar: "Elguitar",
      bass: "Basguitar",
      drums: "Trommesæt",
      synth: "Synthesizer",
      amp: "Forstærker",
      pedal: "Effektpedal",
      pa: "PA-højttaler",
      microphone: "Mikrofon",
      accessory: "Tilbehør",
    },
    descriptions: [
      "{name}: {category}, der overlever varevognen, indbæringen og trommeslageren.",
      "{name} er valget til dem, der skruer op på elleve. Kategori: {category}.",
      "Mere sustain end en progsolo. {category}: {name}.",
      "{name}, bygget til det andet ekstranummer. Kategori: {category}.",
    ],
    reviews: [
      ["{name} gav op før første omkvæd.", "{name} brummede højere end bandet."],
      ["{name} gør arbejdet, som et godt opvarmningsband.", "{name} er fin, men manualen læses som et konceptalbum."],
      ["{name} er lutter hits og intet fyld.", "Spillede på {name} hele natten, nu kan naboerne riffet."],
    ],
    returnReasons: {
      faulty: "Knaser på hvert etslag",
      wrongItem: "Bestilte en bas, fik en balladestor kasse med noget andet",
      changedMind: "Trommeslageren siger, vi allerede har tre",
      damagedInTransit: "Ankom, som om den havde været en tur i moshpitten",
    },
  },
  sv: {
    categories: {
      guitar: "Elgitarr",
      bass: "Elbas",
      drums: "Trumset",
      synth: "Synt",
      amp: "Förstärkare",
      pedal: "Effektpedal",
      pa: "PA-högtalare",
      microphone: "Mikrofon",
      accessory: "Tillbehör",
    },
    descriptions: [
      "{name}: {category} som överlever turnébussen, inlastningen och trummisen.",
      "{name} är valet för den som vrider upp till elva. Kategori: {category}.",
      "Mer sustain än ett proggsolo. {category}: {name}.",
      "{name}, byggd för andra extranumret. Kategori: {category}.",
    ],
    reviews: [
      ["{name} gav upp före första refrängen.", "{name} brummade högre än bandet."],
      ["{name} gör jobbet, som ett bra förband.", "{name} är okej, men manualen läses som ett temaalbum."],
      ["{name} är bara hits och ingen utfyllnad.", "Spelade på {name} hela natten, nu kan grannarna riffet."],
    ],
    returnReasons: {
      faulty: "Knastrar på varje ettslag",
      wrongItem: "Beställde en bas, fick en balladstor låda med något annat",
      changedMind: "Trummisen säger att vi redan har tre",
      damagedInTransit: "Kom fram som om den varit ett varv i moshpiten",
    },
  },
};
