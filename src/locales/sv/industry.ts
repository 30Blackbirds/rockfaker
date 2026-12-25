import type { IndustryLocale } from "../../core/types.js";

export const svIndustry: IndustryLocale = {
  instruments: ["Elgitarr", "Bas", "Trummor", "Piano", "Synt", "Fiol", "Saxofon", "Trumpet", "Akustisk gitarr", "Cello", "Flöjt", "Sång"],
  modes: ["dur", "moll"],
  words: [
    "Neon", "Norrsken", "Vargar", "Fyrtorn", "Bärnsten", "Midnatt", "Storm", "Koppar", "Vinyl", "Eko",
    "Skuggor", "Åskmuller", "Silver", "Hamn", "Rostiga Strängar", "Frekvens", "Resonans", "Rundgång",
    "Refräng", "Fortissimo", "Vågor", "Brinnande Bro", "Nattbuss", "Elektriskt Hjärta", "Strålkastare",
  ],
  article: "De",
  labelSuffixes: ["Records", "Skivor", "Ljudverk", "Musik", "Skivbolag"],
  venueKinds: [
    { kind: "Scen", min: 300, max: 2500 },
    { kind: "Klubb", min: 80, max: 600 },
    { kind: "Hallen", min: 3000, max: 15000 },
    { kind: "Teatern", min: 400, max: 1500 },
    { kind: "Källaren", min: 50, max: 250 },
  ],
  tourSuffixes: ["Turné", "Live", "Avskedsturné", "Sommarturné"],
  cities: [
    { city: "Stockholm", country: "Sverige" }, { city: "Göteborg", country: "Sverige" },
    { city: "Malmö", country: "Sverige" }, { city: "Umeå", country: "Sverige" },
    { city: "Uppsala", country: "Sverige" }, { city: "Linköping", country: "Sverige" },
    { city: "Köpenhamn", country: "Danmark" }, { city: "Oslo", country: "Norge" },
  ],
  isrcCountry: "SE",
  glossary: [
    { term: "BPM", definition: "Slag per minut; mäter tempot i en låt." },
    { term: "Rider", definition: "Artistens krav på loge, teknik och mat vid en spelning." },
    { term: "Soundcheck", definition: "Provspelning före spelningen, där ljudet ställs in för rummet." },
    { term: "ISRC", definition: "Internationell kod som identifierar en viss inspelning." },
    { term: "Royalty", definition: "Ersättning till rättighetshavare när musiken spelas eller säljs." },
    { term: "A&R", definition: "Skivbolagets talangscout och konstnärliga rådgivare." },
    { term: "Stick", definition: "Parti i en låt som bryter av mot vers och refräng." },
    { term: "Mastering", definition: "Sista tekniska steget som gör en mix redo att ges ut." },
    { term: "Låtlista", definition: "Ordningen på låtarna bandet spelar på en spelning." },
    { term: "Bokning", definition: "Överenskommelse om att ett band spelar på en viss plats en viss dag." },
  ],
};
