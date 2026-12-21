import type { PlacesLocale } from "../../core/types.js";

export const daPlaces: PlacesLocale = {
  kindLabels: {
    studio_house: "Studiehus",
    rehearsal_association: "Øvelokaleforening",
    band: "Band",
  },
  roleLabels: {
    owner: "Ejer",
    board_member: "Bestyrelsesmedlem",
    tenant: "Lejer",
    time_share: "Deler tid",
    engineer: "Tekniker",
    internal: "Personale",
  },
  roleLabelsByKind: {
    rehearsal_association: { owner: "Bestyrelse", tenant: "Medlemsband" },
    band: { owner: "Administrator", tenant: "Medlem" },
  },
  roomKinds: {
    live_room: { label: "Optagerum", size: [30, 120], capacity: [4, 12] },
    control_room: { label: "Kontrolrum", size: [15, 45], capacity: [2, 6] },
    vocal_booth: { label: "Vokalboks", size: [4, 10], capacity: [1, 2] },
    mixing_suite: { label: "Mixerum", size: [12, 30], capacity: [2, 4] },
    drum_room: { label: "Trommerum", size: [15, 40], capacity: [1, 3] },
    rehearsal_room: { label: "Øvelokale", size: [18, 50], capacity: [4, 8] },
  },
  placeNames: {
    studio_house: ["{word} Studios", "Lydhuset {word}", "Studiehuset {word}", "{word} Lydstudie", "{area} Lydværk"],
    rehearsal_association: [
      "Øvelokaleforeningen {word}",
      "{area} Øvelokaler",
      "Foreningen {word}",
      "Musikforeningen {word}",
    ],
    band: ["{band}", "Øvelokalet hos {band}"],
  },
  roomNames: {
    studio_house: ["Studie {letter}", "{legend}-rummet", "{word}-rummet", "{word}-studiet"],
    rehearsal_association: ["Lokale {n}", "{legend}-rummet", "Kælderen", "Loftet", "{word}"],
    band: ["Øvelokalet", "{word}-rummet", "Kælderen"],
  },
  areas: [
    { area: "Nørrebro", city: "København", country: "Danmark" },
    { area: "Vesterbro", city: "København", country: "Danmark" },
    { area: "Nordvest", city: "København", country: "Danmark" },
    { area: "Amager", city: "København", country: "Danmark" },
    { area: "Valby", city: "København", country: "Danmark" },
    { area: "Trøjborg", city: "Aarhus", country: "Danmark" },
    { area: "Godsbanen", city: "Aarhus", country: "Danmark" },
    { area: "Odense C", city: "Odense", country: "Danmark" },
    { area: "Aalborg Øst", city: "Aalborg", country: "Danmark" },
  ],
};
