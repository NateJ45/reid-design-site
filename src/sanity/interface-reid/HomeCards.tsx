// Safe to edit by hand
// =============================================================================
// Reid Design's own cards on the Studio's Home
// =============================================================================
// The shared interface (src/sanity/interface/, PORTABLE) lays Home out; these three cards are
// this site's, named in studioInterface.config.ts `home.cards`:
//
//   PhotoWall    the Portfolio's photos in their order, the first one large. The reason this
//                Home looks like a designer's and not like an office's.
//   ClientsSee   one paint chip per service with its price, the Google rating, the availability
//                line: the facts a client checks before booking, each one click from its box.
//   NoticesAhead announcements about to go up or come down. Draws nothing without any.
//
// All three share one read (useBoard). What it asks and the rules: src/lib/reid-home.ts.
// Styles: interface-reid/reid.css, classes starting .rdh-.
// =============================================================================
import { useSyncExternalStore, type ReactNode } from 'react';
import type { SanityClient } from 'sanity';
import { AddIcon } from '@sanity/icons/Add';
import { useQueue, type QueueState } from '../interface/home/useQueue';
import { EmptyState, Skeleton } from '../interface/ui/EmptyState';
import { TonePill } from '../interface/ui/status';
import { useStudioLink } from '../kit/shared';
import type { StudioTarget } from '../../lib/studio-kit';
import { boardQuery, comingRows, wallSrc, wallTiles, type BoardData } from '../../lib/reid-home';
import { site } from '../../data/site';

const GALLERY: StudioTarget = { doc: 'portfolioPage', field: 'gallery' };

// The cards mount together and read the same thing, so calls within a second share one answer.
let last: { at: number; client: SanityClient; answer: Promise<BoardData> } | null = null;
const readBoard = (client: SanityClient): Promise<BoardData> => {
  if (!last || last.client !== client || Date.now() - last.at > 1000) {
    last = { at: Date.now(), client, answer: client.fetch<BoardData>(boardQuery) };
  }
  return last.answer;
};
const useBoard = (): QueueState<BoardData> => useQueue(readBoard);

function Go({
  to,
  className,
  label,
  children,
}: {
  to: StudioTarget;
  className?: string;
  label?: string;
  children: ReactNode;
}) {
  const link = useStudioLink()(to);
  return (
    <a
      href={link.href}
      onClick={link.onClick}
      className={className ?? 'ahm-link'}
      aria-label={label}
    >
      {children}
    </a>
  );
}

const day = (iso: string) =>
  new Date(/^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${iso}T12:00:00Z` : iso).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    timeZone: site.timeZone,
  });

/** Fewer photos on a phone, so the wall never pushes the rest of Home off the screen. */
const PHONE = '(max-width: 600px)';
const watchPhone = (tell: () => void) => {
  const m = window.matchMedia(PHONE);
  m.addEventListener('change', tell);
  return () => m.removeEventListener('change', tell);
};
const usePhone = () =>
  useSyncExternalStore(
    watchPhone,
    () => window.matchMedia(PHONE).matches,
    () => false,
  );

export function PhotoWall() {
  const board = useBoard();
  // The first photo takes four places: 12 tiles fill a 5-wide wall's 15, 6 fill a 3-wide one's 9.
  const most = usePhone() ? 6 : 12;
  const tiles = board.kind === 'ok' ? wallTiles(board.data.draftPhotos, board.data.livePhotos) : [];
  const waiting = tiles.filter((t) => !t.published).length;
  return (
    <section className="asu-card rdh-wall" aria-label="On your Portfolio">
      <header className="ahm-card__head">
        <h2 className="ahm-card__title">On your Portfolio</h2>
        {board.kind === 'ok' && board.data.hasDraft ? (
          <span className="ahm-card__note">
            <TonePill
              tone="warn"
              label={waiting ? `${waiting} not published` : 'Changes not published'}
              hint="Open the list and press Publish when you are ready"
            />
          </span>
        ) : null}
        {tiles.length ? (
          <span className="ahm-card__link">
            <Go to={GALLERY}>
              {tiles.length > most ? `See all ${tiles.length}` : 'Change the photos'}
            </Go>
          </span>
        ) : null}
      </header>
      {board.kind === 'loading' ? (
        <div className="rdh-photos" aria-label="Loading your photos" role="status">
          {Array.from({ length: most }, (_, i) => (
            <span key={i} className="rdh-photo rdh-photo--wait" />
          ))}
        </div>
      ) : board.kind === 'failed' ? (
        <p className="ahm-calm">Your photos could not load just now. They are safe.</p>
      ) : tiles.length === 0 ? (
        <EmptyState
          icon="image"
          title="Your finished rooms go here"
          action={
            <Go to={GALLERY} className="ahm-btn ahm-btn--small">
              <AddIcon aria-hidden />
              Add photos
            </Go>
          }
        >
          Choose photos from your phone or computer. There is nothing to write.
        </EmptyState>
      ) : (
        <ul className="rdh-photos" data-few={tiles.length < 6 ? '' : undefined}>
          {tiles.slice(0, most).map((t, i) => (
            <li key={t.key} className="rdh-photo">
              <Go
                to={GALLERY}
                className="rdh-photo__link"
                label={`Photo ${i + 1}${t.alt ? `, ${t.alt}` : ''}${t.published ? '' : ', not published'}. Open your photos`}
              >
                <img
                  src={wallSrc(t, i === 0 ? 640 : 320)}
                  alt=""
                  width={i === 0 ? 640 : 320}
                  height={i === 0 ? 800 : 400}
                  loading={i < 6 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                {t.published ? null : <span className="rdh-photo__flag">Not published</span>}
              </Go>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function ClientsSee() {
  const board = useBoard();
  if (board.kind === 'failed') return null;
  const d = board.kind === 'ok' ? board.data : null;
  return (
    <section className="asu-card rdh-clients" aria-label="What clients see">
      <header className="ahm-card__head">
        <h2 className="ahm-card__title">What clients see</h2>
        <span className="ahm-card__link">
          <Go to={{ pane: 'content;pricing;service' }}>Put services in order</Go>
        </span>
      </header>
      {!d ? (
        <Skeleton lines={4} label="Loading your prices" />
      ) : (
        <>
          {d.services.length ? (
            <ul className="rdh-chips">
              {d.services.map((s) => (
                <li key={s.id}>
                  <Go to={{ doc: s.id, type: 'service', field: 'price' }} className="rdh-chip">
                    <span className="rdh-chip__color">{s.price?.trim() || 'No price yet'}</span>
                    <span className="rdh-chip__name">{s.name?.trim() || 'Untitled service'}</span>
                  </Go>
                </li>
              ))}
            </ul>
          ) : (
            <p className="ahm-calm">
              No services on the website yet. <Go to={{ create: 'service' }}>Add the first one</Go>
            </p>
          )}
          <dl className="rdh-facts">
            <div>
              <dt>Google rating</dt>
              <dd>
                {d.rating ? (
                  <span className="rdh-facts__big asu-num">{d.rating.toFixed(1)}</span>
                ) : (
                  'Not set'
                )}
                <span className="rdh-facts__sub">
                  {d.rating && d.ratingChecked ? `Checked ${day(d.ratingChecked)}. ` : ''}
                  <Go to={{ doc: 'siteSettings', field: 'googleRating' }}>Update it</Go>
                </span>
              </dd>
            </div>
            <div>
              <dt>Reviews showing</dt>
              <dd>
                <span className="rdh-facts__big asu-num">{d.reviews}</span>
                <span className="rdh-facts__sub">
                  <Go to={{ pane: 'content;testimonial' }}>See them</Go>
                </span>
              </dd>
            </div>
            <div>
              <dt>Availability</dt>
              <dd>
                <span className="rdh-facts__line">{d.availability?.trim() || 'Nothing said'}</span>
                <span className="rdh-facts__sub">
                  <Go to={{ doc: 'businessInfo', field: 'availabilityStatus' }}>Change it</Go>
                </span>
              </dd>
            </div>
          </dl>
        </>
      )}
    </section>
  );
}

export function NoticesAhead() {
  const board = useBoard();
  const rows = board.kind === 'ok' ? comingRows(board.data.notices, Date.now()).slice(0, 4) : [];
  if (!rows.length) return null;
  return (
    <section className="asu-card ahm-coming" aria-label="Coming up" data-tour="home-coming-up">
      <header className="ahm-card__head">
        <h2 className="ahm-card__title">Coming up</h2>
      </header>
      <ul className="ahm-list">
        {rows.map((r) => (
          <li key={r.id} className="ahm-row">
            <span className="ahm-row__words">
              <Go to={{ doc: r.id, type: 'announcement' }} className="ahm-row__title ahm-row__hit">
                {r.name}
              </Go>
              <span className="ahm-row__meta">
                {r.what} {day(r.at)}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
