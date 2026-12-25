import type { LocaleCode } from "../core/types.js";
/** Rehearsal-room and sound-engineer words, and the real products they describe. */

export type PedalSlot = "tuner" | "wah" | "compressor" | "drive" | "modulation" | "delay" | "reverb";

export interface RealProduct {
  brand: string;
  model: string;
  /** A rough street price in EUR for test data, not a quote. */
  price: number;
  /** About when the model came out. */
  since: number;
  /** Index into the matching type words in `gearWords`. */
  type?: number;
  watts?: number;
  keys?: number;
}

type GearKind = "guitar" | "bass" | "drumKit" | "guitarAmp" | "bassAmp" | "synth";

/** Real makers and models. */
export const gearModels: Record<GearKind, RealProduct[]> = {
  guitar: [
    { brand: "Fender", model: "Stratocaster", price: 1900, since: 1954, type: 0 },
    { brand: "Fender", model: "Telecaster", price: 1800, since: 1951, type: 0 },
    { brand: "Gibson", model: "Les Paul Standard", price: 2700, since: 1958, type: 1 },
    { brand: "Gibson", model: "SG Standard", price: 1800, since: 1961, type: 1 },
    { brand: "Gibson", model: "Explorer", price: 2100, since: 1958, type: 1 },
    { brand: "PRS", model: "Custom 24", price: 3900, since: 1985, type: 1 },
    { brand: "Ibanez", model: "RG550", price: 1100, since: 1987, type: 1 },
    { brand: "Gibson", model: "ES-335", price: 3300, since: 1958, type: 2 },
    { brand: "Epiphone", model: "Sheraton", price: 700, since: 1959, type: 2 },
    { brand: "Fender", model: "Jazzmaster", price: 1900, since: 1958, type: 3 },
    { brand: "Fender", model: "Jaguar", price: 1900, since: 1962, type: 3 },
    { brand: "Fender", model: "Mustang", price: 1100, since: 1964, type: 3 },
  ],
  bass: [
    { brand: "Fender", model: "Precision Bass", price: 1800, since: 1951, type: 0 },
    { brand: "Squier", model: "Classic Vibe '60s Precision Bass", price: 450, since: 2009, type: 0 },
    { brand: "Fender", model: "Jazz Bass", price: 1900, since: 1960, type: 1 },
    { brand: "Music Man", model: "StingRay 5", price: 2800, since: 1987, type: 2 },
    { brand: "Warwick", model: "Corvette", price: 1600, since: 1992, type: 2 },
    { brand: "Ibanez", model: "SR505", price: 700, since: 1993, type: 2 },
    { brand: "Fender", model: "Mustang Bass", price: 1100, since: 1966, type: 3 },
    { brand: "Höfner", model: "500/1", price: 2200, since: 1956, type: 3 },
    { brand: "Gibson", model: "EB-0", price: 1500, since: 1959, type: 3 },
  ],
  drumKit: [
    { brand: "Ludwig", model: "Classic Maple", price: 3200, since: 1970, type: 0 },
    { brand: "DW", model: "Collector's Series", price: 4500, since: 1985, type: 0 },
    { brand: "Pearl", model: "Masters Maple", price: 2600, since: 1993, type: 0 },
    { brand: "Gretsch", model: "USA Custom", price: 3500, since: 1970, type: 0 },
    { brand: "Yamaha", model: "Recording Custom", price: 2800, since: 1975, type: 1 },
    { brand: "Yamaha", model: "Stage Custom Birch", price: 700, since: 1995, type: 1 },
    { brand: "Gretsch", model: "Catalina Club", price: 800, since: 2004, type: 2 },
    { brand: "Ludwig", model: "Vistalite", price: 2400, since: 1972, type: 3 },
  ],
  guitarAmp: [
    { brand: "Fender", model: "'65 Twin Reverb", price: 1700, since: 1965, type: 0, watts: 85 },
    { brand: "Vox", model: "AC30", price: 1100, since: 1959, type: 0, watts: 30 },
    { brand: "Fender", model: "Blues Junior", price: 650, since: 1995, type: 0, watts: 15 },
    { brand: "Marshall", model: "JCM800 2203", price: 2300, since: 1981, type: 1, watts: 100 },
    { brand: "Marshall", model: "1959 Super Lead", price: 2400, since: 1965, type: 1, watts: 100 },
    { brand: "Orange", model: "Rockerverb 50", price: 1800, since: 2004, type: 1, watts: 50 },
    { brand: "Mesa/Boogie", model: "Dual Rectifier", price: 2800, since: 1992, type: 1, watts: 100 },
    { brand: "Roland", model: "JC-120", price: 1200, since: 1975, type: 2, watts: 120 },
    { brand: "Boss", model: "Katana-50", price: 250, since: 2016, type: 3, watts: 50 },
    { brand: "Boss", model: "Katana-100", price: 370, since: 2016, type: 3, watts: 100 },
    { brand: "Line 6", model: "Spider V 30", price: 220, since: 2017, type: 3, watts: 30 },
  ],
  bassAmp: [
    { brand: "Fender", model: "Rumble 100", price: 320, since: 2003, type: 0, watts: 100 },
    { brand: "Markbass", model: "CMD 102P", price: 900, since: 2005, type: 0, watts: 300 },
    { brand: "Ampeg", model: "SVT-CL", price: 1900, since: 1994, type: 1, watts: 300 },
    { brand: "Hartke", model: "HA3500", price: 350, since: 1996, type: 1, watts: 350 },
    { brand: "Gallien-Krueger", model: "800RB", price: 800, since: 1983, type: 2, watts: 300 },
    { brand: "Aguilar", model: "Tone Hammer 500", price: 850, since: 2012, type: 2, watts: 500 },
    { brand: "Orange", model: "Terror Bass", price: 750, since: 2011, type: 2, watts: 500 },
  ],
  synth: [
    { brand: "Moog", model: "Minimoog Model D", price: 4500, since: 1970, type: 0, keys: 44 },
    { brand: "Korg", model: "MS-20 mini", price: 450, since: 2013, type: 0, keys: 37 },
    { brand: "Roland", model: "SH-101", price: 1500, since: 1982, type: 0, keys: 32 },
    { brand: "Sequential", model: "Prophet-5", price: 3500, since: 1978, type: 1, keys: 61 },
    { brand: "Roland", model: "Juno-106", price: 1800, since: 1984, type: 1, keys: 61 },
    { brand: "Yamaha", model: "DX7", price: 600, since: 1983, type: 1, keys: 61 },
    { brand: "Korg", model: "Minilogue", price: 480, since: 2016, type: 1, keys: 37 },
    { brand: "Korg", model: "M1", price: 500, since: 1988, type: 2, keys: 61 },
    { brand: "Yamaha", model: "MODX8+", price: 1500, since: 2022, type: 2, keys: 88 },
    { brand: "Roland", model: "Fantom-8", price: 3500, since: 2019, type: 2, keys: 88 },
    { brand: "ARP", model: "2600", price: 3900, since: 1971, type: 3, keys: 49 },
    { brand: "Moog", model: "Grandmother", price: 950, since: 2018, type: 3, keys: 32 },
  ],
};

export const pedalModels: Record<PedalSlot, RealProduct[]> = {
  tuner: [
    { brand: "Boss", model: "TU-3", price: 100, since: 2009 },
    { brand: "TC Electronic", model: "PolyTune 3", price: 100, since: 2017 },
    { brand: "Korg", model: "Pitchblack", price: 80, since: 2008 },
  ],
  wah: [
    { brand: "Dunlop", model: "Cry Baby GCB95", price: 100, since: 1982 },
    { brand: "Vox", model: "V847", price: 100, since: 1994 },
    { brand: "Morley", model: "Bad Horsie", price: 150, since: 1997 },
  ],
  compressor: [
    { brand: "MXR", model: "Dyna Comp", price: 100, since: 1976 },
    { brand: "Boss", model: "CS-3", price: 110, since: 1986 },
    { brand: "Keeley", model: "Compressor Plus", price: 150, since: 2015 },
  ],
  drive: [
    { brand: "Ibanez", model: "TS9 Tube Screamer", price: 120, since: 1982 },
    { brand: "Boss", model: "DS-1", price: 60, since: 1978 },
    { brand: "Electro-Harmonix", model: "Big Muff Pi", price: 100, since: 1975 },
  ],
  modulation: [
    { brand: "Boss", model: "CE-2W", price: 200, since: 2016 },
    { brand: "Electro-Harmonix", model: "Small Clone", price: 100, since: 1983 },
    { brand: "MXR", model: "Phase 90", price: 100, since: 1975 },
  ],
  delay: [
    { brand: "Boss", model: "DD-3", price: 140, since: 1986 },
    { brand: "Electro-Harmonix", model: "Memory Man", price: 220, since: 1978 },
    { brand: "Strymon", model: "TimeLine", price: 480, since: 2011 },
  ],
  reverb: [
    { brand: "Electro-Harmonix", model: "Holy Grail", price: 140, since: 2002 },
    { brand: "Boss", model: "RV-6", price: 150, since: 2015 },
    { brand: "Strymon", model: "BigSky", price: 500, since: 2013 },
  ],
};

export const otherProducts: Record<"pa" | "microphone" | "accessory", RealProduct[]> = {
  pa: [
    { brand: "QSC", model: "K12.2", price: 900, since: 2018 },
    { brand: "JBL", model: "EON715", price: 450, since: 2020 },
    { brand: "Yamaha", model: "DBR12", price: 400, since: 2014 },
    { brand: "RCF", model: "ART 912-A", price: 550, since: 2020 },
    { brand: "Electro-Voice", model: "ZLX-12P", price: 380, since: 2013 },
  ],
  microphone: [
    { brand: "Shure", model: "SM58", price: 110, since: 1966 },
    { brand: "Shure", model: "SM57", price: 110, since: 1965 },
    { brand: "Shure", model: "Beta 58A", price: 170, since: 1996 },
    { brand: "Sennheiser", model: "e 835", price: 90, since: 1999 },
    { brand: "Sennheiser", model: "MD 421", price: 380, since: 1960 },
    { brand: "AKG", model: "C414", price: 900, since: 1971 },
    { brand: "Neumann", model: "KMS 105", price: 650, since: 1998 },
  ],
  accessory: [
    { brand: "Ernie Ball", model: "Regular Slinky", price: 7, since: 1962 },
    { brand: "D'Addario", model: "EXL110", price: 7, since: 1974 },
    { brand: "Dunlop", model: "Tortex picks (12-pack)", price: 8, since: 1981 },
    { brand: "Hercules", model: "GS414B guitar stand", price: 35, since: 2005 },
    { brand: "Vic Firth", model: "American Classic 5A", price: 13, since: 1970 },
    { brand: "Shure", model: "SE215 earphones", price: 110, since: 2011 },
  ],
};

/** Signal-chain order, guitar first and amp last. */
export const PEDAL_ORDER: PedalSlot[] = ["tuner", "wah", "compressor", "drive", "modulation", "delay", "reverb"];

export interface GearWords {
  guitarTypes: string[];
  bassTypes: string[];
  guitarAmpTypes: string[];
  bassAmpTypes: string[];
  synthTypes: string[];
  drumShells: string[];
  riderItems: string[];
  riderJokes: string[];
  riderNote: string;
  extras: string[];
  faults: { item: string; issues: string[] }[];
}

export const gearWords: Record<LocaleCode, GearWords> = {
  en: {
    guitarTypes: ["single-coil solidbody", "humbucker solidbody", "semi-hollow", "offset solidbody"],
    bassTypes: ["4-string precision-style", "4-string jazz-style", "5-string active", "short-scale"],
    guitarAmpTypes: ["tube combo", "tube half stack", "solid-state combo", "modelling combo"],
    bassAmpTypes: ["bass combo", "bass stack with 4x10", "bass head with 1x15"],
    synthTypes: ["analog monosynth", "polyphonic synth", "digital workstation", "modular rig"],
    drumShells: ["maple", "birch", "mahogany", "acrylic"],
    riderItems: [
      "8 black towels, no logos",
      "24 bottles of still water",
      "2 sets of guitar strings, 10-46",
      "1 set of bass strings, 45-105",
      "1 pair of drumsticks more than the drummer thinks",
      "Gaffer tape, black, two rolls",
      "Hot coffee before soundcheck",
    ],
    riderJokes: [
      "More cowbell, one (1) unit",
      "No brown M&Ms in the green room",
      "A chair that has never heard Wonderwall",
      "One working jack cable, honestly",
      "Volume knobs that go to eleven",
    ],
    riderNote: "Fictional rider. No drummers were promised anything.",
    extras: ["2 boom stands", "4 jack cables", "Music stand with last week's setlist", "Box of earplugs"],
    faults: [
      { item: "bass guitar", issues: ["buzzing on the 4th string", "loose input jack", "dead B string"] },
      { item: "guitar amp", issues: ["crackles when the reverb is up", "smells of hot Spinal Tap", "only goes to ten"] },
      { item: "PA mixer", issues: ["crackling on input 3", "channel 5 is mute", "phantom power will not switch off"] },
      { item: "drum kit", issues: ["split crash cymbal", "kick pedal squeaks in 7/8", "torn snare head"] },
      { item: "vocal mic", issues: ["feeds back at 2 kHz", "cuts out on the chorus"] },
    ],
  },
  da: {
    guitarTypes: ["massiv med single-coils", "massiv med humbuckere", "semiakustisk", "offset solidbody"],
    bassTypes: ["4-strenget precision-stil", "4-strenget jazz-stil", "5-strenget aktiv", "kortskala"],
    guitarAmpTypes: ["rørcombo", "rør-halfstack", "transistorcombo", "modeling-combo"],
    bassAmpTypes: ["bascombo", "bas-stack med 4x10", "bastop med 1x15"],
    synthTypes: ["analog monosynth", "polyfonisk synth", "digital workstation", "modulær rig"],
    drumShells: ["ahorn", "birk", "mahogni", "akryl"],
    riderItems: [
      "8 sorte håndklæder uden logo",
      "24 flasker vand uden brus",
      "2 sæt guitarstrenge, 10-46",
      "1 sæt basstrenge, 45-105",
      "Et par trommestikker mere, end trommeslageren tror",
      "Gaffatape, sort, to ruller",
      "Varm kaffe før lydprøve",
    ],
    riderJokes: [
      "Mere koklokke, en (1) styk",
      "Ingen brune M&M's i backstagerummet",
      "En stol, der aldrig har hørt Wonderwall",
      "Ét jackkabel, der rent faktisk virker",
      "Volumenknapper, der går til elleve",
    ],
    riderNote: "Fiktiv rider. Ingen trommeslager er blevet lovet noget.",
    extras: ["2 bommestativer", "4 jackkabler", "Nodestativ med sidste uges sætliste", "Kasse med ørepropper"],
    faults: [
      { item: "basguitar", issues: ["snerrer på 4. streng", "løst jackstik", "død H-streng"] },
      { item: "guitarforstærker", issues: ["knitrer når rumklangen er skruet op", "lugter af varm Spinal Tap", "går kun til ti"] },
      { item: "PA-mixer", issues: ["knas i indgang 3", "kanal 5 er stum", "fantomstrømmen kan ikke slukkes"] },
      { item: "trommesæt", issues: ["flækket crashbækken", "stortrommepedalen piber i 7/8", "flænge i lilletrommeskindet"] },
      { item: "sangmikrofon", issues: ["hyler ved 2 kHz", "falder ud i omkvædet"] },
    ],
  },
  sv: {
    guitarTypes: ["solid med single coils", "solid med humbuckers", "halvakustisk", "offset solidbody"],
    bassTypes: ["4-strängad precision-stil", "4-strängad jazz-stil", "5-strängad aktiv", "kortskala"],
    guitarAmpTypes: ["rörcombo", "rörstack med halvlåda", "transistorcombo", "modellerande combo"],
    bassAmpTypes: ["bascombo", "basstack med 4x10", "bastopp med 1x15"],
    synthTypes: ["analog monosynt", "polyfonisk synt", "digital arbetsstation", "modulärrigg"],
    drumShells: ["lönn", "björk", "mahogny", "akryl"],
    riderItems: [
      "8 svarta handdukar utan logga",
      "24 flaskor stilla vatten",
      "2 set gitarrsträngar, 10-46",
      "1 set bassträngar, 45-105",
      "Ett par trumstockar fler än trummisen tror",
      "Gaffatejp, svart, två rullar",
      "Varmt kaffe före soundcheck",
    ],
    riderJokes: [
      "Mer koskälla, en (1) enhet",
      "Inga bruna M&M's i logen",
      "En stol som aldrig har hört Wonderwall",
      "En telekabel som faktiskt fungerar",
      "Volymrattar som går till elva",
    ],
    riderNote: "Påhittad rider. Ingen trummis har blivit lovad något.",
    extras: ["2 bomstativ", "4 telekablar", "Notställ med förra veckans låtlista", "Låda med öronproppar"],
    faults: [
      { item: "elbas", issues: ["rasslar på 4:e strängen", "glappt jack", "död H-sträng"] },
      { item: "gitarrförstärkare", issues: ["sprakar när reverbet dras upp", "luktar varm Spinal Tap", "går bara till tio"] },
      { item: "PA-mixer", issues: ["knaster på ingång 3", "kanal 5 är stum", "fantommatningen går inte att stänga av"] },
      { item: "trumset", issues: ["sprucken crashcymbal", "baskaggepedalen gnisslar i 7/8", "revan i virvelskinnet"] },
      { item: "sångmikrofon", issues: ["rundgång vid 2 kHz", "försvinner i refrängen"] },
    ],
  },
};
