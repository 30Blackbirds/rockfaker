import type { IntranetLocale } from "../../core/types.js";

export const svIntranet: IntranetLocale = {
  houseRooms: [
    { key: "kitchen", name: "Köket", audience: "house" },
    { key: "tenants", name: "Hyresgästrummet", audience: "tenants" },
  ],
  weekdays: ["måndag", "tisdag", "onsdag", "torsdag", "fredag", "lördag", "söndag"],
  messages: [
    "Diska innan ni går hem, även efter en tre timmars jam",
    "Har någon sett den långa XLR-kabeln från {room}?",
    "Kaffet är slut. Jag köper mer {weekday}, rock'n'roll kräver koffein",
    "Det står en låda gamla trumskinn vid dörren. Ta vad ni vill",
    "Vi spelar lite högt i {room} i kväll, till ungefär {time}",
    "Paketet till {room} står i hallen, det luktar nya strängar",
    "Vem lånar man stegen av? Discokulan hänger snett",
    "Tack för igår, bra köksallsång",
    "Släck i hallen när ni går, sista man ut spelar outrot",
    "Vill någon dela på en strängbeställning?",
  ],
  notices: [
    { title: "Ingen parkering på gården {weekday}", body: "Lastbilen med backline kommer {weekday} kl. {time}. Flytta bilarna före dess." },
    { title: "Vattnet stängs av {weekday}", body: "Rörmokaren stänger av vattnet {weekday} från kl. {time} i cirka två låtlistor." },
    { title: "Husmöte {weekday}", body: "Husmöte i köket {weekday} kl. {time}. Skriv punkter i hyresgästrummet, inga trumsolon." },
    { title: "Ytterdörren går inte att låsa", body: "Lås replokalerna och förstärkarförrådet tills låssmeden har varit här.", urgent: true },
    { title: "Städning i källaren", body: "Allt i källaren utan namn, även gamla merchkartonger, körs till återvinningen {weekday}." },
  ],
  ruleLines: [
    "Städa efter dig i köket, även efter releasefesten.",
    "Ingen hög musik i gemensamma utrymmen efter kl. 22.",
    "Lås ytterdörren om du är sist ut från repet.",
    "Gäster och groupies följs av någon med tillträde.",
    "Rökning är förbjuden inomhus, rökmaskiner likaså.",
    "Stäng av förstärkare och ljus när du lämnar studion.",
    "Anmäl fel och trasiga kablar i appen direkt.",
    "Cyklar står i cykelkällaren, inte bland gitarrfodralen.",
  ],
  streets: ["Riffgatan", "Refrängvägen", "Plektrumgränden", "Basgången", "Trumallén", "Mikrofonvägen"],
  postcodes: [
    { postcode: "118 20", city: "Stockholm" },
    { postcode: "414 51", city: "Göteborg" },
    { postcode: "214 21", city: "Malmö" },
    { postcode: "903 26", city: "Umeå" },
  ],
  contactLocal: "kontakt",
};
