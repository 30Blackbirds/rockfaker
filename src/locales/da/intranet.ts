import type { IntranetLocale } from "../../core/types.js";

export const daIntranet: IntranetLocale = {
  houseRooms: [
    { key: "kitchen", name: "Køkkenet", audience: "house" },
    { key: "tenants", name: "Lejerrummet", audience: "tenants" },
  ],
  weekdays: ["mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag", "søndag"],
  messages: [
    "Husk at tage opvasken, inden I går hjem",
    "Er der nogen, der har set det lange XLR-kabel fra {room}?",
    "Kaffen er løbet tør. Jeg køber mere {weekday}",
    "Der står en kasse med gamle trommeskind ved døren. Tag hvad I vil have",
    "Vi spiller lidt højt i {room} i aften, til omkring {time}",
    "Pakken til {room} står i gangen",
    "Hvem låner man stigen af?",
    "Tak for i går, det var en god aften i køkkenet",
    "Husk at slukke lyset i gangen, når I går",
    "Er der nogen, der vil dele en bestilling af strenge?",
  ],
  notices: [
    { title: "Ingen parkering i gården {weekday}", body: "Der kommer en vognmand {weekday} kl. {time}. Flyt jeres biler fra gården inden da." },
    { title: "Vand lukket {weekday}", body: "VVS'eren lukker for vandet {weekday} fra kl. {time} i cirka to timer." },
    { title: "Fællesmøde {weekday}", body: "Vi holder fællesmøde i køkkenet {weekday} kl. {time}. Skriv punkter i lejerrummet." },
    { title: "Hoveddøren låser ikke", body: "Hoveddøren låser ikke. Lås jer ind med nøglen, til låsesmeden har været her.", urgent: true },
    { title: "Oprydning i kælderen", body: "Alt i kælderen uden navn bliver kørt på genbrugspladsen {weekday}." },
  ],
  ruleLines: [
    "Ryd op efter dig i køkkenet.",
    "Ingen høj musik i fællesrum efter kl. 22.",
    "Lås hoveddøren, når du går som den sidste.",
    "Gæster skal følges af en, der har adgang til huset.",
    "Rygning er ikke tilladt indendørs.",
    "Sluk forstærkere og lys, når du forlader dit studie.",
    "Meld fejl og skader i appen, så snart du ser dem.",
    "Cykler står i cykelkælderen, ikke i gangen.",
  ],
  streets: ["Studievej", "Lydgade", "Pladevej", "Strengegade", "Trommeallé", "Mikrofonvej"],
  postcodes: [
    { postcode: "2200", city: "København N" },
    { postcode: "1799", city: "København V" },
    { postcode: "8000", city: "Aarhus C" },
    { postcode: "5000", city: "Odense C" },
  ],
  contactLocal: "kontakt",
};
