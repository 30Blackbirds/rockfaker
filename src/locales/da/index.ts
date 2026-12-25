import { discography } from "../discography.js";
import type { RockstarLocale } from "../../core/types.js";
import { worldNames } from "../world-names.js";
import { daIndustry } from "./industry.js";
import { daIntranet } from "./intranet.js";
import { daPlaces } from "./places.js";

const da: RockstarLocale = {
  code: "da",
  industry: daIndustry,
  places: daPlaces,
  intranet: daIntranet,
  person: {
    firstName: [
      { value: "Lars", weight: 5 },     // Lars Ulrich
      { value: "Kim", weight: 3 },       // Kim Larsen
      { value: "Søren", weight: 2 },
      { value: "Morten", weight: 4 },    // Morten Harket (norsk men tæller)
      { value: "Poul", weight: 2 },
      { value: "Bjørk", weight: 3 },
      { value: "Tina", weight: 3 },      // Tina Dickow
      { value: "Stig", weight: 2 },
      { value: "Nanna", weight: 3 },     // Nanna Øland (Oh Land)
      { value: "Agnes", weight: 2 },     // Agnes Obel
      { value: "Mikael", weight: 2 },
      { value: "Jesper", weight: 2 },
      { value: "Rasmus", weight: 3 },
      { value: "Lukas", weight: 3 },     // Lukas Graham
      { value: "Mø", weight: 4 },
      { value: "Volbeat", weight: 1 },
      { value: "Nikolaj", weight: 2 },
      { value: "Anders", weight: 2 },
      { value: "Pernille", weight: 2 },
      { value: "Karen", weight: 2 },     // Karen Marie Ørsted (MØ)
    ],
    lastName: [
      { value: "Ulrich", weight: 5 },
      { value: "Larsen", weight: 4 },
      { value: "Dickow", weight: 3 },
      { value: "Obel", weight: 3 },
      { value: "Nørgaard", weight: 2 },
      { value: "Øland", weight: 2 },
      { value: "Graham", weight: 3 },
      { value: "Hedegaard", weight: 2 },
      { value: "Christensen", weight: 2 },
      { value: "Ørsted", weight: 3 },
      { value: "Møller", weight: 2 },
      { value: "Petersen", weight: 2 },
      { value: "Thomsen", weight: 2 },
      { value: "Sørensen", weight: 2 },
      { value: "Rasmussen", weight: 3 },
    ],
    prefix: ["Dr.", "DJ", "MC", "Lil'"],
    worldNames,
    suffix: ["Jr.", "III", "the Great"],
  },
  band: {
    name: discography.da.map((artist) => artist.name),
    genre: [
      "Viking Metal",
      "Dansk Rock",
      "Hygge Pop",
      "Nordic Noir Wave",
      "Rødgrød Punk",
      "Smørrebrød Soul",
      "Fjord Folk",
      "Copenhagen Electronica",
      "Skandinavisk Indie",
    ],
    album: discography.da.flatMap((artist) => artist.albums.map((album) => album.title)),
  },
  education: {
    courseTitle: [
      "Matematik A — differentialregning",
      "Dansk skriftlig",
      "Engelsk B — essay writing",
      "Historie — den kolde krig",
      "Fysik — mekanik og energi",
      "Kemi — organiske forbindelser",
      "Biologi — cellebiologi",
      "Samfundsfag — velfærdsstaten",
      "Oldtidskundskab — romersk republik",
      "Idræt — holdtræning",
    ],
    moduleTitle: [
      "Introduktion",
      "Grundbegreber",
      "Øvelser og repetition",
      "Eksamenstræning",
      "Opsamling",
      "Case og analyse",
      "Quiz og test",
      "Dybdegående gennemgang",
    ],
    subject: [
      "Matematik",
      "Dansk",
      "Engelsk",
      "Historie",
      "Fysik",
      "Kemi",
      "Biologi",
      "Samfundsfag",
      "Oldtidskundskab",
      "Idræt",
    ],
    organisation: [
      { name: "Musikskolen Gasolin'", slug: "musikskolen" },
      { name: "Rytmisk Højskole Kashmir", slug: "rytmisk-hoejskole" },
      { name: "Kulturskolen Nephew", slug: "kulturskolen" },
      { name: "Scenekunstskolen Aqua", slug: "scenekunstskolen" },
      { name: "Sangakademiet Mew", slug: "sangakademiet" },
    ],
    lessonTitle: [
      "Rytme og puls — hold takten som Lars Ulrich",
      "Tre akkorder og sandheden",
      "Fra riff til omkvæd",
      "Soundcheck for begyndere",
      "Tekster der sidder fast som en Gasolin'-melodi",
      "Dynamik: fra hvisken til brøl",
      "Lyt som en producer",
      "Scenevane og nerver før Orange Scene",
      "Harmonier i flere stemmer",
      "Sådan øver du smart, ikke bare længe",
    ],
    lessonBody: [
      "Find pulsen først. Tæl **1-2-3-4** og klap med, som om hele Roskilde Festival kigger med.\n\n- Start langsomt\n- Hold tempoet, ikke tempo-trangen",
      "Tre akkorder rækker langt. Spil dem i rækkefølge og lyt efter, hvornår omkvædet *lander*.\n\n- Grundtonen er hjemme\n- Dominanten vil videre",
      "Et godt riff kan nynnes. Prøv at synge det, før du spiller det, som i **D-A-D**'s bedste øjeblikke.\n\n- Gentag det\n- Varier det en smule",
      "Soundcheck er øvelse i at lytte, ikke i at spille højt.\n\n1. Bed om lidt mere i monitoren\n2. Sig *tak* til lydmanden",
      "En tekst skal kunne synges uden at snuble. Læs den højt, som Kim Larsen ville have gjort.\n\n- Korte linjer\n- Billeder frem for forklaringer",
      "Dynamik gør musik levende. Spil samme takt tre gange: **piano**, **mezzoforte**, **forte**.\n\n- Lyt efter forskellen\n- Spar på fortissimo",
      "Producere lytter efter *det, der mangler*. Lyt til Volbeat og tæl lagene.\n\n- Hvad er foran?\n- Hvad er langt tilbage?",
      "Nerver er energi i forkert tøj. Tag tre dybe vejrtrækninger, inden du går på scenen.\n\n- Kend første akkord\n- Smil på første linje",
      "To stemmer er en duet, tre er et kor. Start med terts-harmonier, som Mew gør det.\n\n- Syng din egen stemme sikkert\n- Lyt til de andre",
      "Øv i korte, fokuserede blokke med en klar opgave.\n\n1. Opvarmning\n2. Det svære afsnit langsomt\n3. Spil det hele igennem",
    ],
    quiz: [
      { question: "Hvilket band står bag sangen \"Kvinde min\"?", answer: "Gasolin'", distractors: ["D-A-D", "Aqua", "Nephew"] },
      { question: "Hvilket band har hittet \"Barbie Girl\"?", answer: "Aqua", distractors: ["Alphabeat", "Kashmir", "Mew"] },
      { question: "Hvor mange strenge har en standardguitar?", answer: "6", distractors: ["4", "5", "7"] },
      { question: "Hvad betyder det italienske tempobegreb \"allegro\"?", answer: "Hurtigt og livligt", distractors: ["Langsomt og tungt", "Stærkt", "Blidt"] },
      { question: "Hvilket instrument spiller Lars Ulrich i Metallica?", answer: "Trommer", distractors: ["Bas", "Guitar", "Keyboard"] },
      { question: "Hvor mange slag er der i en 4/4-takt?", answer: "4", distractors: ["2", "3", "6"] },
      { question: "Hvilket band spillede \"Smoke on the Water\"?", answer: "Deep Purple", distractors: ["Led Zeppelin", "Black Sabbath", "Queen"] },
      { question: "Hvad hedder Roskilde Festivals store hovedscene?", answer: "Orange Scene", distractors: ["Arena", "Avalon", "Pavilion"] },
      { question: "Hvem er forsanger i Volbeat?", answer: "Michael Poulsen", distractors: ["Kim Larsen", "Lars Ulrich", "Jacob Hansen"] },
      { question: "Hvor mange fortegn har C-dur?", answer: "Ingen", distractors: ["Ét kryds", "Ét b", "To kryds"] },
    ],
  },
};

export default da;
