import type { RockstarLocale } from "../../core/types.js";
import { worldNames } from "../world-names.js";
import { svIndustry } from "./industry.js";
import { svIntranet } from "./intranet.js";
import { svPlaces } from "./places.js";

/** Swedish: from Cornelis to Ghost by way of Gothenburg. */
const sv: RockstarLocale = {
  code: "sv",
  industry: svIndustry,
  places: svPlaces,
  intranet: svIntranet,
  person: {
    firstName: [
      { value: "Björn", weight: 4 }, // Björn Ulvaeus
      { value: "Benny", weight: 4 }, // Benny Andersson
      { value: "Agnetha", weight: 3 },
      { value: "Frida", weight: 3 }, // Anni-Frid Lyngstad
      { value: "Robyn", weight: 3 },
      { value: "Per", weight: 3 }, // Per Gessle
      { value: "Marie", weight: 3 }, // Marie Fredriksson
      { value: "Joey", weight: 2 }, // Joey Tempest
      { value: "Yngwie", weight: 2 },
      { value: "Mikael", weight: 3 }, // Mikael Åkerfeldt
      { value: "Tobias", weight: 3 }, // Tobias Forge
      { value: "Lykke", weight: 2 },
      { value: "Zara", weight: 2 },
      { value: "Håkan", weight: 3 }, // Håkan Hellström
      { value: "Nina", weight: 2 }, // Nina Persson
      { value: "Cornelis", weight: 2 },
      { value: "Monica", weight: 2 }, // Monica Zetterlund
      { value: "Tomas", weight: 2 }, // Tomas Lindberg
      { value: "Ebbot", weight: 1 },
      { value: "José", weight: 2 }, // José González
    ],
    lastName: [
      { value: "Ulvaeus", weight: 4 },
      { value: "Andersson", weight: 5 },
      { value: "Fältskog", weight: 3 },
      { value: "Lyngstad", weight: 2 },
      { value: "Gessle", weight: 3 },
      { value: "Fredriksson", weight: 3 },
      { value: "Tempest", weight: 2 },
      { value: "Malmsteen", weight: 2 },
      { value: "Åkerfeldt", weight: 2 },
      { value: "Forge", weight: 2 },
      { value: "Hellström", weight: 3 },
      { value: "Persson", weight: 3 },
      { value: "Vreeswijk", weight: 2 },
      { value: "Zetterlund", weight: 2 },
      { value: "Lundberg", weight: 2 },
      { value: "Berg", weight: 3 },
      { value: "Larsson", weight: 3 },
    ],
    prefix: ["Dr.", "DJ", "MC", "Lill-"],
    worldNames,
    suffix: ["Jr.", "III", "den Store"],
  },
  band: {
    name: [
      "ABBA", "Europe", "Roxette", "Kent", "The Hives", "Ghost", "Opeth", "Meshuggah",
      "In Flames", "At the Gates", "Bathory", "Entombed", "The Cardigans", "Refused",
      "Sabaton", "The Hellacopters", "Broder Daniel", "Candlemass",
    ],
    genre: [
      "Melodisk Death Metal",
      "Stockholm Death Metal",
      "Svensk Progg",
      "Dansbandsrock",
      "Skandipop",
      "Trallpunk",
      "Svensk Indie",
      "Sleaze Metal",
      "Visrock",
      "Malmö Electronica",
    ],
    album: [
      "Vintermörker",
      "Midnattssol",
      "Järnhjärta",
      "Sista Valsen",
      "Norrsken",
      "Göteborg Brinner",
      "Aska & Guld",
      "Havets Barn",
      "Åska & Blixt",
      "Tre Ackord",
    ],
  },
  education: {
    courseTitle: [
      "Matematik 3c — taktarter med Meshuggah",
      "Svenska 2 — textanalys av Cornelis",
      "Engelska 6 — skriv som The Hives",
      "Historia — Europa före The Final Countdown",
      "Fysik 1 — vågor, feedback och Marshallstackar",
      "Kemi 1 — tungmetaller från Bathory till bly",
      "Biologi 1 — örat efter en Opeth-konsert",
      "Samhällskunskap — Proggen och folkhemmet",
      "Latin — tacktalet från Ghosts sakristia",
      "Idrott och hälsa — uppvärmning till ABBA",
    ],
    moduleTitle: [
      "Intro — första riffet",
      "Grunderna — tre ackord räcker",
      "Övning — en gång till från bryggan",
      "Tentaplugg — sista refrängen",
      "Sammanfattning — greatest hits",
      "Fallstudie — B-sidan",
      "Quiz — gissa introt",
      "Fördjupning — hela dubbelalbumet",
    ],
    subject: [
      "Matematik i 7/8",
      "Svenska visor",
      "Engelska refränger",
      "Historia i vinyl",
      "Fysik och feedback",
      "Kemi och krut",
      "Biologi för trummisar",
      "Samhälle och progg",
      "Latin för dödsmetallare",
      "Idrott i moshpiten",
    ],
    organisation: [
      { name: "Musikskolan Kent", slug: "musikskolan" },
      { name: "Folkhögskolan Europe", slug: "folkhogskolan" },
      { name: "Kulturskolan Roxette", slug: "kulturskolan" },
      { name: "Scenskolan Robyn", slug: "scenskolan" },
      { name: "Sångakademin ABBA", slug: "sangakademin" },
    ],
    lessonTitle: [
      "Rytm och puls — räkna som en Meshuggah-trummis",
      "Tre ackord och sanningen",
      "Från riff till refräng",
      "Soundcheck för nybörjare",
      "Texter som fastnar som en ABBA-hook",
      "Dynamik: från viskning till vrål",
      "Lyssna som en producent",
      "Scennerver före Sweden Rock",
      "Stämsång i flera lager",
      "Öva smart, inte bara länge",
    ],
    lessonBody: [
      "Hitta pulsen först. Räkna **1-2-3-4** och klappa med, som om hela Sweden Rock lyssnar.\n\n- Börja långsamt\n- Håll tempot",
      "Tre ackord räcker långt. Spela dem i ordning och hör när refrängen *landar*.\n\n- Grundtonen är hemma\n- Dominanten vill vidare",
      "Ett bra riff går att nynna. Sjung det innan du spelar det, som i **Europe**s största stunder.\n\n- Upprepa\n- Variera lite",
      "Soundcheck handlar om att lyssna, inte om att spela högt.\n\n1. Be om lite mer i monitorn\n2. Säg *tack* till ljudteknikern",
      "En text ska gå att sjunga utan att snubbla. Läs den högt, som Cornelis hade gjort.\n\n- Korta rader\n- Bilder före förklaringar",
      "Dynamik gör musiken levande. Spela samma takt tre gånger: **piano**, **mezzoforte**, **forte**.\n\n- Hör skillnaden\n- Spara på fortissimo",
      "Producenter lyssnar efter *det som saknas*. Lyssna på Ghost och räkna lagren.\n\n- Vad ligger längst fram?\n- Vad ligger långt bak?",
      "Nerver är energi i fel kläder. Ta tre djupa andetag innan du går upp på scenen.\n\n- Kunna första ackordet\n- Le på första raden",
      "Två stämmor är en duett, tre är en kör. Börja med terser, som i ABBA.\n\n- Sjung din stämma säkert\n- Lyssna på de andra",
      "Öva i korta, fokuserade pass med en tydlig uppgift.\n\n1. Uppvärmning\n2. Det svåra partiet långsamt\n3. Hela låten igen",
    ],
    quiz: [
      { question: "Vilket band släppte \"Waterloo\"?", answer: "ABBA", distractors: ["Europe", "Roxette", "Kent"] },
      { question: "Vilket band ligger bakom \"The Final Countdown\"?", answer: "Europe", distractors: ["Sabaton", "Ghost", "Candlemass"] },
      { question: "Hur många strängar har en vanlig gitarr?", answer: "6", distractors: ["4", "5", "7"] },
      { question: "Vad betyder tempobeteckningen \"allegro\"?", answer: "Snabbt och livligt", distractors: ["Långsamt och tungt", "Starkt", "Mjukt"] },
      { question: "Vilket instrument spelar Lars Ulrich i Metallica?", answer: "Trummor", distractors: ["Bas", "Gitarr", "Klaviatur"] },
      { question: "Hur många slag har en 4/4-takt?", answer: "4", distractors: ["2", "3", "6"] },
      { question: "Vem sjunger i Europe?", answer: "Joey Tempest", distractors: ["Tobias Forge", "Per Gessle", "Mikael Åkerfeldt"] },
      { question: "Vilken duo bestod av Per Gessle och Marie Fredriksson?", answer: "Roxette", distractors: ["The Cardigans", "Kent", "ABBA"] },
      { question: "Vilket Umeåband gjorde \"The Shape of Punk to Come\"?", answer: "Refused", distractors: ["The Hives", "Broder Daniel", "Entombed"] },
      { question: "Hur många förtecken har C-dur?", answer: "Inga", distractors: ["Ett kors", "Ett b", "Två kors"] },
    ],
  },
};

export default sv;
