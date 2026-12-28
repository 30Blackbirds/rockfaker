import type { LocaleCode } from "../core/types.js";

export interface CompanyWords {
  first: readonly string[];
  business: readonly string[];
  legalForms: readonly string[];
  industries: readonly string[];
  departments: readonly string[];
  jobTitles: readonly string[];
  slogans: readonly string[];
  /** `#` is a digit. The leading zeros keep the number from matching a registered company. */
  registration: string;
}

export const companyWords: Record<LocaleCode, CompanyWords> = {
  en: {
    first: ["Backbeat", "Feedback", "Reverb", "Downstroke", "Headstock", "Setlist", "Soundcheck", "Fretboard", "Kickdrum", "Crescendo", "Offbeat", "Encore", "Tremolo", "Flight Case", "Gaffer Tape", "Power Chord", "Middle Eight", "B-Side"],
    business: ["Logistics", "Consulting", "Foods", "Labs", "Partners", "Software", "Construction", "Energy", "Media", "Studios", "Trading", "Insurance", "Health", "Design"],
    legalForms: ["Ltd", "Inc", "LLC", "Group"],
    industries: ["Software", "Logistics", "Retail", "Construction", "Food and drink", "Energy", "Media", "Finance", "Health", "Manufacturing", "Education", "Consulting"],
    departments: ["Sales", "Marketing", "Finance", "Human resources", "Engineering", "Operations", "Customer service", "Legal"],
    jobTitles: ["Head of Backline", "Chief Rhythm Officer", "Reverb Analyst", "Setlist Coordinator", "Senior Riff Engineer", "Encore Manager", "Soundcheck Specialist", "Head of Harmony", "Tour Accountant", "Groove Consultant", "Feedback Officer", "Merch Controller"],
    slogans: ["Turned up to eleven.", "We never miss a downbeat.", "Always room for an encore.", "Loud ideas, clean delivery.", "Tuned before we start.", "No filler, only singles.", "From soundcheck to last chorus.", "The rhythm section of your business."],
    registration: "00-#######",
  },
  da: {
    first: ["Baktakt", "Feedback", "Rumklang", "Nedslag", "Gribebræt", "Sætliste", "Lydprøve", "Stortromme", "Crescendo", "Ekstranummer", "Tremolo", "Flightcase", "Gaffatape", "Powerakkord", "Omkvæd", "B-side", "Øvelokale", "Forstærker"],
    business: ["Logistik", "Rådgivning", "Fødevarer", "Labs", "Partnere", "Software", "Byg", "Energi", "Medier", "Studier", "Handel", "Forsikring", "Sundhed", "Design"],
    legalForms: ["ApS", "A/S", "I/S"],
    industries: ["Software", "Logistik", "Detailhandel", "Byggeri", "Fødevarer", "Energi", "Medier", "Finans", "Sundhed", "Produktion", "Uddannelse", "Rådgivning"],
    departments: ["Salg", "Marketing", "Økonomi", "HR", "Udvikling", "Drift", "Kundeservice", "Jura"],
    jobTitles: ["Backlinechef", "Rytmedirektør", "Rumklangsanalytiker", "Sætlistekoordinator", "Senior riffudvikler", "Ekstranummerchef", "Lydprøvespecialist", "Harmoniansvarlig", "Turnébogholder", "Groovekonsulent", "Feedbackansvarlig", "Merchcontroller"],
    slogans: ["Skruet op til elleve.", "Vi misser aldrig et nedslag.", "Altid plads til et ekstranummer.", "Høje idéer, ren levering.", "Stemt inden vi går i gang.", "Ingen fyld, kun singler.", "Fra lydprøve til sidste omkvæd.", "Rytmesektionen i din forretning."],
    registration: "00######",
  },
  sv: {
    first: ["Baktakt", "Feedback", "Rumsklang", "Nedslag", "Greppbräda", "Låtlista", "Soundcheck", "Baskagge", "Crescendo", "Extranummer", "Tremolo", "Flightcase", "Gaffatejp", "Powerackord", "Refräng", "B-sida", "Replokal", "Förstärkare"],
    business: ["Logistik", "Konsult", "Livsmedel", "Labs", "Partners", "Mjukvara", "Bygg", "Energi", "Media", "Studios", "Handel", "Försäkring", "Hälsa", "Design"],
    legalForms: ["AB", "HB", "KB"],
    industries: ["Mjukvara", "Logistik", "Detaljhandel", "Byggbranschen", "Livsmedel", "Energi", "Media", "Finans", "Hälsa", "Tillverkning", "Utbildning", "Konsultverksamhet"],
    departments: ["Försäljning", "Marknad", "Ekonomi", "HR", "Utveckling", "Drift", "Kundtjänst", "Juridik"],
    jobTitles: ["Backlinechef", "Rytmdirektör", "Rumsklangsanalytiker", "Låtlistesamordnare", "Senior riffutvecklare", "Extranummerchef", "Soundcheckspecialist", "Harmoniansvarig", "Turnéekonom", "Groovekonsult", "Feedbackansvarig", "Merchcontroller"],
    slogans: ["Uppskruvat till elva.", "Vi missar aldrig ett nedslag.", "Alltid plats för ett extranummer.", "Höga idéer, ren leverans.", "Stämt innan vi börjar.", "Inget fyllnadsmaterial, bara singlar.", "Från soundcheck till sista refrängen.", "Rytmsektionen i din verksamhet."],
    registration: "00####-####",
  },
};
