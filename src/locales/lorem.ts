import type { LocaleCode } from "../core/types.js";

/** Rehearsal-room vocabulary used as filler text. */
export const loremWords: Record<LocaleCode, readonly string[]> = {
  en: "amp arena backline ballad bass beat bridge chord chorus crowd curtain distortion drum echo encore fader feedback fret fuzz gig groove guitar harmony headliner hook intro jam keys lyric merch microphone mosh outro overdrive pedal pick rehearsal reverb rhythm riff roadie setlist snare solo soundcheck stage strings tempo tour tremolo tune venue verse vinyl volume".split(" "),
  da: "akkord arena backline ballade bas bro bækken elguitar ekko ekstranummer fader feedback forstærker fuzz groove guitar harmoni hovednavn intro jamsession koncert kontrabas kor lillestjerne lydprøve lyrik melodi mikrofon omkvæd outro overstyring pedal plekter publikum rytme riff roadie rumklang scene solo spillested stemning stortromme strenge sætliste takt tempo tangenter tromme turné tæppe vers vinyl volumen øvelokale".split(" "),
  sv: "ackord arena backline ballad bas brygga cymbal elgitarr eko extranummer fader feedback förstärkare fuzz groove gitarr harmoni huvudakt intro jam konsert kör ljudkontroll text melodi mikrofon refräng outro överstyrning pedal plektrum publik rytm riff roadie rumsklang scen solo spelställe stämning baskagge strängar låtlista takt tempo tangenter trumma turné ridå vers vinyl volym replokal".split(" "),
};
