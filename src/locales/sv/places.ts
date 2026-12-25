import type { PlacesLocale } from "../../core/types.js";

export const svPlaces: PlacesLocale = {
  kindLabels: {
    studio_house: "Studiohus",
    rehearsal_association: "Replokalsförening",
    band: "Band",
  },
  roleLabels: {
    owner: "Ägare",
    board_member: "Styrelseledamot",
    tenant: "Hyresgäst",
    time_share: "Delar tid",
    engineer: "Tekniker",
    internal: "Personal",
  },
  roleLabelsByKind: {
    rehearsal_association: { owner: "Styrelse", tenant: "Medlemsband" },
    band: { owner: "Administratör", tenant: "Medlem" },
  },
  roomKinds: {
    live_room: { label: "Inspelningsrum", size: [30, 120], capacity: [4, 12] },
    control_room: { label: "Kontrollrum", size: [15, 45], capacity: [2, 6] },
    vocal_booth: { label: "Sångbås", size: [4, 10], capacity: [1, 2] },
    mixing_suite: { label: "Mixrum", size: [12, 30], capacity: [2, 4] },
    drum_room: { label: "Trumrum", size: [15, 40], capacity: [1, 3] },
    rehearsal_room: { label: "Replokal", size: [18, 50], capacity: [4, 8] },
  },
  placeNames: {
    studio_house: ["{word} Studios", "Ljudhuset {word}", "Studiohuset {word}", "{word} Ljudstudio", "{area} Ljudverk"],
    rehearsal_association: ["Replokalsföreningen {word}", "{area} Replokaler", "Föreningen {word}", "Musikföreningen {word}"],
    band: ["{band}", "Replokalen hos {band}"],
  },
  roomNames: {
    studio_house: ["Studio {letter}", "{legend}-rummet", "{word}-rummet", "{word}-studion"],
    rehearsal_association: ["Lokal {n}", "{legend}-rummet", "Källaren", "Vinden", "{word}"],
    band: ["Replokalen", "{word}-rummet", "Källaren"],
  },
  areas: [
    { area: "Södermalm", city: "Stockholm", country: "Sverige" },
    { area: "Vasastan", city: "Stockholm", country: "Sverige" },
    { area: "Hornstull", city: "Stockholm", country: "Sverige" },
    { area: "Majorna", city: "Göteborg", country: "Sverige" },
    { area: "Haga", city: "Göteborg", country: "Sverige" },
    { area: "Hisingen", city: "Göteborg", country: "Sverige" },
    { area: "Möllan", city: "Malmö", country: "Sverige" },
    { area: "Teg", city: "Umeå", country: "Sverige" },
    { area: "Luthagen", city: "Uppsala", country: "Sverige" },
  ],
};
