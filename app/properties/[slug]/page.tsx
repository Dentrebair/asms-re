import { notFound } from "next/navigation";
import { HERO_IMAGE, allProperties, getProperty, isSample, priceLabel, pricePerSqFt, similarProperties, type PropertyRecord } from "@/lib/content";
import { categoryLabel, keySpecs, listingTag, shortDate } from "@/lib/property";
import { COMPANY } from "@/lib/company";
import { formatINR, monthlyEmi } from "@/lib/format";
import { amenityIcon } from "@/lib/presets";
import { Icon, type IconName } from "../../icons";
import { BRAND, Footer, Header, PropertyCard } from "../../site-components";
import EmiCalculator from "./emi-calculator";
import { PhotoStrip } from "./gallery";
import { ForestTheme } from "../../astryx/themes";
import { Badge } from "@astryxdesign/core/Badge";
import { Banner } from "@astryxdesign/core/Banner";
import { BreadcrumbItem, Breadcrumbs } from "@astryxdesign/core/Breadcrumbs";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Grid } from "@astryxdesign/core/Grid";
import { Divider } from "@astryxdesign/core/Divider";
import { Link } from "@astryxdesign/core/Link";
import { Heading, Text } from "@astryxdesign/core/Text";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { PropertyEnquiry, ShareButton, ViewTracker, WhatsAppButton } from "./property-actions";

export const dynamic = "force-static";
export const dynamicParams = false;

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return allProperties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const property = getProperty((await params).slug);
  if (!property) return {};
  const description = `${property.propertyType} in ${property.location}, ${priceLabel(property)}${property.stage === "sold" ? ", sold" : ""}.`;
  return {
    title: `${property.title} | ${BRAND}`,
    description,
    alternates: { canonical: `/properties/${property.slug}` },
    openGraph: {
      title: property.title,
      description,
      url: `/properties/${property.slug}`,
      // No photos yet: share with the site's main photo rather than no preview at all.
      images: [property.images[0] ? { url: property.images[0].src, alt: property.images[0].alt || property.title } : { url: HERO_IMAGE, alt: BRAND }],
    },
  };
}

const SPEC_ICONS: Record<string, IconName> = {
  "Plot area": "area", "Built-up area": "area", "Total area": "area", "Carpet area": "area", "Usable area": "area",
  Dimensions: "ruler", Frontage: "ruler", Facing: "compass", "Road width": "road", Access: "road",
  Bedrooms: "key", Bathrooms: "water", Parking: "roof", Possession: "key", Type: "layers", "Land use": "tree",
};

/** The first six type-specific facts, as the icon strip under the gallery. */
function highlights(p: PropertyRecord): { icon: IconName; label: string; value: string }[] {
  return keySpecs(p).slice(0, 6).map(([label, value]) => ({ icon: SPEC_ICONS[label] ?? "shield", label, value }));
}

/** Everything else a buyer checks: type-specific facts, then legal and listing facts. */
function overview(p: PropertyRecord): [string, string][] {
  const rows: [string, string | null][] = [
    ["Property type", p.propertyType],
    ...keySpecs(p),
    ["Transaction type", p.transactionType],
    ["Ownership", p.ownership],
    ["Approval authority", p.approval],
    ["RERA registration", p.rera],
    ["Availability", p.availability],
    ["Price negotiable", p.priceNegotiable === null ? null : p.priceNegotiable ? "Yes" : "No"],
    ["Details last confirmed", p.lastConfirmedOn ? shortDate(p.lastConfirmedOn) : null],
  ];
  return rows.filter((r): r is [string, string] => !!r[1]);
}

export default async function PropertyDetailPage({ params }: { params: Params }) {
  const p = getProperty((await params).slug);
  if (!p) notFound();

  const sold = p.stage === "sold";
  const listing = { reference: p.reference, title: p.title };
  const tag = listingTag(p);
  const keyFacts = highlights(p);
  const details = overview(p);
  const perSqFt = pricePerSqFt(p);
  const emiFrom = p.price && !sold ? monthlyEmi(p.price * 0.8, 8.5, 20) : null;
  const nearbyGroups = [...new Set(p.nearby.map((n) => n.group))].map((group) => ({ group, places: p.nearby.filter((n) => n.group === group) }));
  const similar = similarProperties(p.slug);

  const mapUrl = p.mapUrl?.startsWith("https://") ? p.mapUrl : null;
  const hero = p.images[0];
  const ledger: [string, string][] = [
    [sold ? "Status" : "Asking price", sold ? "Sold" : priceLabel(p)],
    ...keyFacts.slice(0, 3).map((f) => [f.label, f.value] as [string, string]),
    ["Reference", p.reference],
  ];

  // A chapter: a sticky side heading on the left, the content on the right.
  const chapter = (id: string, no: string, title: string, body: React.ReactNode) => (
    <section id={id} className="band band--tight" aria-labelledby={`${id}-title`}>
      <div className="page maison-two">
        <VStack gap={2}>
          <Text type="supporting" className="eyebrow">{no}</Text>
          <Heading level={2} type="display-2" id={`${id}-title`}>{title}</Heading>
        </VStack>
        <div>{body}</div>
      </div>
    </section>
  );
  let n = 0;
  const no = () => ["I", "II", "III", "IV", "V", "VI", "VII"][n++];

  return (
    <>
      <Header />
      <main id="main">
        {/* Opening: the property in full, with its name over the photograph. */}
        <ForestTheme>
          <section className={`maison-detail-hero${hero ? "" : " no-photo"}`} aria-labelledby="property-title">
            {hero && (
              <figure className="hero-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={hero.src} alt={hero.alt || p.title} fetchPriority="high" />
              </figure>
            )}
            <div className="page">
              <VStack gap={5}>
                <Breadcrumbs label="Breadcrumb">
                  <BreadcrumbItem href="/properties">The collection</BreadcrumbItem>
                  <BreadcrumbItem href={`/properties?type=${p.category}`}>{categoryLabel(p.category)}</BreadcrumbItem>
                  <BreadcrumbItem isCurrent>{p.reference}</BreadcrumbItem>
                </Breadcrumbs>
                <Text type="supporting" className="eyebrow">{[p.propertyType, tag, p.postedOn && `Listed ${shortDate(p.postedOn)}`].filter(Boolean).join(" · ")}</Text>
                <Heading level={1} type="display-1" id="property-title" textWrap="balance">{p.title}</Heading>
                <HStack gap={4} vAlign="center" wrap="wrap">
                  <Text type="large">{[p.location, p.locality].filter(Boolean).join(", ")}</Text>
                  {mapUrl && <Link href={mapUrl} target="_blank" rel="noopener noreferrer" isStandalone>Open in Google Maps →</Link>}
                </HStack>
                {!sold && <HStack gap={2}><ShareButton listing={listing} /></HStack>}
              </VStack>
            </div>
          </section>
        </ForestTheme>

        <section aria-label="Key figures">
          <div className="page">
            <dl className="maison-ledger">
              {ledger.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
            {p.price && !sold && (
              <Text type="supporting" as="p" style={{ paddingTop: "var(--spacing-3)" }}>
                {formatINR(p.price)}{perSqFt && ` · ${perSqFt} per sq ft`}{emiFrom && <> · <Link href="#emi">EMI from {formatINR(emiFrom)} a month</Link></>}{p.priceNegotiable ? " · Price negotiable" : ""}
              </Text>
            )}
          </div>
        </section>

        {isSample && <div className="page" style={{ paddingTop: "var(--spacing-6)" }}><Banner status="info" title="Design preview" description="Every figure, amenity, distance and photograph on this page is sample data until verified property information is supplied." /></div>}

        {chapter("overview", no(), "The property",
          p.description ? <div className="prose measure">{p.description.split(/\n{2,}/).map((para, i) => <Text key={i} type="large" weight="normal" as="p" display="block">{para}</Text>)}</div> : <Text color="secondary">Details on request.</Text>)}

        {p.images.length > 1 && (
          <section id="photos" className="band band--tight" aria-labelledby="photos-title" style={{ paddingTop: 0 }}>
            <div className="page">
              <VStack gap={5}>
                <div className="maison-section-head">
                  <Text type="supporting" className="eyebrow">{p.images.length} photographs</Text>
                  <Heading level={2} type="display-2" id="photos-title">In pictures</Heading>
                  <Text type="supporting">Scroll sideways · click to enlarge</Text>
                </div>
                <PhotoStrip photos={p.images} title={p.title} />
              </VStack>
            </div>
          </section>
        )}

        {details.length > 0 && chapter("particulars", no(), "Particulars",
          <dl className="detail-table">{details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>)}

        {p.amenities.length > 0 && chapter("amenities", no(), "Amenities & infrastructure",
          <ul className="amenity-list">{p.amenities.map((label) => <li key={label}><span className="icon-line"><Icon name={amenityIcon(label)} /></span>{label}</li>)}</ul>)}

        {(nearbyGroups.length > 0 || mapUrl) && chapter("nearby", no(), "Location",
          <VStack gap={6}>
            <HStack gap={4} vAlign="center" hAlign="between" wrap="wrap">
              <VStack gap={0}><Text type="large">{p.location}</Text>{p.locality && <Text color="secondary">{p.locality}</Text>}</VStack>
              {mapUrl && <Button href={mapUrl} target="_blank" rel="noopener noreferrer" label="Open in Google Maps" />}
            </HStack>
            {nearbyGroups.length > 0 && (
              <Grid columns={{ minWidth: 240, repeat: "fit" }} gap={6}>
                {nearbyGroups.map(({ group, places }) => (
                  <VStack key={group} gap={2}>
                    <Text type="supporting" className="eyebrow">{group}</Text>
                    <dl className="detail-table detail-table--one">{places.map((place) => <div key={place.name}><dt>{place.name}</dt><dd>{place.distance}</dd></div>)}</dl>
                  </VStack>
                ))}
              </Grid>
            )}
          </VStack>)}

        {p.documents.length > 0 && chapter("documents", no(), "Documents & approvals",
          <VStack gap={4}>
            <Text color="secondary" as="p" className="measure">Listed by type and verification status. We recommend an independent legal review before any purchase.</Text>
            <ul className="doc-list">
              {p.documents.map((d) => (
                <li key={d.label}><Text>{d.label}</Text><Badge label={d.status} variant={/verified|available|approved/i.test(d.status) && !/to be/i.test(d.status) ? "success" : "warning"} /></li>
              ))}
            </ul>
          </VStack>)}

        {p.price && !sold && chapter("emi", no(), "Estimate your EMI", <EmiCalculator price={p.price} />)}

        {/* Private viewing */}
        <ForestTheme>
          <section className="band" id="enquire" aria-labelledby="enquire-title">
            <div className="page maison-house-grid">
              {sold ? (
                <VStack gap={4}>
                  <Text type="supporting" className="eyebrow">Sold</Text>
                  <Heading level={2} type="display-2" id="enquire-title">This property has been sold</Heading>
                  <Text color="secondary" as="p">It is no longer available, so we are not taking enquiries for it. Similar properties are listed below.</Text>
                  <div><Button href="/properties" label="See available properties" variant="primary" /></div>
                </VStack>
              ) : (
                <>
                  <VStack gap={4}>
                    <Text type="supporting" className="eyebrow">Ref. {p.reference}</Text>
                    <Heading level={2} type="display-2" id="enquire-title" textWrap="balance">Arrange a private viewing.</Heading>
                    <Text color="secondary" as="p">Ask a question or request a visit. This is a request, not a booking: the team will call you to agree a time.</Text>
                    <Divider />
                    <Text type="supporting" className="eyebrow">Asking price</Text>
                    <Heading level={3} type="display-3">{priceLabel(p)}</Heading>
                    <HStack gap={3} vAlign="center" wrap="wrap">
                      <WhatsAppButton listing={listing} />
                      <Link href={COMPANY.phoneHref} isStandalone>{COMPANY.phone}</Link>
                    </HStack>
                  </VStack>
                  <Card padding={6}><PropertyEnquiry listing={listing} /></Card>
                </>
              )}
            </div>
          </section>
        </ForestTheme>

        {similar.length > 0 && (
          <section className="band band--tight" id="similar" aria-labelledby="similar-title">
            <div className="page">
              <VStack gap={8}>
                <div className="maison-section-head">
                  <Text type="supporting" className="eyebrow">The collection</Text>
                  <Heading level={2} type="display-2" id="similar-title">You may also consider</Heading>
                  <Link href="/properties" isStandalone>View all →</Link>
                </div>
                <ul className="card-grid" data-view={similar.length < 3 ? "list" : undefined}>{similar.map((property) => <li key={property.slug}><PropertyCard property={property} /></li>)}</ul>
              </VStack>
            </div>
          </section>
        )}

        {!sold && (
          <div className="maison-viewing-bar" role="region" aria-label="Quick actions">
            <div className="page">
              <span className="vb-meta"><Text type="supporting" className="eyebrow">{p.reference}</Text> <Text>{priceLabel(p)}</Text></span>
              <Button href="#enquire" label="Arrange a viewing" variant="primary" />
            </div>
          </div>
        )}
      </main>
      {!sold && <ViewTracker reference={p.reference} />}
      <Footer />
    </>
  );
}
