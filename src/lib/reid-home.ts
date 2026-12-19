// Safe to edit by hand
// =============================================================================
// Reid Design's own Home cards in the Studio: the pure half
// =============================================================================
// What the photo wall, the "What clients see" card and "Coming up" read and how the answers
// become rows. No Sanity and no React, so vitest can run it (reid-home.test.ts). The cards
// are in src/sanity/interface-reid/HomeCards.tsx; the design is docs/agent/studio-design.md.
// =============================================================================

/** One photo of the Portfolio's `gallery`, as boardQuery returns it. */
export interface WallPhoto {
  key: string;
  url: string | null;
  alt?: string | null;
  /** Where the editor said the photo matters most, 0 to 1. */
  x?: number | null;
  y?: number | null;
}

export interface WallTile extends WallPhoto {
  url: string;
  /** False while the photo is only in the draft. */
  published: boolean;
}

/**
 * The wall: the draft's photos in the draft's order when there is a draft, otherwise the
 * published ones. A photo the live page does not have yet is marked.
 */
export function wallTiles(
  draft: WallPhoto[] | null | undefined,
  live: WallPhoto[] | null | undefined,
): WallTile[] {
  const onSite = new Set((live ?? []).map((p) => p.key));
  return (draft ?? live ?? [])
    .filter((p): p is WallPhoto & { url: string } => Boolean(p.url))
    .map((p) => ({ ...p, published: onSite.has(p.key) }));
}

/** A 4:5 crop from Sanity's image CDN, centered on the hotspot when there is one. */
export function wallSrc(photo: Pick<WallPhoto, 'url' | 'x' | 'y'>, width: number): string {
  const height = Math.round(width * 1.25);
  const focus =
    typeof photo.x === 'number' && typeof photo.y === 'number'
      ? `&crop=focalpoint&fp-x=${photo.x.toFixed(3)}&fp-y=${photo.y.toFixed(3)}`
      : '';
  return `${photo.url}?w=${width}&h=${height}&fit=crop${focus}&auto=format&q=70`;
}

export interface BoardService {
  id: string;
  name: string | null;
  price: string | null;
}

export interface BoardNotice {
  id: string;
  name: string | null;
  from: string | null;
  until: string | null;
}

export interface BoardData {
  draftPhotos: WallPhoto[] | null;
  livePhotos: WallPhoto[] | null;
  hasDraft: boolean;
  services: BoardService[];
  rating: number | null;
  ratingCount: number | null;
  ratingChecked: string | null;
  reviews: number;
  availability: string | null;
  notices: BoardNotice[];
}

const PHOTOS = `gallery[]{"key": _key, "url": asset->url, alt, "x": hotspot.x, "y": hotspot.y}`;
const LIVE = `!(_id in path("drafts.**")) && !(_id in path("versions.**"))`;

/** One read for all three cards. Everything but the photos is the published copy: what clients see. */
export const boardQuery = `{
  "draftPhotos": *[_id == "drafts.portfolioPage"][0].${PHOTOS},
  "livePhotos": *[_id == "portfolioPage"][0].${PHOTOS},
  "hasDraft": count(*[_id == "drafts.portfolioPage"]) > 0,
  "services": *[_type == "service" && ${LIVE}] | order(orderRank asc, displayOrder asc){"id": _id, name, price},
  "rating": *[_id == "siteSettings"][0].googleRating,
  "ratingCount": *[_id == "siteSettings"][0].googleReviewCount,
  "ratingChecked": *[_id == "siteSettings"][0].googleReviewsUpdatedAt,
  "reviews": count(*[_type == "testimonial" && ${LIVE} && hideOnWebsite != true]),
  "availability": *[_id == "businessInfo"][0].availabilityStatus,
  "notices": *[_type == "announcement" && ${LIVE} && enabled != false && (showFrom > now() || showUntil > now())]{"id": _id, "name": internalTitle, "from": showFrom, "until": showUntil}
}`;

export interface ComingRow {
  id: string;
  name: string;
  at: string;
  /** "Starts" or "Comes down". */
  what: string;
}

/** The next thing each notice does by itself, soonest first. */
export function comingRows(notices: BoardNotice[], now: number): ComingRow[] {
  return notices
    .flatMap((n): ComingRow[] => {
      const name = n.name?.trim() || 'Announcement';
      if (n.from && Date.parse(n.from) > now)
        return [{ id: n.id, name, at: n.from, what: 'Goes up' }];
      if (n.until && Date.parse(n.until) > now)
        return [{ id: n.id, name, at: n.until, what: 'Comes down' }];
      return [];
    })
    .sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
}

export type MarkerOption = string | { title?: string; value?: unknown };

/** The label of a built-in section, from the list its `section` field offers. */
export function markerName(section: unknown, list: MarkerOption[] | undefined): string | undefined {
  if (typeof section !== 'string' || !section) return undefined;
  for (const o of list ?? []) {
    if (typeof o !== 'string' && o.value === section) return o.title;
  }
  return undefined;
}
