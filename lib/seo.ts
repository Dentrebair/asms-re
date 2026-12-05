// Search metadata and schema.org structured data (JSON-LD), built from the same
// content as the pages so the two never disagree.
import { COMPANY } from "./company";
import type { PropertyRecord } from "./content-types";
import { areaLabel, categoryLabel } from "./property";
import { formatINRShort } from "./format";
import { SITE_URL } from "./site";

const BRAND = "ASMS‑ROUNAQH";
const DESCRIPTION_MAX = 160;
const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

/** Cuts at a word boundary so the text fits, ending with a full stop or an ellipsis. */
function fit(text: string, max = DESCRIPTION_MAX) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[,;:–-]$/, "");
  return `${cut}…`;
}

/**
 * A property's meta description: what it is, how big, where, the price, then as much
 * of the listing's own opening sentence as fits in about 160 characters.
 */
export function propertyDescription(p: PropertyRecord) {
  const price = p.price ? `${formatINRShort(p.price)}${p.priceNegotiable ? ", negotiable" : ""}` : "price on request";
  const area = p.areaSqFt || p.dimensions ? `, ${areaLabel(p)}` : "";
  const facts = `${p.stage === "sold" ? "Sold: " : ""}${p.propertyType}${area} in ${p.location}, ${price}.`;
  // A sentence ends at . ! or ? followed by a capital letter, so "Plot Nos. 39" stays whole.
  const opening = (p.description ?? "").split(/(?<=[.!?])\s+(?=[A-Z])/)[0]?.trim();
  const room = DESCRIPTION_MAX - facts.length - 1;
  if (!opening || room < 40) return fit(facts);
  return `${facts} ${fit(opening, room)}`;
}

type Crumb = { name: string; path: string };

export const breadcrumbLd = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
});

/** The business, for the home page: name, contact details, address and area served. */
export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": `${SITE_URL}/#organization`,
  name: BRAND,
  url: `${SITE_URL}/`,
  logo: abs("/brand/logo-full-light.webp"),
  image: abs("/hero-chennai-omr.webp"),
  description: "Property, construction products and engineering services in South India, from a Chennai family business in construction since 1885.",
  telephone: COMPANY.phone,
  email: COMPANY.email,
  foundingDate: String(COMPANY.since),
  address: { "@type": "PostalAddress", streetAddress: COMPANY.address[0], addressLocality: "Chennai", postalCode: "600108", addressRegion: "Tamil Nadu", addressCountry: "IN" },
  areaServed: { "@type": "Place", name: "South India" },
});

/** A property listing, with its offer (price or on request) and location. */
export function propertyLd(p: PropertyRecord) {
  const url = abs(`/properties/${p.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    "@id": `${url}#listing`,
    url,
    name: p.title,
    description: propertyDescription(p),
    identifier: p.reference,
    ...(p.postedOn ? { datePosted: p.postedOn } : {}),
    ...(p.images.length ? { image: p.images.map((i) => abs(i.src)) } : {}),
    about: {
      "@type": "Place",
      name: p.title,
      address: { "@type": "PostalAddress", streetAddress: p.locality ?? undefined, addressLocality: p.location, addressCountry: "IN" },
      ...(p.mapUrl ? { hasMap: p.mapUrl } : {}),
    },
    offers: {
      "@type": "Offer",
      ...(p.price ? { price: p.price, priceCurrency: "INR" } : {}),
      availability: p.stage === "sold" ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
      seller: { "@id": `${SITE_URL}/#organization`, "@type": "RealEstateAgent", name: BRAND },
    },
    additionalProperty: [
      { "@type": "PropertyValue", name: "Property type", value: `${categoryLabel(p.category)}: ${p.propertyType}` },
      ...(p.areaSqFt ? [{ "@type": "PropertyValue", name: "Area", value: p.areaSqFt, unitText: "sq ft" }] : []),
    ],
  };
}
