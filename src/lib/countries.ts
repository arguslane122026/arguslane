import { getCountries, getCountryCallingCode } from "libphonenumber-js";

export type CountryOption = { code: string; name: string; dial: string };

/** Flag emoji for a two-letter country code. Windows has no flag emoji, so it shows the letters instead. */
export function flagEmoji(code: string): string {
  return String.fromCodePoint(...[...code.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
}

/**
 * Every country with a calling code, by English name. Build this on the server and
 * pass it down: browsers name a few countries differently, which would break hydration.
 */
export function getCountryOptions(): CountryOption[] {
  const names = new Intl.DisplayNames(["en"], { type: "region" });
  return getCountries()
    .map((code) => ({ code, name: names.of(code) ?? code, dial: getCountryCallingCode(code) }))
    .sort((a, b) => a.name.localeCompare(b.name, "en"));
}
