import type { IndustryLocale } from "../../core/types.js";

export const enIndustry: IndustryLocale = {
  instruments: ["Electric guitar", "Bass", "Drums", "Piano", "Synthesizer", "Violin", "Saxophone", "Trumpet", "Acoustic guitar", "Cello", "Flute", "Vocals"],
  modes: ["major", "minor"],
  words: [
    "Neon", "Thunder", "Velvet", "Wolves", "Lighthouse", "Amber", "Midnight", "Storm", "Copper", "Vinyl",
    "Echo", "Shadows", "Silver", "Harbor", "Rusty Strings", "Frequency", "Resonance", "Feedback",
    "Chorus", "Fortissimo", "Waves", "Burning Bridge", "Night Bus", "Electric Heart", "Spotlight",
  ],
  article: "The",
  labelSuffixes: ["Records", "Recordings", "Music", "Sound Works", "Vinyl Co."],
  venueKinds: [
    { kind: "Stage", min: 300, max: 2500 },
    { kind: "Club", min: 80, max: 600 },
    { kind: "Arena", min: 3000, max: 20000 },
    { kind: "Theatre", min: 400, max: 1500 },
    { kind: "Cellar", min: 50, max: 250 },
  ],
  tourSuffixes: ["Tour", "Live", "Farewell Tour", "Summer Tour"],
  cities: [
    { city: "London", country: "United Kingdom" }, { city: "Berlin", country: "Germany" },
    { city: "Seattle", country: "United States" }, { city: "Austin", country: "United States" },
    { city: "Nashville", country: "United States" }, { city: "Tokyo", country: "Japan" },
    { city: "Sydney", country: "Australia" }, { city: "Dublin", country: "Ireland" },
  ],
  isrcCountry: "US",
  glossary: [
    { term: "BPM", definition: "Beats per minute; measures the tempo of a track." },
    { term: "Rider", definition: "The artist's list of backstage, technical and catering requirements for a show." },
    { term: "Soundcheck", definition: "Rehearsal before the show where the sound is tuned to the room." },
    { term: "ISRC", definition: "International code that identifies one specific recording." },
    { term: "Royalties", definition: "Payments to rights holders when music is played or sold." },
    { term: "A&R", definition: "The label's talent scout and creative adviser." },
    { term: "Bridge", definition: "A section that contrasts with the verse and chorus." },
    { term: "Mastering", definition: "Final technical step that prepares a mix for release." },
    { term: "Setlist", definition: "The order of songs a band plays at a show." },
    { term: "Booking", definition: "An agreement that a band plays a given place on a given date." },
  ],
};
