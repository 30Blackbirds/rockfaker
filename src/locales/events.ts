import type { LocaleCode } from "../core/types.js";

export type EventType = "rehearsal" | "concert" | "meeting" | "workshop" | "party";

export interface EventWords {
  types: Record<EventType, readonly { title: string; description: string }[]>;
  /** Rooms and halls named after famous studios, songs and places in music. */
  locations: readonly string[];
}

export const eventWords: Record<LocaleCode, EventWords> = {
  en: {
    types: {
      rehearsal: [
        { title: "Rehearsal: Come Together", description: "The whole crew runs it from the top." },
        { title: "Run-through: Under Pressure", description: "A full run-through before the deadline does its own." },
        { title: "Practice: Smells Like Team Spirit", description: "Loud, honest practice. Bring earplugs." },
        { title: "Sectional: Paint It Black", description: "The rhythm section works through the hard bars." },
      ],
      concert: [
        { title: "Live: Purple Rain", description: "Doors open one hour before the first chord." },
        { title: "Gig night: Ace of Spades", description: "No ballads, no apologies." },
        { title: "Acoustic set: Blackbird", description: "A quiet set. Phones stay in pockets." },
        { title: "Release show: London Calling", description: "The new record, played front to back." },
      ],
      meeting: [
        { title: "Planning: The Final Countdown", description: "What ships, what slips and who carries the amps." },
        { title: "Standup: Here Comes the Sun", description: "Fifteen minutes. No solos." },
        { title: "Budget review: Money", description: "The numbers, side A and side B." },
        { title: "Retrospective: Yesterday", description: "What worked, what fell flat and what we try next." },
      ],
      workshop: [
        { title: "Workshop: Back in Black", description: "Hands on: from first riff to finished demo." },
        { title: "Masterclass: Good Vibrations", description: "Harmonies for people who only sing in the shower." },
        { title: "Lab: Money for Nothing", description: "Pricing your work without playing for free." },
        { title: "Clinic: Comfortably Numb", description: "Ear care and hearing protection for loud rooms." },
      ],
      party: [
        { title: "Summer party: Heroes", description: "Food, a jam corner and one very long encore." },
        { title: "Release party: Born to Run", description: "We made it. Come and hear about it." },
        { title: "Christmas lunch: Last Christmas", description: "Bring a gift and keep the receipt." },
        { title: "Farewell: Time of Your Life", description: "One more round for a departing bandmate." },
      ],
    },
    locations: [
      "Room Abbey Road",
      "The Sun Studio room",
      "Rehearsal room B-side",
      "The Electric Lady lounge",
      "Meeting room Kashmir",
      "The backstage kitchen",
      "Hall Graceland",
      "The rooftop by Penny Lane",
    ],
  },
  da: {
    types: {
      rehearsal: [
        { title: "Øver: Smukke unge mennesker", description: "Hele holdet tager den fra toppen." },
        { title: "Gennemspilning: Under Pressure", description: "En fuld gennemspilning, før fristen melder sig." },
        { title: "Øveaften: Kvinde min", description: "Højt og ærligt. Tag ørepropper med." },
        { title: "Sektionsprøve: Paint It Black", description: "Rytmegruppen øver de svære takter." },
      ],
      concert: [
        { title: "Live: Midt om natten", description: "Dørene åbner en time før første akkord." },
        { title: "Koncertaften: Ace of Spades", description: "Ingen ballader og ingen undskyldninger." },
        { title: "Akustisk sæt: Blackbird", description: "Et stille sæt. Telefonerne bliver i lommen." },
        { title: "Releasekoncert: London Calling", description: "Den nye plade spillet fra ende til anden." },
      ],
      meeting: [
        { title: "Planlægning: The Final Countdown", description: "Hvad der udkommer, hvad der skrider, og hvem der bærer forstærkerne." },
        { title: "Morgenmøde: Here Comes the Sun", description: "Et kvarter. Ingen soloer." },
        { title: "Budgetmøde: Money", description: "Tallene, side A og side B." },
        { title: "Tilbageblik: Yesterday", description: "Hvad der virkede, hvad der faldt til jorden, og hvad vi prøver næste gang." },
      ],
      workshop: [
        { title: "Workshop: Back in Black", description: "Fra første riff til færdig demo med hænderne på." },
        { title: "Mesterklasse: Good Vibrations", description: "Korsang for dem, der kun synger i badet." },
        { title: "Værksted: Money for Nothing", description: "Sæt pris på dit arbejde uden at spille gratis." },
        { title: "Kursus: Comfortably Numb", description: "Høreværn og gode ører i larmende lokaler." },
      ],
      party: [
        { title: "Sommerfest: Sommerfuglen", description: "Mad, et jamhjørne og et meget langt ekstranummer." },
        { title: "Releasefest: Born to Run", description: "Vi nåede det. Kom og hør om det." },
        { title: "Julefrokost: Last Christmas", description: "Tag en pakke med, og gem kvitteringen." },
        { title: "Afsked: Time of Your Life", description: "En sidste omgang for en bandmakker, der drager videre." },
      ],
    },
    locations: [
      "Lokale Abbey Road",
      "Sun Studio-lokalet",
      "Øvelokale B-siden",
      "Electric Lady-loungen",
      "Mødelokale Kashmir",
      "Backstagekøkkenet",
      "Salen Graceland",
      "Tagterrassen på Penny Lane",
    ],
  },
  sv: {
    types: {
      rehearsal: [
        { title: "Rep: Come Together", description: "Hela gänget kör från början." },
        { title: "Genomspelning: Under Pressure", description: "En hel genomspelning innan deadline hinner ikapp." },
        { title: "Repkväll: Sommartider", description: "Högt och ärligt. Ta med öronproppar." },
        { title: "Stämrep: Paint It Black", description: "Kompsektionen övar på de svåra takterna." },
      ],
      concert: [
        { title: "Live: Purple Rain", description: "Dörrarna öppnar en timme före första ackordet." },
        { title: "Spelning: Ace of Spades", description: "Inga ballader och inga ursäkter." },
        { title: "Akustiskt set: Blackbird", description: "Ett lugnt set. Telefonerna stannar i fickan." },
        { title: "Releasekonsert: London Calling", description: "Nya skivan spelad från början till slut." },
      ],
      meeting: [
        { title: "Planering: The Final Countdown", description: "Vad som släpps, vad som glider och vem som bär förstärkarna." },
        { title: "Morgonmöte: Here Comes the Sun", description: "En kvart. Inga solon." },
        { title: "Budgetmöte: Money", description: "Siffrorna, sida A och sida B." },
        { title: "Tillbakablick: Yesterday", description: "Vad som funkade, vad som föll platt och vad vi provar härnäst." },
      ],
      workshop: [
        { title: "Workshop: Back in Black", description: "Från första riffet till färdig demo, hands on." },
        { title: "Masterclass: Good Vibrations", description: "Stämsång för dig som bara sjunger i duschen." },
        { title: "Verkstad: Money for Nothing", description: "Ta betalt för jobbet utan att spela gratis." },
        { title: "Kurs: Comfortably Numb", description: "Hörselskydd och rädda öron i högljudda lokaler." },
      ],
      party: [
        { title: "Sommarfest: Dancing Queen", description: "Mat, ett jamhörn och ett väldigt långt extranummer." },
        { title: "Releasefest: Born to Run", description: "Vi klarade det. Kom och hör om det." },
        { title: "Julbord: Last Christmas", description: "Ta med en klapp och spara kvittot." },
        { title: "Avtackning: Time of Your Life", description: "En sista runda för en bandkompis som drar vidare." },
      ],
    },
    locations: [
      "Rum Abbey Road",
      "Sun Studio-rummet",
      "Replokalen B-sidan",
      "Electric Lady-loungen",
      "Mötesrum Kashmir",
      "Backstageköket",
      "Salen Graceland",
      "Takterrassen vid Penny Lane",
    ],
  },
};
