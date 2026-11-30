import type { IndustryLocale } from "../../core/types.js";

export const daIndustry: IndustryLocale = {
  instruments: ["Elguitar", "Bas", "Trommer", "Klaver", "Synthesizer", "Violin", "Saxofon", "Trompet", "Akustisk guitar", "Cello", "Fløjte", "Vokal"],
  modes: ["dur", "mol"],
  words: [
    "Neon", "Nordlys", "Ulve", "Fyrtårne", "Rav", "Midnat", "Storm", "Kobber", "Vinyl", "Ekko",
    "Skygger", "Tordenskrald", "Sølv", "Havn", "Rustne Strenge", "Frekvens", "Resonans", "Feedback",
    "Refræn", "Fortissimo", "Bølger", "Brændende Bro", "Natbus", "Elektrisk Hjerte", "Lyskaster",
  ],
  article: "De",
  labelSuffixes: ["Records", "Plader", "Lydværk", "Musik", "Pladeselskab"],
  venueKinds: [
    { kind: "Scene", min: 300, max: 2500 },
    { kind: "Klub", min: 80, max: 600 },
    { kind: "Hal", min: 3000, max: 15000 },
    { kind: "Teater", min: 400, max: 1500 },
    { kind: "Kælderen", min: 50, max: 250 },
  ],
  tourSuffixes: ["Turné", "Live", "Afskedsturné", "Sommerturné"],
  cities: [
    { city: "København", country: "Danmark" }, { city: "Aarhus", country: "Danmark" },
    { city: "Odense", country: "Danmark" }, { city: "Aalborg", country: "Danmark" },
    { city: "Roskilde", country: "Danmark" }, { city: "Esbjerg", country: "Danmark" },
    { city: "Malmö", country: "Sverige" }, { city: "Oslo", country: "Norge" },
  ],
  isrcCountry: "DK",
  glossary: [
    { term: "BPM", definition: "Slag pr. minut; måler tempoet i et nummer." },
    { term: "Rider", definition: "Kunstnerens krav til backstage, teknik og forplejning ved en koncert." },
    { term: "Soundcheck", definition: "Prøve før koncerten, hvor lyden justeres til rummet." },
    { term: "ISRC", definition: "Internationalt kodenummer, der identificerer én bestemt indspilning." },
    { term: "Royalties", definition: "Betaling til rettighedshavere, når musikken spilles eller sælges." },
    { term: "A&R", definition: "Pladeselskabets talentspejder og kunstneriske rådgiver." },
    { term: "Bridge", definition: "Mellemstykke i en sang, der skaber kontrast til vers og omkvæd." },
    { term: "Mastering", definition: "Sidste tekniske trin, der gør en mix klar til udgivelse." },
    { term: "Setliste", definition: "Rækkefølgen af numre, bandet spiller til en koncert." },
    { term: "Booking", definition: "Aftale om at et band spiller et bestemt sted på en bestemt dato." },
  ],
};
