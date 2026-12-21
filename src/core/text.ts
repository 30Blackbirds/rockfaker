/** Lowercase ASCII slug; Danish letters are transliterated. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/æ/g, "ae")
    .replace(/ø/g, "oe")
    .replace(/å/g, "aa")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Returns `base`, or `base` + a number if it is already in `used`; records the result. */
export function uniqueIn(used: Set<string>, base: string, join = ""): string {
  let candidate = base;
  for (let n = 2; used.has(candidate); n++) candidate = `${base}${join}${n}`;
  used.add(candidate);
  return candidate;
}
