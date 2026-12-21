/**
 * Real-world music reference data shared by all locales: names do not translate.
 * Everything here was checked for plausibility; addresses were verified against public
 * listings (venue sites, tourism boards, Wikipedia). Closed venues are kept for the legend and
 * flagged with `closed: true`. Nothing here is drawn by existing modules, so adding entries
 * never changes seeded fixture output.
 */

/** A real musician. Mononyms (Slash, Morrissey) have `last: null`; use `first` as the full name. */
export interface MusicianName {
  first: string;
  last: string | null;
}

export type ArtistGenre = "rock" | "metal" | "blues" | "jazz" | "electronic" | "post-punk";

export const ARTIST_GENRES: readonly ArtistGenre[] = ["rock", "metal", "blues", "jazz", "electronic", "post-punk"];

const m = (first: string, last: string | null): MusicianName => ({ first, last });

/** Musicians split into first and last name; stage names are kept as written ("Muddy" "Waters"). */
export const musicianNames: MusicianName[] = [
  m("Jimi", "Hendrix"), m("Jimmy", "Page"), m("Robert", "Plant"), m("John", "Bonham"),
  m("Ozzy", "Osbourne"), m("Tony", "Iommi"), m("Geezer", "Butler"), m("Bill", "Ward"),
  m("James", "Hetfield"), m("Lars", "Ulrich"), m("Kirk", "Hammett"), m("Cliff", "Burton"),
  m("Dave", "Mustaine"), m("Tom", "Araya"), m("Kerry", "King"), m("Phil", "Anselmo"),
  m("Bruce", "Dickinson"), m("Steve", "Harris"), m("Rob", "Halford"), m("Lemmy", "Kilmister"),
  m("Randy", "Rhoads"), m("Ritchie", "Blackmore"), m("Angus", "Young"), m("Bon", "Scott"),
  m("Slash", null), m("Axl", "Rose"), m("Duff", "McKagan"), m("Mick", "Jagger"),
  m("Keith", "Richards"), m("David", "Gilmour"), m("Roger", "Waters"), m("Eric", "Clapton"),
  m("Jeff", "Beck"), m("Jack", "Bruce"), m("Ginger", "Baker"), m("Kurt", "Cobain"),
  m("Dave", "Grohl"), m("Chris", "Cornell"), m("Layne", "Staley"), m("Jerry", "Cantrell"),
  m("Eddie", "Vedder"), m("Mark", "Lanegan"), m("Josh", "Homme"), m("Jack", "White"),
  m("Tom", "Morello"), m("Zack", "de la Rocha"), m("Maynard James", "Keenan"), m("Mike", "Patton"),
  m("Trent", "Reznor"), m("B.B.", "King"), m("Albert", "King"), m("Muddy", "Waters"),
  m("Howlin'", "Wolf"), m("Robert", "Johnson"), m("John Lee", "Hooker"), m("Buddy", "Guy"),
  m("Stevie Ray", "Vaughan"), m("Miles", "Davis"), m("John", "Coltrane"), m("Charlie", "Parker"),
  m("Thelonious", "Monk"), m("Charles", "Mingus"), m("Herbie", "Hancock"), m("Sun", "Ra"),
  m("Frank", "Zappa"), m("Tom", "Waits"), m("Nick", "Cave"), m("Iggy", "Pop"),
  m("David", "Bowie"), m("Lou", "Reed"), m("John", "Cale"), m("Brian", "Eno"),
  m("Patti", "Smith"), m("Joey", "Ramone"), m("Joe", "Strummer"), m("Sid", "Vicious"),
  m("Henry", "Rollins"), m("Ian", "MacKaye"), m("Jello", "Biafra"), m("Glenn", "Danzig"),
  m("Thurston", "Moore"), m("Kim", "Gordon"), m("Steve", "Albini"), m("Ian", "Curtis"),
  m("Peter", "Hook"), m("Bernard", "Sumner"), m("Robert", "Smith"), m("Siouxsie", "Sioux"),
  m("Peter", "Murphy"), m("Mark E.", "Smith"), m("Morrissey", null), m("Thom", "Yorke"),
  m("Karen", "O"), m("Kim", "Larsen"), m("King", "Diamond"), m("MØ", null),
  m("Michael", "Poulsen"), m("Wayne", "Kramer"), m("Lita", "Ford"), m("Joan", "Jett"),
  m("Dexter", "Gordon"), m("Prince", null),
];

/** Famous artists and bands by genre (Danish acts included). */
export const artistsByGenre: Record<ArtistGenre, string[]> = {
  rock: [
    "Led Zeppelin", "The Rolling Stones", "Pink Floyd", "Queen", "The Who", "Deep Purple", "AC/DC",
    "Guns N' Roses", "Nirvana", "Foo Fighters", "Pearl Jam", "Soundgarden", "The Doors", "Thin Lizzy",
    "Rage Against the Machine", "Queens of the Stone Age", "The White Stripes", "Gasolin'", "D-A-D",
  ],
  metal: [
    "Black Sabbath", "Metallica", "Iron Maiden", "Judas Priest", "Motörhead", "Slayer", "Megadeth",
    "Pantera", "Mercyful Fate", "Morbid Angel", "Mayhem", "Emperor", "Opeth", "Mastodon", "Sepultura",
    "Venom", "Candlemass", "Volbeat", "Amon Amarth", "Gojira",
  ],
  blues: [
    "Muddy Waters", "Howlin' Wolf", "B.B. King", "Robert Johnson", "John Lee Hooker", "Buddy Guy",
    "Stevie Ray Vaughan", "Albert King", "Freddie King", "Etta James", "Willie Dixon", "Bessie Smith",
    "Lead Belly", "T-Bone Walker", "R.L. Burnside", "Junior Kimbrough",
  ],
  jazz: [
    "Miles Davis", "John Coltrane", "Charles Mingus", "Thelonious Monk", "Duke Ellington", "Charlie Parker",
    "Dave Brubeck", "Herbie Hancock", "Weather Report", "Ornette Coleman", "Sun Ra", "Art Blakey",
    "Bill Evans", "Ella Fitzgerald", "Louis Armstrong", "Pharoah Sanders", "Dexter Gordon", "Ben Webster",
  ],
  electronic: [
    "Kraftwerk", "Aphex Twin", "Daft Punk", "Depeche Mode", "Brian Eno", "Orbital", "Underworld",
    "The Prodigy", "Boards of Canada", "Autechre", "Massive Attack", "Jean-Michel Jarre",
    "Giorgio Moroder", "Trentemøller", "Four Tet", "Burial", "Squarepusher",
  ],
  "post-punk": [
    "Joy Division", "The Cure", "Siouxsie and the Banshees", "Gang of Four", "Public Image Ltd", "Bauhaus",
    "The Fall", "Wire", "Magazine", "Echo & the Bunnymen", "Television", "Talking Heads", "Pere Ubu",
    "Swans", "The Birthday Party", "Savages", "Fontaines D.C.", "Idles",
  ],
};

export interface RecordLabel {
  name: string;
  /** What the label is best known for. */
  focus: string;
}

export const recordLabels: RecordLabel[] = [
  { name: "Sub Pop", focus: "Seattle grunge, from Nirvana's Bleach" },
  { name: "Epitaph Records", focus: "Punk rock, from Bad Religion and The Offspring" },
  { name: "Roadrunner Records", focus: "Heavy metal, from Type O Negative to Slipknot" },
  { name: "Nuclear Blast", focus: "Heavy metal from Germany" },
  { name: "Blue Note Records", focus: "Hard bop and modern jazz" },
  { name: "Impulse! Records", focus: "John Coltrane's label" },
  { name: "Prestige Records", focus: "Jazz, with Miles Davis and Sonny Rollins" },
  { name: "Chess Records", focus: "Chicago blues, Muddy Waters and Howlin' Wolf" },
  { name: "Sun Records", focus: "Rockabilly birthplace of Elvis Presley and Johnny Cash" },
  { name: "Stax Records", focus: "Memphis soul, Otis Redding" },
  { name: "Motown", focus: "Detroit soul and pop" },
  { name: "4AD", focus: "Dream pop and post-punk, Cocteau Twins and Pixies" },
  { name: "Rough Trade Records", focus: "British indie and post-punk" },
  { name: "Factory Records", focus: "Manchester's Joy Division and New Order" },
  { name: "Matador Records", focus: "American indie rock" },
  { name: "Touch and Go Records", focus: "Chicago noise and post-hardcore" },
  { name: "Dischord Records", focus: "Washington D.C. hardcore, Minor Threat and Fugazi" },
  { name: "SST Records", focus: "American hardcore, Black Flag and Hüsker Dü" },
  { name: "Mute Records", focus: "Synth pop, Depeche Mode and Nick Cave" },
  { name: "XL Recordings", focus: "Electronic and indie, from The Prodigy to Radiohead" },
  { name: "Relapse Records", focus: "Extreme metal and grindcore" },
  { name: "Season of Mist", focus: "Extreme metal from France" },
  { name: "Metal Blade Records", focus: "Thrash and heavy metal, Metallica's first appearance on Metal Massacre" },
  { name: "Century Media Records", focus: "Death and power metal" },
  { name: "Earache Records", focus: "Grindcore and death metal, Napalm Death" },
  { name: "Island Records", focus: "Rock and reggae, Bob Marley and U2" },
  { name: "Casablanca Records", focus: "Kiss and disco" },
  { name: "Fat Possum Records", focus: "Mississippi hill country blues" },
  { name: "Brainfeeder", focus: "Electronic and jazz-fusion beats" },
  { name: "Def Jam Recordings", focus: "Hip-hop, and Slayer's Reign in Blood" },
];

/** Studios that are not already in famousStudios (famous-places.ts). */
export interface StudioEntry {
  name: string;
  city: string;
  country: string;
  knownFor: string;
}

export const moreStudios: StudioEntry[] = [
  { name: "United Western Recorders", city: "Los Angeles", country: "United States", knownFor: "The Beach Boys' Pet Sounds sessions" },
  { name: "Royal Studios", city: "Memphis", country: "United States", knownFor: "Al Green's soul hits with Willie Mitchell" },
  { name: "The Hit Factory", city: "New York", country: "United States", knownFor: "Sessions with Bruce Springsteen, Madonna and Stevie Wonder" },
  { name: "Pachyderm Studio", city: "Cannon Falls", country: "United States", knownFor: "Nirvana's In Utero, recorded with Steve Albini" },
  { name: "London Bridge Studio", city: "Seattle", country: "United States", knownFor: "Pearl Jam's Ten and Temple of the Dog" },
  { name: "Rancho De La Luna", city: "Joshua Tree", country: "United States", knownFor: "Desert sessions of Queens of the Stone Age" },
];

export type FestivalKind = "festival" | "concert";

export interface FestivalEntry {
  name: string;
  city: string;
  country: string;
  genre: string;
  kind: FestivalKind;
  /** Year, for one-off events only. */
  year?: number;
  /** True when the event no longer takes place. */
  defunct?: boolean;
}

const f = (
  name: string, city: string, country: string, genre: string,
  extra: Partial<Pick<FestivalEntry, "kind" | "year" | "defunct">> = {},
): FestivalEntry => ({ name, city, country, genre, kind: "festival", ...extra });

export const festivals: FestivalEntry[] = [
  f("Woodstock", "Bethel", "United States", "rock", { year: 1969, defunct: true }),
  f("Monterey Pop Festival", "Monterey", "United States", "rock", { year: 1967, defunct: true }),
  f("Isle of Wight Festival", "Isle of Wight", "United Kingdom", "rock"),
  f("Glastonbury Festival", "Pilton", "United Kingdom", "rock"),
  f("Download Festival", "Donington Park", "United Kingdom", "metal"),
  f("Monsters of Rock", "Donington Park", "United Kingdom", "metal", { defunct: true }),
  f("Reading and Leeds Festivals", "Reading and Leeds", "United Kingdom", "rock"),
  f("Bloodstock Open Air", "Catton Park", "United Kingdom", "metal"),
  f("Damnation Festival", "Leeds", "United Kingdom", "metal"),
  f("ArcTanGent", "Bristol", "United Kingdom", "post-rock"),
  f("Supersonic Festival", "Birmingham", "United Kingdom", "experimental"),
  f("Wacken Open Air", "Wacken", "Germany", "metal"),
  f("Summer Breeze", "Dinkelsbühl", "Germany", "metal"),
  f("Rock am Ring", "Nürburgring", "Germany", "rock"),
  f("Rock im Park", "Nuremberg", "Germany", "rock"),
  f("Hellfest", "Clisson", "France", "metal"),
  f("Motocultor", "Saint-Nolff", "France", "metal"),
  f("Roskilde Festival", "Roskilde", "Denmark", "rock"),
  f("Copenhell", "Copenhagen", "Denmark", "metal"),
  f("Copenhagen Jazz Festival", "Copenhagen", "Denmark", "jazz"),
  f("Smukfest", "Skanderborg", "Denmark", "rock"),
  f("Sweden Rock Festival", "Norje", "Sweden", "rock"),
  f("Graspop Metal Meeting", "Dessel", "Belgium", "metal"),
  f("Rock Werchter", "Werchter", "Belgium", "rock"),
  f("Roadburn Festival", "Tilburg", "Netherlands", "doom"),
  f("Pinkpop", "Landgraaf", "Netherlands", "rock"),
  f("North Sea Jazz Festival", "Rotterdam", "Netherlands", "jazz"),
  f("Dynamo Open Air", "Eindhoven", "Netherlands", "metal", { defunct: true }),
  f("Brutal Assault", "Jaroměř", "Czech Republic", "metal"),
  f("Montreux Jazz Festival", "Montreux", "Switzerland", "jazz"),
  f("Primavera Sound", "Barcelona", "Spain", "indie"),
  f("Azkena Rock Festival", "Vitoria-Gasteiz", "Spain", "rock"),
  f("Newport Folk Festival", "Newport", "United States", "folk"),
  f("Newport Jazz Festival", "Newport", "United States", "jazz"),
  f("New Orleans Jazz & Heritage Festival", "New Orleans", "United States", "jazz"),
  f("Lollapalooza", "Chicago", "United States", "rock"),
  f("Ozzfest", "Various", "United States", "metal", { defunct: true }),
  f("Maryland Deathfest", "Baltimore", "United States", "metal"),
  f("US Festival", "San Bernardino", "United States", "rock", { year: 1982, defunct: true }),
  f("Live Aid", "London and Philadelphia", "United Kingdom", "rock", { year: 1985, defunct: true }),
  f("Live 8", "London", "United Kingdom", "rock", { year: 2005, defunct: true }),
  f("The Last Waltz", "San Francisco", "United States", "rock", { kind: "concert", year: 1976, defunct: true }),
  f("Desertfest", "London", "United Kingdom", "stoner rock"),
];

export type AddressKind = "club" | "hall" | "studio" | "landmark";

export interface MusicAddress {
  name: string;
  /** Street and number as used locally. */
  street: string;
  city: string;
  country: string;
  kind: AddressKind;
  knownFor: string;
  /** True for venues that have shut their doors; the address is kept for the legend. */
  closed?: boolean;
}

const a = (
  name: string, street: string, city: string, country: string, kind: AddressKind, knownFor: string, closed = false,
): MusicAddress => (closed ? { name, street, city, country, kind, knownFor, closed } : { name, street, city, country, kind, knownFor });

const US = "United States";
const UK = "United Kingdom";
const DK = "Denmark";

/** Verified street addresses of famous music places. */
export const musicAddresses: MusicAddress[] = [
  // London
  a("Abbey Road Studios", "3 Abbey Road", "London", UK, "studio", "The Beatles and Pink Floyd"),
  a("100 Club", "100 Oxford Street", "London", UK, "club", "Home of the first punk festival in 1976"),
  a("Ronnie Scott's", "47 Frith Street", "London", UK, "club", "Soho jazz club since 1959"),
  a("Roundhouse", "Chalk Farm Road", "London", UK, "hall", "Former engine shed turned Camden venue"),
  a("Electric Ballroom", "184 Camden High Street", "London", UK, "club", "Camden rock and punk venue"),
  // New York
  a("Electric Lady Studios", "52 West 8th Street", "New York", US, "studio", "Built by Jimi Hendrix"),
  a("Village Vanguard", "178 7th Avenue South", "New York", US, "club", "Jazz basement since 1935"),
  a("Blue Note Jazz Club", "131 West 3rd Street", "New York", US, "club", "Greenwich Village jazz club"),
  a("CBGB", "315 Bowery", "New York", US, "club", "Birthplace of American punk", true),
  a("Apollo Theater", "253 West 125th Street", "New York", US, "hall", "Harlem's amateur night legend"),
  a("Bowery Ballroom", "6 Delancey Street", "New York", US, "club", "Lower East Side indie rock room"),
  // Memphis
  a("Sun Studio", "706 Union Avenue", "Memphis", US, "studio", "Elvis, Johnny Cash and Jerry Lee Lewis"),
  a("Royal Studios", "1320 Willie Mitchell Boulevard", "Memphis", US, "studio", "Al Green's soul hits"),
  a("Stax Museum of American Soul Music", "926 East McLemore Avenue", "Memphis", US, "landmark", "Site of the Stax Records studio"),
  a("Graceland", "3764 Elvis Presley Boulevard", "Memphis", US, "landmark", "Elvis Presley's home"),
  // Los Angeles
  a("Whisky a Go Go", "8901 Sunset Boulevard", "West Hollywood", US, "club", "The Doors and Mötley Crüe on the Sunset Strip"),
  a("The Roxy Theatre", "9009 Sunset Boulevard", "West Hollywood", US, "club", "Sunset Strip rock club"),
  a("Troubadour", "9081 Santa Monica Boulevard", "West Hollywood", US, "club", "Folk and rock club since 1957"),
  a("Sunset Sound", "6650 Sunset Boulevard", "Los Angeles", US, "studio", "The Doors' first album and Prince's Purple Rain"),
  a("Capitol Records Building", "1750 Vine Street", "Los Angeles", US, "landmark", "Tower with the Capitol echo chambers"),
  // Chicago
  a("Chess Records", "2120 South Michigan Avenue", "Chicago", US, "studio", "Muddy Waters and Chuck Berry"),
  a("Electrical Audio", "2621 West Belmont Avenue", "Chicago", US, "studio", "Steve Albini's studio"),
  a("Metro", "3730 North Clark Street", "Chicago", US, "club", "Where the Smashing Pumpkins played their first gig"),
  a("Green Mill Cocktail Lounge", "4802 North Broadway", "Chicago", US, "club", "Jazz lounge since 1907"),
  // Detroit
  a("Hitsville U.S.A.", "2648 West Grand Boulevard", "Detroit", US, "studio", "Motown's Studio A"),
  // Austin
  a("The Continental Club", "1315 South Congress Avenue", "Austin", US, "club", "Austin blues and roots club"),
  a("Antone's", "305 East 5th Street", "Austin", US, "club", "Home of Austin blues, Stevie Ray Vaughan"),
  a("Stubb's", "801 Red River Street", "Austin", US, "club", "Barbecue joint and live music stage"),
  // Nashville
  a("Ryman Auditorium", "116 Rep. John Lewis Way North", "Nashville", US, "hall", "Mother Church of Country Music"),
  a("RCA Studio B", "1611 Roy Acuff Place", "Nashville", US, "studio", "Elvis Presley and Dolly Parton"),
  a("The Bluebird Cafe", "4104 Hillsboro Pike", "Nashville", US, "club", "Songwriters' room"),
  // Seattle
  a("The Crocodile", "2505 1st Avenue", "Seattle", US, "club", "Grunge-era Belltown club"),
  a("The Showbox", "1426 1st Avenue", "Seattle", US, "club", "Pike Place club since 1939, played by the Seattle grunge scene"),
  a("Neumos", "925 East Pike Street", "Seattle", US, "club", "Capitol Hill indie venue"),
  // San Francisco, Minneapolis
  a("The Fillmore", "1805 Geary Boulevard", "San Francisco", US, "hall", "Jefferson Airplane and the Grateful Dead"),
  a("First Avenue", "701 1st Avenue North", "Minneapolis", US, "club", "Prince's Purple Rain club"),
  a("Paisley Park", "7801 Audubon Road", "Chanhassen", US, "studio", "Prince's studio complex"),
  // Copenhagen
  a("VEGA", "Enghavevej 40", "Copenhagen", DK, "club", "Musikkens Hus in Vesterbro"),
  a("Pumpehuset", "Studiestræde 52", "Copenhagen", DK, "club", "Former pumping station turned concert hall"),
  a("Loppen", "Bådsmandsstræde 43", "Copenhagen", DK, "club", "Christiania's concert hall"),
  a("RUST", "Guldbergsgade 8", "Copenhagen", DK, "club", "Nørrebro live and club venue"),
  a("Jazzhus Montmartre", "Store Regnegade 19A", "Copenhagen", DK, "club", "Dexter Gordon and Ben Webster's Copenhagen stage"),
];
