import { Heading, Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { Banner } from "@astryxdesign/core/Banner";
import { Carousel } from "@astryxdesign/core/Carousel";
import { Link } from "@astryxdesign/core/Link";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { COMPANY } from "@/lib/company";
import { HERO_IMAGE, areaLabel, isSample, priceLabel, productCategories, properties } from "@/lib/content";
import { ForestTheme } from "./astryx/themes";
import { Footer, Header, PropertyCard, type Credit } from "./site-components";

const HERO_CREDIT: Credit = { label: "Apartments on OMR, Chennai", artist: "Joel Samuel Raj", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:An_apartment_in_OMR.jpg" };

const HOUSE = [
  { no: "I", title: "Real estate", text: "Land and buildings in and around Chennai, each reviewed before it is shown, with the documents stated plainly.", href: "/properties" },
  { no: "II", title: "Materials", text: "Steel, roofing and concrete, specified by grade and standard, quoted for your site.", href: "/products" },
  { no: "III", title: "Building", text: "Development, heritage and engineered construction, from a family that has built since 1885.", href: "/services" },
];

export const dynamic = "force-static";

export default function Home() {
  const [lead, ...rest] = [...properties].sort((a, b) => Number(!a.images.length) - Number(!b.images.length));
  const credits = [HERO_CREDIT, ...productCategories.flatMap((c) => c.products.slice(0, 1)).flatMap((p) => (p.image?.credit ? [{ label: p.name, ...p.image.credit }] : []))];

  return (
    <>
      <Header />
      <main id="main">
        <link rel="preload" as="image" href={HERO_IMAGE} type="image/webp" fetchPriority="high" />

        {/* I. Full-bleed opening */}
        <ForestTheme>
          <section className="maison-hero" aria-labelledby="hero-title">
            <figure className="hero-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={HERO_IMAGE} width={2000} height={1324} alt="Apartment towers along Chennai's OMR under a monsoon sky" fetchPriority="high" />
            </figure>
            <div className="page maison-hero-inner">
              <VStack gap={6}>
                <Text type="supporting" className="eyebrow">Chennai · Since {COMPANY.since}</Text>
                <Heading level={1} type="display-1" id="hero-title" textWrap="balance">Property chosen with a builder&rsquo;s eye.</Heading>
                <Text type="large" as="p" className="maison-hero-lead">Land, homes and buildings in and around Chennai, reviewed before they are shown and described without embellishment.</Text>
                <HStack gap={5} vAlign="center" wrap="wrap">
                  <Button href="/properties" label="Explore the collection" variant="primary" size="lg" />
                  <Link href="/contact" isStandalone>Arrange a private viewing →</Link>
                </HStack>
              </VStack>
            </div>
            <span className="maison-scroll" aria-hidden="true">Scroll</span>
          </section>
        </ForestTheme>

        {/* II. Statement */}
        <section className="band maison-statement" aria-label="About the house">
          <div className="page">
            <VStack gap={5} hAlign="center">
              <span className="maison-rule" aria-hidden="true" />
              <Text as="p" className="maison-quote">
                ASMS&#8209;ROUNAQH has built in Chennai for more than a century. Every property in the collection is reviewed before it is shown, and every figure is stated plainly: price, area, approvals and what is still to be verified.
              </Text>
              <Text type="supporting" className="eyebrow">ASMS&#8209;ROUNAQH · Chennai</Text>
            </VStack>
          </div>
        </section>

        {/* III. The featured property, as a spread */}
        {lead && (
          <section className="band band--tight" aria-labelledby="featured-title">
            <div className="page maison-spread">
              <a className="maison-spread-photo" href={`/properties/${lead.slug}`} aria-label={lead.title}>
                {lead.images[0]
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={lead.images[0].src} alt={lead.images[0].alt || lead.title} loading="eager" />
                  : <span className="photo-missing" aria-hidden="true" />}
              </a>
              <VStack gap={6}>
                <Text type="supporting" className="eyebrow">No. 01 · {lead.propertyType}</Text>
                <Heading level={2} type="display-1" id="featured-title" textWrap="balance">{lead.title}</Heading>
                <Text color="secondary" type="large" as="p">{[lead.location, lead.locality].filter(Boolean).join(", ")}</Text>
                <dl className="maison-figures">
                  <div><dt>Price</dt><dd>{priceLabel(lead)}</dd></div>
                  <div><dt>Area</dt><dd>{areaLabel(lead)}</dd></div>
                  <div><dt>Reference</dt><dd>{lead.reference}</dd></div>
                </dl>
                <HStack gap={5} vAlign="center" wrap="wrap">
                  <Button href={`/properties/${lead.slug}`} label="View the property" variant="primary" />
                  <Link href={`/contact?ref=${encodeURIComponent(lead.reference)}`} isStandalone>Request the details →</Link>
                </HStack>
              </VStack>
            </div>
          </section>
        )}

        {/* IV. The rest of the collection */}
        {rest.length > 0 && (
          <section className="band band--tight" aria-labelledby="collection-title">
            <div className="page">
              <VStack gap={8}>
                <div className="maison-section-head">
                  <Text type="supporting" className="eyebrow">The collection</Text>
                  <Heading level={2} type="display-2" id="collection-title">Also available</Heading>
                  <Link href="/properties" isStandalone>View all {properties.length} properties →</Link>
                </div>
                {isSample && <Banner status="info" title="Design preview" description="These listings are samples until verified inventory is added." />}
                <ul className="card-grid" data-view={rest.length < 3 ? "list" : undefined} aria-label="Properties for sale">
                  {rest.slice(0, 6).map((p) => <li key={p.slug}><PropertyCard property={p} /></li>)}
                </ul>
              </VStack>
            </div>
          </section>
        )}

        {/* V. The house */}
        <ForestTheme>
          <section className="band maison-house" aria-labelledby="house-title">
            <div className="page">
              <div className="maison-house-grid">
                <VStack gap={4}>
                  <Text type="supporting" className="eyebrow">The house</Text>
                  <span className="maison-numeral" aria-hidden="true">{COMPANY.since}</span>
                  <Heading level={2} type="display-2" id="house-title" textWrap="balance">Three disciplines, one family of builders.</Heading>
                  <Link href="/about" isStandalone>Our story →</Link>
                </VStack>
                <ol className="maison-pillars">
                  {HOUSE.map((h) => (
                    <li key={h.no}>
                      <a href={h.href}>
                        <span className="maison-menu-no">{h.no}</span>
                        <VStack gap={2}>
                          <Heading level={3} type="display-3">{h.title}</Heading>
                          <Text color="secondary" as="p">{h.text}</Text>
                        </VStack>
                        <span aria-hidden="true">→</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        </ForestTheme>

        {/* VI. Materials strip */}
        <section className="band band--tight" aria-labelledby="materials-title">
          <div className="page">
            <VStack gap={8}>
              <div className="maison-section-head">
                <Text type="supporting" className="eyebrow">Materials</Text>
                <Heading level={2} type="display-2" id="materials-title">Specified, not just supplied</Heading>
                <Link href="/products" isStandalone>The full catalogue →</Link>
              </div>
              <Carousel aria-label="Material categories" gap={4} hasSnap>
                {productCategories.flatMap((c) => c.products.filter((p) => p.image).slice(0, 2).map((p) => ({ c, p }))).map(({ c, p }) => (
                  <a key={p.slug} className="maison-strip-item" href={`/products/${p.slug}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image!.srcSmall} alt="" loading="lazy" decoding="async" />
                    <Text type="supporting" className="eyebrow">{c.name}</Text>
                    <Heading level={3} type="display-3">{p.name}</Heading>
                  </a>
                ))}
              </Carousel>
            </VStack>
          </div>
        </section>

        {/* VII. Concierge */}
        <section className="band maison-concierge" aria-labelledby="concierge-title">
          <div className="page">
            <VStack gap={6} hAlign="center">
              <Text type="supporting" className="eyebrow">Concierge</Text>
              <Heading level={2} type="display-1" id="concierge-title" justify="center" textWrap="balance">Arrange a private viewing.</Heading>
              <Text type="large" color="secondary" as="p" justify="center" className="measure">Share a reference or what you are looking for. The team responsible replies directly, and visits are by appointment.</Text>
              <HStack gap={5} vAlign="center" hAlign="center" wrap="wrap">
                <Button href="/contact" label="Contact the concierge" variant="primary" size="lg" />
                <Link href={COMPANY.phoneHref} isStandalone>{COMPANY.phone}</Link>
              </HStack>
            </VStack>
          </div>
        </section>
      </main>
      <Footer credits={credits} />
    </>
  );
}
