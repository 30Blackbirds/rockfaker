import type { LocaleCode } from "../core/types.js";
/** Fan and forum words. All wordplay; no real person, shop, street or post is quoted. */

import type { ArtistGenre } from "./music-world.js";

export type ReviewKind = "gig" | "album";
export type ChatRoomKind = "tour" | "label" | "fans";
export type MerchKind = "t-shirt" | "hoodie" | "longsleeve" | "tote" | "vinyl";

/** Eras a fan of each genre may love most; every name is a key of `genreEras`. */
export const TASTE_ERAS: Record<ArtistGenre, string[]> = {
  rock: ["classic rock", "hard rock", "grunge"],
  metal: ["thrash metal", "doom metal", "viking metal"],
  blues: ["blues rock"],
  jazz: ["bebop"],
  electronic: ["acid house", "copenhagen electronica"],
  "post-punk": ["punk rock", "nordic noir wave"],
};

export interface FanWords {
  reviews: Record<ReviewKind, string[]>;
  merchItems: Record<MerchKind, string>;
  colourways: string[];
  streets: string[];
  /** Thread titles by category. */
  threads: { category: string; titles: string[] }[];
  chat: Record<ChatRoomKind, string[]>;
}

export const fanWords: Record<LocaleCode, FanWords> = {
  en: {
    reviews: {
      gig: [
        "{target} played so loud my ears are still doing the encore.",
        "Lost my voice and one shoe in the pit for {target}. Worth it.",
        "{target} stretched one riff to nine minutes and I wanted ten.",
        "The bass at {target} rearranged my organs in drop D.",
      ],
      album: [
        "Played {target} until the needle asked for a day off.",
        "{target} has one ballad too many and I cried to every single one.",
        "Side B of {target} is where the amplifiers really wake up.",
        "My neighbours now know every chorus on {target}.",
      ],
    },
    merchItems: {
      "t-shirt": "Tour tee",
      hoodie: "Backline hoodie",
      longsleeve: "Setlist longsleeve",
      tote: "Vinyl tote bag",
      vinyl: "Coloured vinyl LP",
    },
    colourways: ["black on black", "bone white", "oxblood", "amp tolex brown", "faded denim"],
    streets: ["Paranoid Boulevard", "Stairway Lane", "Cowbell Court", "Feedback Road", "Encore Avenue"],
    threads: [
      {
        category: "gear",
        titles: ["Best tuning for a D-beat riff?", "Which fuzz pedal before the solo?", "Do I really need a second snare?"],
      },
      {
        category: "records",
        titles: ["Is the second album really better?", "Which side B deserves more love?", "Cassette or vinyl for doom?"],
      },
      {
        category: "gigs",
        titles: ["Who is queuing early for the encore?", "Earplugs that survive a doom set?", "Spare ticket, will trade for a setlist"],
      },
    ],
    chat: {
      tour: [
        "Van leaves at nine, drummers included.",
        "Who has the gaffer tape and the good setlist?",
        "Soundcheck moved to five. Bring the spare snare.",
        "Merch box is lighter than a ballad, we need more shirts.",
      ],
      label: [
        "Test pressing sounds huge, side B needs one more listen.",
        "Can the single be under four minutes? Asking for radio.",
        "Artwork is late, the riff is not.",
        "The B-side is better than the single. Discuss.",
      ],
      fans: [
        "Doors in an hour, save me a spot by the monitors.",
        "That encore! My voice is gone until the next tour.",
        "Anyone film the drum solo?",
        "Trading a tour poster for a test pressing.",
      ],
    },
  },
  da: {
    reviews: {
      gig: [
        "{target} spillede så højt, at mine ører stadig giver ekstranummer.",
        "Mistede stemmen og den ene sko i pitten til {target}. Det hele værd.",
        "{target} trak ét riff ud i ni minutter, og jeg ville have ti.",
        "Bassen til {target} flyttede rundt på mine organer i drop D.",
      ],
      album: [
        "Spillede {target}, til pickuppen bad om en fridag.",
        "{target} har en ballade for meget, og jeg græd til dem alle.",
        "Side B på {target} er der, hvor forstærkerne vågner.",
        "Naboerne kan nu alle omkvæd på {target}.",
      ],
    },
    merchItems: {
      "t-shirt": "Turné-T-shirt",
      hoodie: "Backline-hættetrøje",
      longsleeve: "Sætliste-langærmet",
      tote: "Mulepose til vinyl",
      vinyl: "Farvet vinyl-LP",
    },
    colourways: ["sort på sort", "benhvid", "oksblod", "tolexbrun", "falmet denim"],
    streets: ["Riffgade", "Koklokkevej", "Feedbackstræde", "Ekstranummervej", "Trommesolo Allé"],
    threads: [
      {
        category: "grej",
        titles: ["Bedste stemning til et D-beat-riff?", "Hvilken fuzz før soloen?", "Skal jeg virkelig have en ekstra lilletromme?"],
      },
      {
        category: "plader",
        titles: ["Er den anden plade virkelig bedre?", "Hvilken B-side fortjener mere kærlighed?", "Kassettebånd eller vinyl til doom?"],
      },
      {
        category: "koncerter",
        titles: ["Hvem stiller sig tidligt i kø til ekstranummeret?", "Ørepropper der overlever et doom-sæt?", "Ekstra billet byttes for en sætliste"],
      },
    ],
    chat: {
      tour: [
        "Vognen kører klokken ni, trommeslagere inklusive.",
        "Hvem har gaffatapen og den rigtige sætliste?",
        "Lydprøven er rykket til fem. Tag den ekstra lilletromme med.",
        "Merchkassen er lettere end en ballade, vi mangler trøjer.",
      ],
      label: [
        "Prøvepresningen lyder kæmpestort, side B skal høres en gang til.",
        "Kan singlen komme under fire minutter? Radioen spørger.",
        "Coveret er forsinket, riffet er ikke.",
        "B-siden er bedre end singlen. Diskutér.",
      ],
      fans: [
        "Dørene åbner om en time, hold en plads ved monitorerne.",
        "Sikke et ekstranummer! Stemmen er væk til næste turné.",
        "Var der nogen, der filmede trommesoloen?",
        "Bytter en turnéplakat for en prøvepresning.",
      ],
    },
  },
  sv: {
    reviews: {
      gig: [
        "{target} spelade så högt att öronen fortfarande kör extranummer.",
        "Tappade rösten och ena skon i pitten på {target}. Värt det.",
        "{target} drog ut ett riff i nio minuter och jag ville ha tio.",
        "Basen på {target} möblerade om mina organ i drop D.",
      ],
      album: [
        "Spelade {target} tills pickupen begärde ledigt.",
        "{target} har en ballad för mycket och jag grät till varenda en.",
        "B-sidan på {target} är där förstärkarna vaknar.",
        "Grannarna kan nu alla refränger på {target}.",
      ],
    },
    merchItems: {
      "t-shirt": "Turné-t-shirt",
      hoodie: "Backline-huvtröja",
      longsleeve: "Långärmad låtlistetröja",
      tote: "Tygkasse för vinyl",
      vinyl: "Färgad vinyl-LP",
    },
    colourways: ["svart på svart", "benvit", "oxblod", "tolexbrun", "urblekt denim"],
    streets: ["Riffgatan", "Koskällevägen", "Rundgångsgränd", "Extranummervägen", "Trumsoloallén"],
    threads: [
      {
        category: "prylar",
        titles: ["Bästa stämningen för ett D-takt-riff?", "Vilken fuzz före solot?", "Behöver jag verkligen en extra virvel?"],
      },
      {
        category: "skivor",
        titles: ["Är andra plattan verkligen bättre?", "Vilken B-sida förtjänar mer kärlek?", "Kassett eller vinyl till doom?"],
      },
      {
        category: "spelningar",
        titles: ["Vem köar tidigt för extranumret?", "Öronproppar som överlever ett doomset?", "Biljett över, byter mot en låtlista"],
      },
    ],
    chat: {
      tour: [
        "Bussen går klockan nio, trummisar inräknade.",
        "Vem har gaffan och den riktiga låtlistan?",
        "Soundcheck flyttat till fem. Ta med extravirveln.",
        "Merchlådan är lättare än en ballad, vi behöver fler tröjor.",
      ],
      label: [
        "Testpressen låter enormt, B-sidan behöver en lyssning till.",
        "Kan singeln bli under fyra minuter? Radion undrar.",
        "Omslaget är sent, det är inte riffet.",
        "B-sidan är bättre än singeln. Diskutera.",
      ],
      fans: [
        "Insläpp om en timme, håll en plats vid monitorerna.",
        "Vilket extranummer! Rösten är borta till nästa turné.",
        "Var det någon som filmade trumsolot?",
        "Byter en turnéaffisch mot en testpress.",
      ],
    },
  },
};
