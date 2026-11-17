import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Heading, Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/Layout";

/**
 * The Maison card for properties and products: the photograph does the work. Below it, a
 * small reference line, the title in the display serif, the place, and the figures in
 * small capitals. No frame and no shadow; the image lifts slightly on hover. In the
 * Collection's editorial view the same card lays out as a wide row (see globals.css).
 */
export type ListingCardData = {
  href: string;
  title: string;
  image?: { src: string; alt?: string } | null;
  photoCount?: number;
  tag?: string | null;
  location?: string | null;
  summary?: string | null;
  facts: { label: string; value: string }[];
  value: string;
  meta?: string | null;
  ariaLabel?: string;
  /** Shown before the title, e.g. "No. 01" or a category. */
  kicker?: string | null;
};

export function ListingCard({ card, priority = false }: { card: ListingCardData; priority?: boolean }) {
  const { href, title, image, tag, location, summary, facts, value, meta, ariaLabel, kicker } = card;
  return (
    <ClickableCard href={href} label={ariaLabel ?? title} padding={0} variant="transparent" className="listing-card">
      <div className="lc">
        <div className="card-photo lc-photo">
          <AspectRatio ratio={4 / 5}>
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={image.src} alt={image.alt || title} width={800} height={1000} loading={priority ? "eager" : "lazy"} decoding="async" />
            ) : <span className="photo-missing" aria-hidden="true" />}
          </AspectRatio>
          {tag && <span className="lc-tag">{tag}</span>}
        </div>
        <div className="lc-body">
          <VStack gap={2}>
            <Text type="supporting" className="eyebrow">{[kicker, facts.find((f) => f.label === "Type")?.value].filter(Boolean).join(" · ") || meta}</Text>
            <Heading level={3} type="display-3" maxLines={2}>{title}</Heading>
            {location && <Text color="secondary" maxLines={1}>{location}</Text>}
            {summary && <Text color="secondary" maxLines={2} as="p">{summary}</Text>}
          </VStack>
          <dl className="lc-figures">
            <div><dt>{value.startsWith("Quote") ? "Pricing" : "Price"}</dt><dd>{value}</dd></div>
            {facts.filter((f) => f.label !== "Type").slice(0, 2).map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
          </dl>
          <span className="lc-cta" aria-hidden="true">View {value.startsWith("Quote") ? "material" : "property"} →</span>
        </div>
      </div>
    </ClickableCard>
  );
}
