import { Footer, Header, PageHead } from "../site-components";
import { ForestTheme } from "../astryx/themes";
import { Card } from "@astryxdesign/core/Card";
import { Link } from "@astryxdesign/core/Link";
import { Heading, Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/Layout";

import { COMPANY } from "@/lib/company";
import EnquiryForm from "./enquiry-form";

export const dynamic = "force-static";

export const metadata = {
  title: "Contact | ASMS‑ROUNAQH",
  description: "Contact ASMS‑ROUNAQH about property opportunities or construction products.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main">
        <PageHead crumb="Concierge" title="At your service, by appointment." lead="Tell us about a property, a site visit or the materials you need. The team responsible replies directly, usually within one working day." />

        <section className="band band--tight" aria-label="Enquiry" style={{ paddingTop: 0 }}>
          <div className="page split">
            <Card padding={8}><EnquiryForm /></Card>
            <VStack gap={6}>
              <Text type="supporting" className="eyebrow">Direct</Text>
              <dl className="maison-figures maison-contact">
                <div><dt>Telephone</dt><dd><Link href={COMPANY.phoneHref}>{COMPANY.phone}</Link></dd></div>
                <div><dt>WhatsApp</dt><dd><Link href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer">Message the team</Link></dd></div>
                <div><dt>Email</dt><dd><Link href={`mailto:${COMPANY.email}`}>{COMPANY.email}</Link></dd></div>
                <div><dt>Office</dt><dd><address>{COMPANY.address.map((l) => <span key={l}>{l}<br /></span>)}</address></dd></div>
              </dl>
              <Text color="secondary" as="p">Visits to the office and to every property are by prior appointment. <Link href={COMPANY.mapHref} target="_blank" rel="noopener noreferrer">Find us on the map →</Link></Text>
            </VStack>
          </div>
        </section>

        <ForestTheme>
          <section className="band" aria-labelledby="assure-title">
            <div className="page maison-house-grid">
              <VStack gap={4}>
                <Text type="supporting" className="eyebrow">Our undertaking</Text>
                <Heading level={2} type="display-2" id="assure-title" textWrap="balance">How we handle your enquiry.</Heading>
              </VStack>
              <ol className="maison-pillars">
                {ASSURANCES.map((x, i) => (
                  <li key={x.title}><div className="pillar"><span className="maison-menu-no">{["I", "II", "III"][i]}</span><VStack gap={2}><Heading level={3} type="display-3">{x.title}</Heading><Text color="secondary" as="p">{x.text}</Text></VStack><span /></div></li>
                ))}
              </ol>
            </div>
          </section>
        </ForestTheme>
      </main>
      <Footer />
    </>
  );
}

const ASSURANCES = [
  { title: "Reference-led conversations", text: "Include the property reference so details, documents and site visits stay specific." },
  { title: "Specification-led quotations", text: "Share product type, dimensions, quantity and delivery location for a useful response." },
  { title: "Purpose-limited contact", text: "Your information is used only to understand and respond to the enquiry you submit." },
];
