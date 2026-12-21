/**
 * Real, famous music places. Shared by all locales: names do not translate, and
 * `knownFor` is a short English note. Some places have closed; they are kept for the legend.
 */
export interface FamousPlace {
  name: string;
  city: string;
  country: string;
  knownFor: string;
}

export const famousStudios: FamousPlace[] = [
  { name: "Abbey Road Studios", city: "London", country: "United Kingdom", knownFor: "The Beatles and Pink Floyd's The Dark Side of the Moon" },
  { name: "Sun Studio", city: "Memphis", country: "United States", knownFor: "Elvis Presley, Johnny Cash and Jerry Lee Lewis" },
  { name: "Electric Lady Studios", city: "New York", country: "United States", knownFor: "Built by Jimi Hendrix" },
  { name: "Hansa Studios", city: "Berlin", country: "Germany", knownFor: "David Bowie's \"Heroes\" and U2's Achtung Baby" },
  { name: "Sound City Studios", city: "Los Angeles", country: "United States", knownFor: "Nirvana's Nevermind" },
  { name: "Muscle Shoals Sound Studio", city: "Sheffield, Alabama", country: "United States", knownFor: "The Rolling Stones' Brown Sugar" },
  { name: "FAME Studios", city: "Muscle Shoals", country: "United States", knownFor: "Aretha Franklin and Wilson Pickett" },
  { name: "Capitol Studios", city: "Los Angeles", country: "United States", knownFor: "Frank Sinatra and the echo chambers under the Capitol Tower" },
  { name: "Sunset Sound", city: "Los Angeles", country: "United States", knownFor: "The Doors' first album and Prince's Purple Rain" },
  { name: "Olympic Studios", city: "London", country: "United Kingdom", knownFor: "The Rolling Stones and Led Zeppelin" },
  { name: "AIR Montserrat", city: "Plymouth", country: "Montserrat", knownFor: "The Police's Synchronicity and Dire Straits' Brothers in Arms" },
  { name: "Rockfield Studios", city: "Monmouth", country: "United Kingdom", knownFor: "Queen's Bohemian Rhapsody" },
  { name: "Criteria Studios", city: "Miami", country: "United States", knownFor: "Derek and the Dominos' Layla" },
  { name: "Record Plant", city: "New York", country: "United States", knownFor: "Jimi Hendrix's Electric Ladyland and John Lennon" },
  { name: "Power Station", city: "New York", country: "United States", knownFor: "Bruce Springsteen's The River" },
  { name: "Trident Studios", city: "London", country: "United Kingdom", knownFor: "David Bowie's Ziggy Stardust" },
  { name: "Real World Studios", city: "Box", country: "United Kingdom", knownFor: "Built by Peter Gabriel" },
  { name: "Hitsville U.S.A.", city: "Detroit", country: "United States", knownFor: "Motown's Studio A" },
  { name: "Stax Studio", city: "Memphis", country: "United States", knownFor: "Otis Redding and Booker T. & the M.G.'s" },
  { name: "Chess Studios", city: "Chicago", country: "United States", knownFor: "Chuck Berry and Muddy Waters" },
  { name: "Gold Star Studios", city: "Los Angeles", country: "United States", knownFor: "Phil Spector's Wall of Sound" },
  { name: "Electrical Audio", city: "Chicago", country: "United States", knownFor: "Steve Albini's studio" },
  { name: "Compass Point Studios", city: "Nassau", country: "Bahamas", knownFor: "AC/DC's Back in Black" },
  { name: "Polar Studios", city: "Stockholm", country: "Sweden", knownFor: "ABBA's own studio" },
  { name: "Sweet Silence Studios", city: "Copenhagen", country: "Denmark", knownFor: "Metallica's Ride the Lightning and Master of Puppets" },
  { name: "PUK Recording Studios", city: "Gjerlev", country: "Denmark", knownFor: "Danish residential studio used by international stars" },
];

export const famousRehearsalRooms: FamousPlace[] = [
  { name: "Big Pink", city: "West Saugerties", country: "United States", knownFor: "The Band and Bob Dylan's Basement Tapes" },
  { name: "Headley Grange", city: "East Hampshire", country: "United Kingdom", knownFor: "Led Zeppelin rehearsed and recorded Led Zeppelin IV" },
  { name: "SIR Studios", city: "Los Angeles", country: "United States", knownFor: "Rehearsal stages for touring acts" },
  { name: "Centerstaging", city: "Los Angeles", country: "United States", knownFor: "Rehearsal stages for tour production" },
  { name: "Music Bank", city: "London", country: "United Kingdom", knownFor: "Rehearsal rooms in Bermondsey" },
  { name: "John Henry's", city: "London", country: "United Kingdom", knownFor: "Rehearsal rooms and backline hire in King's Cross" },
  { name: "Pirate Studios", city: "London", country: "United Kingdom", knownFor: "Self-service rehearsal rooms open around the clock" },
  { name: "Rytmeposten", city: "Odense", country: "Denmark", knownFor: "Music house with rehearsal rooms for local bands" },
  { name: "Promus", city: "Aarhus", country: "Denmark", knownFor: "Production centre for rhythmic music with rehearsal rooms" },
  { name: "Huset-KBH", city: "Copenhagen", country: "Denmark", knownFor: "Culture house in Magstræde with stages and rehearsal rooms" },
];

export const famousAssociations: FamousPlace[] = [
  { name: "ROSA – Dansk Rock Samråd", city: "Copenhagen", country: "Denmark", knownFor: "Danish council for rock and rhythmic music" },
  { name: "Dansk Musiker Forbund", city: "Copenhagen", country: "Denmark", knownFor: "Danish musicians' union" },
  { name: "Danske Populærautorer", city: "Copenhagen", country: "Denmark", knownFor: "Danish songwriters and composers of popular music" },
  { name: "Koda", city: "Copenhagen", country: "Denmark", knownFor: "Danish collecting society for songwriters" },
  { name: "Gramex", city: "Copenhagen", country: "Denmark", knownFor: "Danish rights for performers and record producers" },
  { name: "Dansk Live", city: "Copenhagen", country: "Denmark", knownFor: "Danish association of venues and festivals" },
  { name: "JazzDanmark", city: "Copenhagen", country: "Denmark", knownFor: "Danish organisation for jazz" },
  { name: "Musicians' Union", city: "London", country: "United Kingdom", knownFor: "UK trade union for musicians" },
  { name: "Music Venue Trust", city: "London", country: "United Kingdom", knownFor: "Charity for grassroots music venues" },
  { name: "Featured Artists Coalition", city: "London", country: "United Kingdom", knownFor: "UK association of artists" },
  { name: "American Federation of Musicians", city: "New York", country: "United States", knownFor: "Union for musicians in the US and Canada" },
  { name: "Recording Academy", city: "Los Angeles", country: "United States", knownFor: "Music association behind the Grammy Awards" },
];
