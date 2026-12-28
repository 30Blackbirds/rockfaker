import type { LocaleCode } from "../core/types.js";

export interface MessageWords {
  /** `{name}` is the recipient's first name. */
  emails: readonly { subject: string; body: string }[];
  /** Short lines for chat and text messages. */
  short: readonly string[];
  notifications: readonly { level: "info" | "success" | "warning" | "error"; title: string; body: string }[];
}

export const messageWords: Record<LocaleCode, MessageWords> = {
  en: {
    emails: [
      { subject: "Soundcheck moved to 4 pm", body: "Hi {name}, soundcheck is now at 4 pm. Bring earplugs and your patience." },
      { subject: "Encore request", body: "Hi {name}, the last report went down well. Could you play one more and add the figures?" },
      { subject: "Setlist for Monday", body: "Hi {name}, here is Monday's setlist. The budget opens and the roadmap closes." },
      { subject: "Your invoice is on the B-side", body: "Hi {name}, the invoice is attached. It pays better than it plays." },
      { subject: "Feedback on the new riff", body: "Hi {name}, I listened twice. Great hook, but the bridge needs one more pass." },
      { subject: "Tour dates confirmed", body: "Hi {name}, all dates are confirmed. Pack light, the van is small." },
      { subject: "Who took the gaffer tape?", body: "Hi {name}, the last roll left with someone from your crew. No questions asked." },
      { subject: "Rehearsal notes", body: "Hi {name}, we start on the downbeat next time. The notes are attached." },
    ],
    short: [
      "Running late, start the intro without me.",
      "Can you turn it up to eleven?",
      "Found the missing cable.",
      "One more take?",
      "Lunch before soundcheck?",
      "That meeting could have been a single.",
      "The demo sounds great.",
      "Encore at three, don't be late.",
    ],
    notifications: [
      { level: "info", title: "Soundcheck booked", body: "Your slot starts at 4 pm." },
      { level: "success", title: "Track saved", body: "Take two is safely on tape." },
      { level: "warning", title: "Storage almost full", body: "Only room for one more album." },
      { level: "error", title: "Upload dropped the beat", body: "The file did not arrive. Try again." },
      { level: "info", title: "New setlist shared", body: "Open it before the doors do." },
      { level: "success", title: "Payment received", body: "The merch table thanks you." },
    ],
  },
  da: {
    emails: [
      { subject: "Lydprøven er rykket til kl. 16", body: "Hej {name}, lydprøven er nu kl. 16. Tag ørepropper og tålmodighed med." },
      { subject: "Ønske om et ekstranummer", body: "Hej {name}, sidste rapport gik rent ind. Kan du spille én til og tage tallene med?" },
      { subject: "Sætliste til mandag", body: "Hej {name}, her er mandagens sætliste. Budgettet åbner, og planen lukker." },
      { subject: "Fakturaen ligger på B-siden", body: "Hej {name}, fakturaen er vedhæftet. Den betaler sig bedre, end den lyder." },
      { subject: "Feedback på det nye riff", body: "Hej {name}, jeg har lyttet to gange. Stærkt hook, men broen skal have en omgang til." },
      { subject: "Turnédatoerne er på plads", body: "Hej {name}, alle datoer er bekræftet. Pak let, vognen er lille." },
      { subject: "Hvem tog gaffatapen?", body: "Hej {name}, den sidste rulle forsvandt med en fra dit hold. Vi spørger ikke om mere." },
      { subject: "Noter fra øveren", body: "Hej {name}, næste gang starter vi på ettet. Noterne er vedhæftet." },
    ],
    short: [
      "Jeg er forsinket, start introen uden mig.",
      "Kan du skrue op til elleve?",
      "Fandt det kabel, vi manglede.",
      "Et take mere?",
      "Frokost før lydprøven?",
      "Det møde kunne have været en single.",
      "Demoen lyder godt.",
      "Ekstranummer kl. 15, kom til tiden.",
    ],
    notifications: [
      { level: "info", title: "Lydprøve booket", body: "Din tid starter kl. 16." },
      { level: "success", title: "Nummeret er gemt", body: "Andet take ligger sikkert på bånd." },
      { level: "warning", title: "Pladsen er næsten brugt", body: "Der er kun plads til ét album mere." },
      { level: "error", title: "Upload tabte takten", body: "Filen kom ikke frem. Prøv igen." },
      { level: "info", title: "Ny sætliste delt", body: "Åbn den, før dørene åbner." },
      { level: "success", title: "Betaling modtaget", body: "Merchboden siger tak." },
    ],
  },
  sv: {
    emails: [
      { subject: "Soundchecken är flyttad till kl. 16", body: "Hej {name}, soundchecken är nu kl. 16. Ta med öronproppar och tålamod." },
      { subject: "Önskemål om ett extranummer", body: "Hej {name}, senaste rapporten satt fint. Kan du spela en till och ta med siffrorna?" },
      { subject: "Låtlista för måndag", body: "Hej {name}, här är måndagens låtlista. Budgeten öppnar och planen avslutar." },
      { subject: "Fakturan ligger på B-sidan", body: "Hej {name}, fakturan är bifogad. Den lönar sig bättre än den låter." },
      { subject: "Feedback på det nya riffet", body: "Hej {name}, jag har lyssnat två gånger. Stark hook, men sticket behöver ett varv till." },
      { subject: "Turnédatumen är klara", body: "Hej {name}, alla datum är bekräftade. Packa lätt, bussen är liten." },
      { subject: "Vem tog gaffatejpen?", body: "Hej {name}, sista rullen försvann med någon i ditt gäng. Vi frågar inte mer." },
      { subject: "Anteckningar från repet", body: "Hej {name}, nästa gång börjar vi på ettan. Anteckningarna är bifogade." },
    ],
    short: [
      "Jag är sen, börja introt utan mig.",
      "Kan du skruva upp till elva?",
      "Hittade kabeln vi saknade.",
      "En tagning till?",
      "Lunch före soundchecken?",
      "Det mötet kunde ha varit en singel.",
      "Demon låter bra.",
      "Extranummer kl. 15, kom i tid.",
    ],
    notifications: [
      { level: "info", title: "Soundcheck bokad", body: "Din tid börjar kl. 16." },
      { level: "success", title: "Låten är sparad", body: "Andra tagningen ligger tryggt på band." },
      { level: "warning", title: "Utrymmet är nästan slut", body: "Det finns bara plats för ett album till." },
      { level: "error", title: "Uppladdningen tappade takten", body: "Filen kom inte fram. Försök igen." },
      { level: "info", title: "Ny låtlista delad", body: "Öppna den innan dörrarna öppnar." },
      { level: "success", title: "Betalning mottagen", body: "Merchbordet tackar." },
    ],
  },
};
