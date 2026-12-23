/** Rehearsal-room and sound-engineer words. Makers and model names are invented. */

export type PedalSlot = "tuner" | "wah" | "compressor" | "drive" | "modulation" | "delay" | "reverb";

/** Invented makers. Model names are musical wordplay, never a real product. */
export const gearMakers = [
  "Cowbell & Sons",
  "Lemmywerk",
  "Halvtone",
  "Feedback Foundry",
  "Ragnarock Audio",
  "Brown Note Labs",
  "Elvebred Instruments",
  "Ninth Fret Union",
];

export const gearModels = {
  guitar: ["Riffmaster", "Paranoid Custom", "Stairway Junior", "Black Sunday", "Eruption Deluxe"],
  bass: ["Lowrider", "Ace of Bass", "Thunder Thumb", "Sub Rosa", "Kilmister Special"],
  drumKit: ["Bonzo Shell", "Moby Kit", "Ringo Road", "Paradiddle", "Toad"],
  guitarAmp: ["Elevenator", "Wall of Jim", "Smoke on the Watt", "Clean Slate", "Crunchgate"],
  bassAmp: ["Rumble Seat", "Bootsy Box", "Sub Zero", "Walking Line", "Jaco Stack"],
  synth: ["Autobahn", "Oxygene Mini", "Blue Monday", "Trans-Europe", "Chariots"],
};

export const pedalModels: Record<PedalSlot, string[]> = {
  tuner: ["Sabbath Pitch", "Perfect Pitch", "Middle C"],
  wah: ["Voodoo Mouth", "Cry Me a River", "Waka Jawaka"],
  compressor: ["Squeeze Box", "Pressure Drop", "Under Pressure"],
  drive: ["Screaming Trees", "Fuzzy Logic", "Dirty Deeds"],
  modulation: ["Come as You Are Chorus", "Jet Flanger", "Swirlpool"],
  delay: ["Echo Chamber", "Run Like Hell", "Again and Again"],
  reverb: ["Cathedral", "Sea of Love", "Empty Arena"],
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

export const gearWords: Record<"da" | "en", GearWords> = {
  en: {
    guitarTypes: ["single-coil solidbody", "humbucker solidbody", "semi-hollow", "offset with P-90s"],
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
    guitarTypes: ["massiv med single-coils", "massiv med humbuckere", "semiakustisk", "offset med P-90"],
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
};
