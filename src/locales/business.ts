import type { LocaleCode } from "../core/types.js";

/** Words for invented music-business paperwork. Every act and company here is made up. */

export type ContractKind = "record" | "publishing" | "booking" | "merch" | "management";
export type InvoiceKind = "rehearsalRent" | "studioDay" | "backlineHire";
export type RoyaltySource = "streaming" | "vinyl" | "cd" | "sync";

export const CONTRACT_KINDS: ContractKind[] = ["record", "publishing", "booking", "merch", "management"];
export const INVOICE_KINDS: InvoiceKind[] = ["rehearsalRent", "studioDay", "backlineHire"];

export interface BusinessWords {
  acts: string[];
  contracts: Record<ContractKind, { label: string; companies: string[] }>;
  territories: string[];
  clauses: string[];
  sources: Record<RoyaltySource, string>;
  invoices: Record<InvoiceKind, { label: string; sellers: string[]; lines: string[] }>;
  funds: string[];
  programmes: string[];
}

export const businessWords: Record<LocaleCode, BusinessWords> = {
  en: {
    acts: ["The Unpaid Encores", "Velvet Feedback", "Drop D Accountants", "Static Cathedral", "The Late Load-Ins", "Cowbell Tribunal"],
    contracts: {
      record: { label: "Record deal", companies: ["Scratched Groove Records", "B-Side Basement Recordings"] },
      publishing: { label: "Publishing deal", companies: ["Middle Eight Publishing", "Hook and Bridge Songs"] },
      booking: { label: "Booking agreement", companies: ["Second Encore Booking", "Night Bus Agency"] },
      merch: { label: "Merchandise deal", companies: ["Tour Shirt Foundry", "Black Tee Trading"] },
      management: { label: "Management agreement", companies: ["Downbeat Custodians", "Green Room Management"] },
    },
    territories: ["World", "Europe", "Nordic countries", "Everywhere the tour bus can reach"],
    clauses: [
      "The drummer may not renegotiate during a fill.",
      "No key change without written consent from the band.",
      "Encores count as overtime.",
      "The tambourine is not a company asset.",
    ],
    sources: { streaming: "Streaming plays", vinyl: "Vinyl LPs", cd: "CDs from the merch table", sync: "Sync placements" },
    invoices: {
      rehearsalRent: { label: "Rehearsal room rent", sellers: ["Egg Carton Rehearsal Rooms"], lines: ["Monthly rehearsal slot", "Amp storage locker", "Coffee for the late riff"] },
      studioDay: { label: "Studio day rate", sellers: ["Tape Hiss Studios"], lines: ["Studio day, drums and bass", "Engineer overtime on the solo", "Reel of analogue tape"] },
      backlineHire: { label: "Backline hire", sellers: ["Borrowed Stack Backline"], lines: ["Full stack hire", "Drum riser", "Spare cymbal stands"] },
    },
    funds: ["The Amplifier Fund", "Foundation for Loud Arts", "The Cowbell Trust"],
    programmes: ["First Album Support", "Tour Van Scheme", "Rehearsal Room Grant"],
  },
  da: {
    acts: ["De Ubetalte Ekstranumre", "Fløjlsfeedback", "Drop D Revisorerne", "Støjkatedralen", "De Sene Opsætninger", "Koklokkeudvalget"],
    contracts: {
      record: { label: "Pladekontrakt", companies: ["Ridset Rille Records", "B-Side Kælderen"] },
      publishing: { label: "Forlagsaftale", companies: ["Mellemstykket Forlag", "Omkvæd og Bro Musik"] },
      booking: { label: "Bookingaftale", companies: ["Ekstranummer Booking", "Natbussen Bureau"] },
      merch: { label: "Merchaftale", companies: ["Tourtrøjesmedjen", "Sort T-shirt Kompagniet"] },
      management: { label: "Managementaftale", companies: ["Taktslagets Management", "Backstagekontoret"] },
    },
    territories: ["Hele verden", "Europa", "Norden", "Så langt turnébussen kører"],
    clauses: [
      "Trommeslageren må ikke genforhandle midt i et fill.",
      "Intet toneartsskift uden bandets skriftlige samtykke.",
      "Ekstranumre tæller som overarbejde.",
      "Tamburinen er ikke selskabets ejendom.",
    ],
    sources: { streaming: "Streamede afspilninger", vinyl: "Vinylplader", cd: "Cd'er fra merchboden", sync: "Sange solgt til film og reklamer" },
    invoices: {
      rehearsalRent: { label: "Leje af øvelokale", sellers: ["Æggebakken Øvelokaler"], lines: ["Fast øvetid for måneden", "Skab til forstærkeren", "Kaffe til det sene riff"] },
      studioDay: { label: "Studiedag", sellers: ["Båndsus Studiet"], lines: ["Studiedag, trommer og bas", "Teknikerens overtid på soloen", "En spole analogbånd"] },
      backlineHire: { label: "Leje af backline", sellers: ["Lånestakken Backline"], lines: ["Leje af fuld stak", "Trommeriser", "Ekstra bækkenstativer"] },
    },
    funds: ["Forstærkerfonden", "Fonden for Høj Kunst", "Koklokkelegatet"],
    programmes: ["Støtte til debutpladen", "Turnébuspuljen", "Øvelokalepuljen"],
  },
  sv: {
    acts: ["De Obetalda Extranumren", "Sammetsrundgång", "Drop D-revisorerna", "Brusets Katedral", "De Sena Inlastningarna", "Koklocksnämnden"],
    contracts: {
      record: { label: "Skivkontrakt", companies: ["Repig Rille Records", "B-sidans Källare"] },
      publishing: { label: "Förlagsavtal", companies: ["Mellanspelet Förlag", "Refräng och Brygga Musik"] },
      booking: { label: "Bokningsavtal", companies: ["Extranumret Bokning", "Nattbussen Byrå"] },
      merch: { label: "Merchavtal", companies: ["Turnétröjsmedjan", "Svarta T-shirtbolaget"] },
      management: { label: "Managementavtal", companies: ["Taktslagets Management", "Logekontoret"] },
    },
    territories: ["Hela världen", "Europa", "Norden", "Så långt turnébussen rullar"],
    clauses: [
      "Trummisen får inte omförhandla mitt i ett fill.",
      "Inget tonartsbyte utan bandets skriftliga samtycke.",
      "Extranummer räknas som övertid.",
      "Tamburinen är inte bolagets egendom.",
    ],
    sources: { streaming: "Strömmade spelningar", vinyl: "Vinylskivor", cd: "Cd-skivor från merchbordet", sync: "Låtar i film och reklam" },
    invoices: {
      rehearsalRent: { label: "Hyra av replokal", sellers: ["Äggkartongen Replokaler"], lines: ["Fast reptid för månaden", "Skåp till förstärkaren", "Kaffe till det sena riffet"] },
      studioDay: { label: "Studiodag", sellers: ["Bandbrus Studion"], lines: ["Studiodag, trummor och bas", "Teknikerns övertid på solot", "En rulle analogband"] },
      backlineHire: { label: "Hyra av backline", sellers: ["Lånestacken Backline"], lines: ["Hyra av full stack", "Trumpodium", "Extra cymbalstativ"] },
    },
    funds: ["Förstärkarfonden", "Stiftelsen för Hög Konst", "Koklocksstipendiet"],
    programmes: ["Stöd till debutskivan", "Turnébusspotten", "Replokalsbidraget"],
  },
};
