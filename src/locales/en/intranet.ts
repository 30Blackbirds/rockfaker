import type { IntranetLocale } from "../../core/types.js";

export const enIntranet: IntranetLocale = {
  houseRooms: [
    { key: "kitchen", name: "Kitchen", audience: "house" },
    { key: "tenants", name: "Tenants' room", audience: "tenants" },
  ],
  weekdays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  messages: [
    "Please do the dishes before you leave",
    "Has anyone seen the long XLR cable from {room}?",
    "We are out of coffee. I will buy more on {weekday}",
    "There is a box of old drum heads by the door. Take what you want",
    "We will be a bit loud in {room} tonight, until about {time}",
    "The parcel for {room} is in the hallway",
    "Who do I borrow the ladder from?",
    "Thanks for yesterday, it was a good evening in the kitchen",
    "Please switch off the hallway lights when you leave",
    "Does anyone want to share an order of strings?",
  ],
  notices: [
    { title: "No parking in the yard on {weekday}", body: "A removal van arrives on {weekday} at {time}. Move your cars out of the yard before then." },
    { title: "Water off on {weekday}", body: "The plumber turns off the water on {weekday} from {time} for about two hours." },
    { title: "House meeting on {weekday}", body: "We meet in the kitchen on {weekday} at {time}. Add topics in the tenants' room." },
    { title: "The front door does not lock", body: "The front door does not lock. Use your key until the locksmith has been.", urgent: true },
    { title: "Clearing the basement", body: "Everything in the basement without a name goes to the recycling centre on {weekday}." },
  ],
  ruleLines: [
    "Clean up after yourself in the kitchen.",
    "No loud music in shared rooms after 10 pm.",
    "Lock the front door when you are the last to leave.",
    "Guests must be with someone who has access to the house.",
    "No smoking indoors.",
    "Switch off amplifiers and lights when you leave your studio.",
    "Report faults and damage in the app as soon as you see them.",
    "Bikes go in the bike basement, not in the hallway.",
  ],
  streets: ["Studio Road", "Sound Street", "Record Lane", "String Street", "Drum Avenue", "Microphone Road"],
  postcodes: [
    { postcode: "2200", city: "Copenhagen N" },
    { postcode: "1799", city: "Copenhagen V" },
    { postcode: "8000", city: "Aarhus C" },
    { postcode: "5000", city: "Odense C" },
  ],
  contactLocal: "contact",
};
