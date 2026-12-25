/** Real venues. Capacities are rounded approximations for test data. */

export interface RealVenue {
  name: string;
  city: string;
  country: string;
  capacity: number;
}

export const realVenues: RealVenue[] = [
  { name: "Vega", city: "Copenhagen", country: "Denmark", capacity: 1500 },
  { name: "Pumpehuset", city: "Copenhagen", country: "Denmark", capacity: 600 },
  { name: "Loppen", city: "Copenhagen", country: "Denmark", capacity: 300 },
  { name: "Train", city: "Aarhus", country: "Denmark", capacity: 1000 },
  { name: "Posten", city: "Odense", country: "Denmark", capacity: 500 },
  { name: "Debaser", city: "Stockholm", country: "Sweden", capacity: 600 },
  { name: "Pustervik", city: "Göteborg", country: "Sweden", capacity: 800 },
  { name: "Große Freiheit 36", city: "Hamburg", country: "Germany", capacity: 1500 },
  { name: "Docks", city: "Hamburg", country: "Germany", capacity: 1500 },
  { name: "SO36", city: "Berlin", country: "Germany", capacity: 700 },
  { name: "Columbiahalle", city: "Berlin", country: "Germany", capacity: 3500 },
  { name: "Paradiso", city: "Amsterdam", country: "Netherlands", capacity: 1500 },
  { name: "Melkweg", city: "Amsterdam", country: "Netherlands", capacity: 1500 },
  { name: "Ancienne Belgique", city: "Brussels", country: "Belgium", capacity: 2000 },
  { name: "Botanique", city: "Brussels", country: "Belgium", capacity: 650 },
  { name: "L'Olympia", city: "Paris", country: "France", capacity: 2000 },
  { name: "Le Bataclan", city: "Paris", country: "France", capacity: 1500 },
  { name: "Le Transbordeur", city: "Lyon", country: "France", capacity: 1800 },
  { name: "Alcatraz", city: "Milan", country: "Italy", capacity: 3000 },
  { name: "Arena Wien", city: "Vienna", country: "Austria", capacity: 1000 },
  { name: "Lucerna Music Bar", city: "Prague", country: "Czech Republic", capacity: 800 },
  { name: "Concorde 2", city: "Brighton", country: "United Kingdom", capacity: 600 },
  { name: "The 100 Club", city: "London", country: "United Kingdom", capacity: 350 },
  { name: "Electric Ballroom", city: "London", country: "United Kingdom", capacity: 1500 },
  { name: "Brixton Academy", city: "London", country: "United Kingdom", capacity: 4900 },
  { name: "O2 Institute", city: "Birmingham", country: "United Kingdom", capacity: 1500 },
  { name: "Band on the Wall", city: "Manchester", country: "United Kingdom", capacity: 500 },
  { name: "Manchester Academy", city: "Manchester", country: "United Kingdom", capacity: 2600 },
  { name: "Brudenell Social Club", city: "Leeds", country: "United Kingdom", capacity: 400 },
  { name: "Newcastle City Hall", city: "Newcastle", country: "United Kingdom", capacity: 2100 },
  { name: "King Tut's Wah Wah Hut", city: "Glasgow", country: "United Kingdom", capacity: 300 },
  { name: "Barrowland Ballroom", city: "Glasgow", country: "United Kingdom", capacity: 1900 },
  { name: "Limelight", city: "Belfast", country: "United Kingdom", capacity: 500 },
  { name: "Whelan's", city: "Dublin", country: "Ireland", capacity: 400 },
  { name: "Vicar Street", city: "Dublin", country: "Ireland", capacity: 1000 },
  { name: "Paradise Rock Club", city: "Boston", country: "United States", capacity: 900 },
  { name: "Mercury Lounge", city: "New York", country: "United States", capacity: 250 },
  { name: "Bowery Ballroom", city: "New York", country: "United States", capacity: 550 },
  { name: "Union Transfer", city: "Philadelphia", country: "United States", capacity: 1200 },
  { name: "9:30 Club", city: "Washington", country: "United States", capacity: 1200 },
  { name: "Exit/In", city: "Nashville", country: "United States", capacity: 500 },
  { name: "Ryman Auditorium", city: "Nashville", country: "United States", capacity: 2300 },
  { name: "Continental Club", city: "Austin", country: "United States", capacity: 300 },
  { name: "Mohawk", city: "Austin", country: "United States", capacity: 900 },
  { name: "Crescent Ballroom", city: "Phoenix", country: "United States", capacity: 550 },
  { name: "The Troubadour", city: "Los Angeles", country: "United States", capacity: 500 },
  { name: "The Roxy", city: "Los Angeles", country: "United States", capacity: 500 },
  { name: "The Fillmore", city: "San Francisco", country: "United States", capacity: 1150 },
  { name: "Crystal Ballroom", city: "Portland", country: "United States", capacity: 1500 },
  { name: "The Crocodile", city: "Seattle", country: "United States", capacity: 750 },
  { name: "Neumos", city: "Seattle", country: "United States", capacity: 650 },
];

export const producers = [
  "Rick Rubin", "Butch Vig", "Steve Albini", "Flemming Rasmussen", "George Martin", "Brian Eno",
  "Sylvia Massy", "Max Norman", "Terry Date", "Michael Wagener", "Daniel Bergstrand",
];

export const masteringHouses = ["Abbey Road Studios", "Sterling Sound", "Metropolis Studios", "Masterdisk", "Cutting Room"];
