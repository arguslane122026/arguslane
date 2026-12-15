/* =====================================================================
   Contact form rules, shared by the form (instant feedback) and the API
   route (the check that counts). Keep both sides on these functions.
   ===================================================================== */
import { isSupportedCountry, parsePhoneNumberFromString } from "libphonenumber-js";

/** Gmail is accepted for now. Set to false to accept company addresses only. */
export const ALLOW_GMAIL = true;

/**
 * Work emails must end in .com for now. Set to null to accept any company
 * domain (.in, .co.in, .ai and so on); free and temporary providers stay blocked.
 */
export const REQUIRED_EMAIL_ENDING: string | null = ".com";

/* Matched on the first part of the domain, so every country version is caught
   (yahoo.co.in, hotmail.co.uk, yopmail.fr). Only names distinctive enough to
   never be a company's own domain belong here. */
const FREE_PROVIDER_NAMES = new Set([
  "gmail", "googlemail", "yahoo", "ymail", "rocketmail", "hotmail", "outlook", "live", "msn",
  "windowslive", "aol", "aim", "icloud", "yandex", "gmx", "protonmail", "tutanota", "tutamail",
  "zohomail", "rediffmail", "fastmail", "hushmail", "lycos", "mailfence", "posteo", "qq", "naver",
  "hanmail", "seznam", "libero", "btinternet", "sbcglobal", "bellsouth", "earthlink", "juno", "netzero",
]);

/* Free providers whose name is too common to match on its own: matched on the whole domain. */
const FREE_PROVIDER_DOMAINS = new Set([
  "me.com", "mac.com", "privaterelay.appleid.com", "mail.com", "email.com", "usa.com", "inbox.com",
  "proton.me", "pm.me", "tuta.io", "tuta.com", "zoho.com", "hey.com", "duck.com", "mail.ru", "bk.ru",
  "list.ru", "inbox.ru", "163.com", "126.com", "sina.com", "web.de", "t-online.de", "freenet.de",
  "comcast.net", "verizon.net", "att.net", "cox.net", "laposte.net", "orange.fr", "free.fr", "wanadoo.fr",
]);

/* Temporary (disposable) inbox services. Not exhaustive: new ones appear all the time. */
const DISPOSABLE_NAMES = new Set([
  "yopmail", "mailinator", "guerrillamail", "guerrillamailblock", "sharklasers", "10minutemail",
  "20minutemail", "temp-mail", "tempmail", "tempmailo", "tempmailaddress", "tempail", "tempinbox",
  "throwawaymail", "getnada", "dispostable", "maildrop", "trashmail", "fakeinbox", "fakemail",
  "mintemail", "mohmal", "emailondeck", "mailnesia", "mytemp", "moakt", "burnermail", "33mail",
  "spamgourmet", "mailcatch", "harakirimail", "jetable", "getairmail", "dropmail", "1secmail",
  "emltmp", "tmpmail", "minuteinbox", "inboxkitten", "emailfake", "crazymailing", "spambox", "spam4",
  "mailtemp",
]);
const DISPOSABLE_DOMAINS = new Set(["grr.la", "nada.email", "discard.email", "tempr.email"]);

const EMAIL_RE = /^[^\s@]+@((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63})$/i;
const PHONE_CHARS_RE = /^\+?[\d\s().-]+$/;
/* A domain with an optional scheme and path: company.com, https://www.company.co.in/about */
const WEBSITE_RE = /^(?:https?:\/\/)?(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}(?:[/?#]\S*)?$/i;

/** In the order they appear on the form, so the first error gets focus. */
export const contactFields = ["first_name", "last_name", "email", "website", "phone"] as const;
export type ContactField = (typeof contactFields)[number];
export type ContactInput = Record<ContactField | "phone_country", string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export function emailError(value: string): string | undefined {
  const email = value.trim();
  if (!email) return "Enter your work email.";
  const match = EMAIL_RE.exec(email);
  if (!match || email.length > 320) return "Enter a valid email address, like jane@company.com.";

  const domain = match[1].toLowerCase();
  if (ALLOW_GMAIL && domain === "gmail.com") return undefined;

  const name = domain.split(".")[0];
  if (DISPOSABLE_NAMES.has(name) || DISPOSABLE_DOMAINS.has(domain)) {
    return "Temporary email addresses can't be used. Please use your work email.";
  }
  if (FREE_PROVIDER_NAMES.has(name) || FREE_PROVIDER_DOMAINS.has(domain)) {
    return "Please use your work email, not a personal address.";
  }
  if (REQUIRED_EMAIL_ENDING && !domain.endsWith(REQUIRED_EMAIL_ENDING)) {
    return `Please use a work email ending in ${REQUIRED_EMAIL_ENDING}.`;
  }
  return undefined;
}

/** The number in international (E.164) form, such as +919876543210, or undefined if it isn't valid. */
export function normalizePhone(country: string, number: string) {
  const value = number.trim();
  if (!isSupportedCountry(country) || !PHONE_CHARS_RE.test(value)) return undefined;
  const parsed = parsePhoneNumberFromString(value, country);
  if (!parsed?.isValid()) return undefined;
  return { e164: parsed.number, country: parsed.country ?? country };
}

export function phoneError(country: string, number: string): string | undefined {
  if (!number.trim()) return "Enter your phone number.";
  if (!isSupportedCountry(country)) return "Choose your country code.";
  if (!normalizePhone(country, number)) return "Enter a valid phone number for the country code you chose.";
  return undefined;
}

/** The website is optional; when given it must look like a web address. */
export function websiteError(value: string): string | undefined {
  const site = value.trim();
  if (!site) return undefined;
  if (site.length > 200 || !WEBSITE_RE.test(site)) return "Enter a web address, like company.com.";
  return undefined;
}

/** Lower-cases the domain, which is case-insensitive, and keeps the rest as typed. */
export function normalizeEmail(value: string): string {
  const email = value.trim();
  const at = email.lastIndexOf("@");
  return at < 0 ? email : email.slice(0, at) + email.slice(at).toLowerCase();
}

/** Every problem with the form, keyed by field. An empty object means it can be sent. */
export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (!input.first_name.trim()) errors.first_name = "Enter your first name.";
  if (!input.last_name.trim()) errors.last_name = "Enter your last name.";
  const email = emailError(input.email);
  if (email) errors.email = email;
  const website = websiteError(input.website);
  if (website) errors.website = website;
  const phone = phoneError(input.phone_country, input.phone);
  if (phone) errors.phone = phone;
  return errors;
}
