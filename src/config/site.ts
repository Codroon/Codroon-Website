/**
 * Site-wide config — canonical URL, identity, contact. Single source of
 * truth for SEO metadata, JSON-LD, the footer and the legal pages'
 * address blocks.
 */

/**
 * The US postal address (client, 2026-12-30). It is the address of
 * Crossloop LLC, the US partner entity, and it is in AUSTIN.
 *
 * The site positions Codroon as a Dallas studio (titles, /about), and
 * the address as first sent read "Austin, Tx, Dallas, Texas". A postal
 * address has one city and Balcones Drive is in Austin, so the client
 * chose to show the real address and leave the Dallas wording where it
 * is. Do not "reconcile" the two: no Dallas on this address, and not
 * this address on the Dallas card on /about.
 *
 * postalCode is null on the client's instruction ("skip the postal
 * code"; it was sent as 78731). Set it and it appears in the footer,
 * on both legal pages and in the schema with no other change.
 */
const US_ADDRESS = {
  street: "5900 Balcones Drive, Ste 100" as string | null,
  locality: "Austin",
  region: "TX" as string | null,
  postalCode: null as string | null,
  country: "US",
};

export const SITE = {
  name: "Codroon",
  /** Canonical origin — keep consistent (non-www) everywhere. */
  url: "https://codroon.com",
  title: "AI Agent Development & MVP Studio | Dallas, TX | Codroon",
  description:
    "Codroon is a Dallas, TX AI-native software studio building AI agents, MVPs and custom software for founders, shipped in weeks. Book a free discovery call.",
  email: "info@codroon.com",
  calendly: "https://calendly.com/codroon-info/30min",
  /**
   * The US number (client, 2026-12-30), in the form it is displayed.
   * Links and schema use phoneE164() so the two can never disagree.
   */
  phone: "+1 (682) 343-9878" as string | null,
  address: US_ADDRESS,
  /**
   * Every office, for the LocalBusiness schema. The first entry is the
   * head office and carries the same address as `address` above.
   *
   * The Islamabad street is still null rather than a plausible string:
   * a wrong NAP costs more in local ranking than a missing one.
   */
  offices: [
    { key: "usa", ...US_ADDRESS, headOffice: true },
    {
      key: "pakistan",
      street: null as string | null,
      locality: "Islamabad",
      region: null as string | null,
      postalCode: null as string | null,
      country: "PK",
      headOffice: false,
    },
  ],
} as const;

/** "+1 (682) 343-9878" becomes "+16823439878", for tel: links and schema. */
export const phoneE164 = (phone: string) => phone.replace(/[^\d+]/g, "");

/**
 * The US address the way it is displayed, one entry per line: the
 * street, then "City, ST" (plus the ZIP once one is set).
 */
export const US_ADDRESS_LINES: string[] = [
  US_ADDRESS.street,
  `${US_ADDRESS.locality}, ${[US_ADDRESS.region, US_ADDRESS.postalCode].filter(Boolean).join(" ")}`,
].filter((line): line is string => Boolean(line));
