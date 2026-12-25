/** Plausible active periods per genre, keyed by lower-case genre name. Locale independent. */
export const genreEras: Record<string, readonly [from: number, to: number]> = {
  "acid house": [1987, 1992],
  bebop: [1944, 1960],
  "blues rock": [1965, 1975],
  "classic rock": [1964, 1979],
  "doom metal": [1970, 1995],
  "garage rock": [1963, 1968],
  "glam rock": [1971, 1976],
  grunge: [1988, 1998],
  "hard rock": [1969, 1989],
  "progressive rock": [1969, 1977],
  "psychedelic rock": [1966, 1971],
  "punk rock": [1976, 1984],
  "stoner rock": [1991, 2002],
  "thrash metal": [1983, 1991],
  "copenhagen electronica": [1998, 2015],
  "dansk rock": [1970, 1995],
  "fjord folk": [1965, 1980],
  "hygge pop": [2010, 2025],
  "nordic noir wave": [2008, 2022],
  "rødgrød punk": [1978, 1985],
  "skandinavisk indie": [2003, 2018],
  "smørrebrød soul": [1980, 1995],
  "viking metal": [1988, 2010],
};

/**
 * Eras for the Swedish locale's genres. Kept apart so that `time.eraOf()` without a genre still
 * draws from the list above and seeded output does not move.
 */
export const swedishEras: Record<string, readonly [from: number, to: number]> = {
  "dansbandsrock": [1970, 2000],
  "malmö electronica": [1998, 2015],
  "melodisk death metal": [1993, 2010],
  "skandipop": [1995, 2015],
  "sleaze metal": [2004, 2016],
  "stockholm death metal": [1989, 1997],
  "svensk indie": [1995, 2012],
  "svensk progg": [1968, 1980],
  "trallpunk": [1990, 2005],
  "visrock": [1964, 1985],
};

/** Every known era, for looking a genre up by name. */
export const allEras = { ...genreEras, ...swedishEras };
