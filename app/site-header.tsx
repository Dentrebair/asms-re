"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@astryxdesign/core/Button";
import { Drawer } from "@astryxdesign/core/Drawer";
import { Divider } from "@astryxdesign/core/Divider";
import { Link } from "@astryxdesign/core/Link";
import { Heading, Text } from "@astryxdesign/core/Text";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { Phone } from "lucide-react";
import { COMPANY } from "@/lib/company";
import { ForestTheme } from "./astryx/themes";

// PRD section 4: Discover properties, Construction products, Services, About, Sell a property.
export const NAV_LINKS = [
  { href: "/properties", label: "The Collection", note: "Property for sale" },
  { href: "/products", label: "Materials", note: "Construction products" },
  { href: "/services", label: "Services", note: "Development & engineering" },
  { href: "/about", label: "The House", note: "Since 1885" },
  { href: "/sell", label: "Sell with us", note: "List a property" },
  { href: "/contact", label: "Concierge", note: "Enquiries & visits" },
];

/** Pages that open on a full-bleed photograph: the header floats over them. */
const isHeroPage = (path: string) => path === "/" || /^\/properties\/[^/]+$/.test(path);

function MenuGlyph() {
  return (
    <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth={1.2} aria-hidden="true">
      <path d="M0 1h22M0 6h22M0 11h14" />
    </svg>
  );
}

/**
 * Maison header: Menu on the left, the monogram centred, a private-enquiry link on the
 * right. Over hero photography it is transparent and turns noir once the page scrolls;
 * elsewhere it is ivory with a hairline. The menu is a full-height noir panel.
 */
export default function SiteHeader({ brand }: { brand: string }) {
  const path = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const hero = isHeroPage(path);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const bar = (
    <header className="maison-header" data-hero={hero ? "" : undefined} data-scrolled={scrolled ? "" : undefined}>
      <div className="maison-header-inner">
        <button type="button" className="maison-menu-btn" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open}>
          <MenuGlyph /><span>Menu</span>
        </button>
        <a className="maison-logo" href="/" aria-label={`${brand} home`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimiser */}
          <img src={hero ? "/brand/logo-full-light.webp" : "/brand/logo-script.webp"} alt="" width={hero ? 487 : 260} height={hero ? 320 : 160} data-variant={hero ? "light" : "dark"} />
        </a>
        <HStack gap={4} vAlign="center" hAlign="end">
          <span className="only-wide">
            <a className="maison-quiet-link" href={COMPANY.phoneHref}><Phone size={14} aria-hidden="true" /> {COMPANY.phone}</a>
          </span>
          <Button href="/contact" label="Private enquiry" variant={hero ? "secondary" : "primary"} size="sm" />
        </HStack>
      </div>
    </header>
  );

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      {hero ? <ForestTheme>{bar}</ForestTheme> : bar}
      <ForestTheme>
        <Drawer isOpen={open} onOpenChange={setOpen} label="Menu" side="start" width="min(620px, 100%)">
          <div className="maison-menu">
            <VStack gap={8}>
              <Text type="supporting" className="eyebrow">{brand}</Text>
              <nav aria-label="Primary">
                <ol className="maison-menu-list">
                  {NAV_LINKS.map((l, i) => (
                    <li key={l.href} aria-current={path === l.href || path.startsWith(`${l.href}/`) ? "page" : undefined}>
                      <a href={l.href}>
                        <span className="maison-menu-no">{String(i + 1).padStart(2, "0")}</span>
                        <Heading level={2} type="display-2">{l.label}</Heading>
                        <Text type="supporting">{l.note}</Text>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <Divider />
              <VStack gap={2}>
                <Text type="supporting" className="eyebrow">By appointment</Text>
                <Link href={COMPANY.phoneHref} isStandalone>{COMPANY.phone}</Link>
                <Link href={`mailto:${COMPANY.email}`} isStandalone>{COMPANY.email}</Link>
                <Text type="supporting">{COMPANY.address.join(", ")}</Text>
              </VStack>
            </VStack>
          </div>
        </Drawer>
      </ForestTheme>
    </>
  );
}
