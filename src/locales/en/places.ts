import type { PlacesLocale } from "../../core/types.js";

export const enPlaces: PlacesLocale = {
  kindLabels: {
    studio_house: "Studio house",
    rehearsal_association: "Rehearsal-room association",
    band: "Band",
  },
  roleLabels: {
    owner: "Owner",
    board_member: "Board member",
    tenant: "Tenant",
    time_share: "Time-share user",
    engineer: "Engineer",
    internal: "Staff",
  },
  roleLabelsByKind: {
    rehearsal_association: { owner: "Board", tenant: "Member band" },
    band: { owner: "Administrator", tenant: "Member" },
  },
  roomKinds: {
    live_room: { label: "Live room", size: [30, 120], capacity: [4, 12] },
    control_room: { label: "Control room", size: [15, 45], capacity: [2, 6] },
    vocal_booth: { label: "Vocal booth", size: [4, 10], capacity: [1, 2] },
    mixing_suite: { label: "Mixing suite", size: [12, 30], capacity: [2, 4] },
    drum_room: { label: "Drum room", size: [15, 40], capacity: [1, 3] },
    rehearsal_room: { label: "Rehearsal room", size: [18, 50], capacity: [4, 8] },
  },
  placeNames: {
    studio_house: ["{word} Studios", "{word} Sound", "{word} Recording", "The {word} Studio House", "{area} Sound Works"],
    rehearsal_association: [
      "{word} Rehearsal Rooms",
      "{area} Rehearsal Association",
      "The {word} Practice Society",
      "{word} Band Rooms",
    ],
    band: ["{band}", "{band} Rehearsal Room"],
  },
  roomNames: {
    studio_house: ["Studio {letter}", "The {legend} Room", "{word} Room", "The {word} Suite"],
    rehearsal_association: ["Room {n}", "The {legend} Room", "The Basement", "The Loft", "{word}"],
    band: ["The Rehearsal Room", "The {word} Room", "The Basement"],
  },
  areas: [
    { area: "Camden", city: "London", country: "United Kingdom" },
    { area: "Hackney", city: "London", country: "United Kingdom" },
    { area: "Brooklyn", city: "New York", country: "United States" },
    { area: "Silver Lake", city: "Los Angeles", country: "United States" },
    { area: "East Nashville", city: "Nashville", country: "United States" },
    { area: "Capitol Hill", city: "Seattle", country: "United States" },
    { area: "Kreuzberg", city: "Berlin", country: "Germany" },
    { area: "Temple Bar", city: "Dublin", country: "Ireland" },
  ],
};
