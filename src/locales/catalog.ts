/**
 * Vocabulary for invented releases. Titles are built from these words, so no real album or
 * song is reproduced. Magazines are fictional.
 */
export type TitleFamily = "metal" | "punk" | "jazz" | "nocturne" | "rock";

export interface CatalogWords {
  /** Two word lists per family; a title is one of each. */
  titles: Record<TitleFamily, { first: string[]; second: string[] }>;
  magazines: string[];
  /** Blurb templates with {album} and {artist}. */
  blurbs: string[];
}

export const catalogWords: Record<"da" | "en", CatalogWords> = {
  en: {
    titles: {
      metal: {
        first: ["Iron", "Funeral", "Scorched", "Blackened", "Serrated", "Cursed"],
        second: ["Gallows", "Anvil", "Reckoning", "Warhead", "Sermon", "Scythe"],
      },
      punk: {
        first: ["Rotten", "Loud", "Cheap", "No", "Dead End", "Spit"],
        second: ["Kids", "Riot", "Basement", "Future", "Fanzine", "Feedback"],
      },
      jazz: {
        first: ["Blue", "Modal", "Late", "Lydian", "Harbour", "Vesterbro"],
        second: ["Serenade", "Changes", "Quarter", "Nocturne", "Turnaround", "Set"],
      },
      nocturne: {
        first: ["Glass", "Static", "Grey", "Hollow", "Concrete", "Neon"],
        second: ["Distance", "Hours", "Silence", "Rooms", "Signal", "Weather"],
      },
      rock: {
        first: ["Electric", "Midnight", "Thunder", "Dusty", "Velvet", "Restless"],
        second: ["Highway", "Revival", "Jukebox", "Backline", "Encore", "Amplifier"],
      },
    },
    magazines: ["Distortion Weekly", "The Feedback Gazette", "Cowbell Quarterly", "Backline Monthly"],
    blurbs: [
      "{artist} turn every knob to eleven on {album}.",
      "{album} sounds like a soundcheck that accidentally became a masterpiece.",
      "Play {album} loud, then apologise to the neighbours on behalf of {artist}.",
      "On {album}, {artist} finally let the drummer finish a sentence.",
    ],
  },
  da: {
    titles: {
      metal: {
        first: ["Sort", "Jern", "Svovl", "Grav", "Ulve", "Ragnarok"],
        second: ["Galge", "Ambolt", "Dommedag", "Økse", "Messe", "Le"],
      },
      punk: {
        first: ["Rådden", "Høj", "Billig", "Ingen", "Kælder", "Spyt"],
        second: ["Unger", "Ballade", "Opgang", "Fremtid", "Fanzine", "Hyl"],
      },
      jazz: {
        first: ["Blå", "Sen", "Lydisk", "Havne", "Vesterbro", "Modal"],
        second: ["Serenade", "Skift", "Kvarter", "Nocturne", "Vending", "Sæt"],
      },
      nocturne: {
        first: ["Glas", "Grå", "Hul", "Beton", "Neon", "Tavs"],
        second: ["Afstand", "Timer", "Stilhed", "Rum", "Signaler", "Regn"],
      },
      rock: {
        first: ["Elektrisk", "Midnats", "Torden", "Støvet", "Fløjls", "Rastløs"],
        second: ["Motorvej", "Vækkelse", "Jukeboks", "Backline", "Ekstranummer", "Forstærker"],
      },
    },
    magazines: ["Støjbladet", "Feedback-Tidende", "Koklokken", "Øvelokalets Venner"],
    blurbs: [
      "{artist} skruer alle knapper op på elleve på {album}.",
      "{album} lyder som en lydprøve, der ved et uheld blev et mesterværk.",
      "Spil {album} højt, og undskyld bagefter til naboerne på vegne af {artist}.",
      "På {album} lader {artist} endelig trommeslageren tale ud.",
    ],
  },
};
