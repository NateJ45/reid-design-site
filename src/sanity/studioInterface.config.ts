// Safe to edit by hand
// =============================================================================
// The Studio's interface for Reid Design (starter PORTS.md card 241)
// =============================================================================
// This site's choices on top of the shared interface (src/sanity/interface/, PORTABLE, never
// edited here). Every key: docs/agent/studio-interface.md. Why it looks like this:
// docs/agent/studio-design.md ("the project board": her photos lead, the menu reads like the
// public phone menu's contents page). The parts config cannot say are in interface-reid/.
// =============================================================================
import { BarChartIcon } from '@sanity/icons/BarChart';
import { BookIcon } from '@sanity/icons/Book';
import { ColorWheelIcon } from '@sanity/icons/ColorWheel';
import { EarthGlobeIcon } from '@sanity/icons/EarthGlobe';
import { ImagesIcon } from '@sanity/icons/Images';
import { TagIcon } from '@sanity/icons/Tag';
import type { StudioInterfaceConfig } from '../lib/studio-interface';
import { largeArtFrom } from '../lib/studio-large-art';
import { site } from '../data/site';
import { ClientsSee, NoticesAhead, PhotoWall } from './interface-reid/HomeCards';
import { MenuBrand } from './interface-reid/MenuBrand';

/** A notice that is on the website right now. */
const SHOWING =
  'enabled != false && (!defined(showFrom) || showFrom <= now()) && (!defined(showUntil) || showUntil > now())';

export const studioInterfaceConfig: StudioInterfaceConfig = {
  timeZone: site.timeZone,

  // Large drawings (card 249): one object each for Home, an empty list, the first step and a
  // finished job. No `edit` drawing (the framed room): the portfolio is a photo gallery field on
  // the Portfolio page, not a list, and the Room story type is retired, so no empty list stands for it.
  largeArt: largeArtFrom('/studio-art/large'),

  // ---------------------------------------------------------------------------
  // The menu: a contents page. Words only while it is open, every list a row of its own.
  // ---------------------------------------------------------------------------
  menu: {
    treatment: 'dark',
    headings: 'plain',
    width: 272,
    showIcons: false,
    brand: MenuBrand,
    mark: '/studio-art/monogram-cream.png',
    markShape: 'plain',
    recent: 0, // Home has Recent edits; the menu stays a contents page.
    groups: [
      { title: '', tools: ['home', 'quick-update'] },
      {
        title: 'Your work',
        tools: [
          {
            title: 'Portfolio photos',
            to: { doc: 'portfolioPage' },
            icon: ImagesIcon,
            hint: 'The photos on your Portfolio page, in their order',
          },
          'media', // every uploaded photo; Staci sees it too (kit.config.ts staffTools)
        ],
      },
      {
        title: 'What clients see',
        tools: [
          { title: 'Services and prices', to: { pane: 'content;pricing;service' }, icon: TagIcon },
          { title: 'E-Design prices', to: { doc: 'eDesignPage' }, icon: ColorWheelIcon },
          { title: 'Reviews', to: { pane: 'content;testimonial' } },
          { title: 'Press', to: { pane: 'content;pressMention' } },
          { title: 'Questions and answers', to: { pane: 'content;faqItem' } },
          { title: 'Announcements', to: { pane: 'announcement' } },
        ],
      },
      {
        title: 'The website',
        tools: [
          { title: 'Pages', to: { pane: 'pages' }, hint: 'Pages you build, and the built-in ones' },
          'presentation',
          { title: 'Business info', to: { doc: 'businessInfo' } },
          { title: 'Site settings', to: { doc: 'siteSettings' } },
        ],
      },
      {
        title: 'Keep it running',
        tools: [
          'checkup',
          'report',
          'stats',
          {
            title: 'Your business',
            to: { pane: 'start-here;studioNotes' },
            icon: BookIcon,
            hint: 'Your business at a glance, the brand kit and ideas for growing',
          },
          { title: 'Trash', to: { pane: 'trash' }, hint: 'Bring back anything you moved here' },
        ],
      },
    ],
    foot: ['site-guide'],
    // Every list has a row above, so Content itself is only the way back from them.
    hidden: ['structure', 'schedules', 'releases'],
    icons: { stats: EarthGlobeIcon, report: BarChartIcon },
  },

  // ---------------------------------------------------------------------------
  // Color and type: the site's own tokens (DESIGN.md). Contrast figures: studio-design.md.
  // Warm Bronze is the focus ring only; it never carries small text.
  // ---------------------------------------------------------------------------
  colors: {
    light: {
      card: '#FFFDFA',
      ink: '#231E1B',
      muted: '#5A4E46',
      rule: '#E2D6C9',
      soft: '#F1E7DC',
      tint: '#F1E7DC',
      accent: '#5F4639',
      accentDark: '#4A362B',
      onAccent: '#F5EDE3',
      link: '#80604F',
      ring: '#9C7661',
      rail: '#5F4639',
      railInk: '#F5EDE3',
      railMark: '#E2CFBD',
      railEdge: '#5F4639',
    },
    dark: {
      card: '#2E2723',
      ink: '#F5EDE3',
      muted: '#CDB09A',
      rule: '#4A3F38',
      soft: '#3A312C',
      tint: '#3A312C',
      accent: '#E2CFBD',
      accentDark: '#F1E7DC',
      onAccent: '#231E1B',
      link: '#CDB09A',
      ring: '#CDB09A',
      rail: '#1A1613',
      railInk: '#F5EDE3',
      railMark: '#CDB09A',
      railEdge: '#3A312C',
    },
    // The concept room's sage, clay and lake.
    tones: {
      light: {
        ok: { fg: '#3F5140', bg: '#E6EBE2', bd: '#C3CEBD' },
        warn: { fg: '#6B4A16', bg: '#F4E6CB', bd: '#DFC796' },
        alert: { fg: '#9F2F1C', bg: '#F7E3DD', bd: '#E3B5A9' },
        info: { fg: '#33505A', bg: '#DFE8EA', bd: '#B7CACF' },
        quiet: { fg: '#5A4E46', bg: '#F1E7DC', bd: '#DCCDBD' },
        draft: { fg: '#5A4E46', bg: '#FFFDFA', bd: '#B39079' },
      },
      dark: {
        ok: { fg: '#C5D3BD', bg: '#2E3A2E', bd: '#4B5C4A' },
        warn: { fg: '#EBCB94', bg: '#43341D', bd: '#6B5430' },
        alert: { fg: '#F2B5A6', bg: '#4A2219', bd: '#7A3D30' },
        info: { fg: '#BBD2D9', bg: '#263A41', bd: '#41606A' },
        quiet: { fg: '#CDB09A', bg: '#3A312C', bd: '#544740' },
        draft: { fg: '#CDB09A', bg: '#2E2723', bd: '#80604F' },
      },
    },
  },
  type: { corners: 6, headingWeight: 400 },

  // ---------------------------------------------------------------------------
  // Home: her photos in the wide column, her jobs in the slim one.
  // ---------------------------------------------------------------------------
  home: {
    arrangement: 'split',
    greeting: 'plain',
    thumbnail: false, // the photo wall is this Home's picture
    cards: [
      [PhotoWall, ClientsSee, 'recent'],
      ['needs', 'week', 'website', NoticesAhead, 'visitors'],
    ],
    actions: [
      {
        title: 'Add portfolio photos',
        detail: 'Choose your photos, put them in order, press Publish.',
        target: { doc: 'portfolioPage', field: 'gallery' },
        icon: ImagesIcon,
        main: true,
      },
      {
        title: 'Add a review',
        detail: 'A client review from Google, a text or an email.',
        target: { create: 'testimonial', template: 'testimonial-google' },
      },
      {
        title: 'Change a price',
        detail: 'The prices on Services and the home page.',
        target: { pane: 'content;pricing;service' },
        icon: TagIcon,
      },
      {
        title: 'Update your Google rating',
        detail: 'The stars shown on Home, Services, About and Contact.',
        target: { doc: 'siteSettings', field: 'googleRating' },
      },
      { title: 'Quick update', target: { tool: 'quick-update' } },
    ],
  },

  // ---------------------------------------------------------------------------
  // Lists
  // ---------------------------------------------------------------------------
  content: {
    homes: { content: 'testimonial', pages: 'page' },
    // Room stories were retired 2026-11-04; the Site Guide replaced the old guide document.
    hiddenTypes: ['project', 'studioGuide'],
    newItems: [
      {
        title: 'Portfolio photos',
        to: { doc: 'portfolioPage', field: 'gallery' },
        icon: ImagesIcon,
      },
      { title: 'Review', to: { create: 'testimonial', template: 'testimonial-google' } },
      { type: 'announcement', title: 'Announcement' },
      { type: 'pressMention', title: 'Press mention' },
      { type: 'faqItem', title: 'Question' },
      { type: 'service', title: 'Service' },
      { title: 'Page, from a layout', to: { pane: 'pages;page-layouts' } },
    ],
    overview: [
      'testimonial',
      'pressMention',
      'faqItem',
      'announcement',
      'page',
      'sectionPreset',
      'redirect',
    ],
    collections: {
      testimonial: {
        title: 'Reviews',
        noun: 'reviews',
        one: 'review',
        newLabel: 'New review',
        explain: 'What clients say about working with you. Paste their words exactly.',
        emptyLead: 'Add one from Google, Houzz, a text or an email.',
        extraLabel: 'Where from',
        tabs: [
          'all',
          'live',
          'drafts',
          {
            key: 'google',
            label: 'Google',
            filter: 'source == "Google" || sourceType == "Google"',
          },
          { key: 'hidden', label: 'Hidden', filter: 'hideOnWebsite == true' },
        ],
        groq: {
          title: 'coalesce(attribution, "No name yet")',
          extra:
            'coalesce(source, sourceType, "Not said") + select(defined(rating) => ", " + string(rating) + " stars", "") + select(defined(location) => ", " + location, "")',
        },
      },
      pressMention: {
        title: 'Press',
        noun: 'press mentions',
        one: 'press mention',
        explain: 'Each time Reid Design is featured, newest first.',
        emptyLead: 'Featured in a magazine, a blog or a podcast? Add it here.',
        extraLabel: 'Headline',
        groq: { title: 'outlet', extra: 'title' },
      },
      faqItem: {
        title: 'Questions and answers',
        noun: 'questions',
        one: 'question',
        explain: 'The questions clients ask before booking, in their groups.',
        emptyLead: 'Asked the same thing twice? Answer it here once.',
        extraLabel: 'Group',
        defaultSort: { key: 'rank', dir: 'asc' },
        groq: {
          extra:
            'coalesce(category, "No group") + select(alsoShowOnProcessPage == true => ", also on Process", "")',
          rank: 'coalesce(category, "~") + " " + string(1000 + coalesce(displayOrder, 999))',
        },
      },
      announcement: {
        title: 'Announcements',
        noun: 'announcements',
        one: 'announcement',
        explain: 'A line across the top of the website, or a popup, for a few days or weeks.',
        emptyLead: 'Booking for spring, or closed for a week? Say so here.',
        dateLabel: 'Showing',
        extraLabel: 'As',
        dateIsRange: true,
        endsAtField: 'showUntil',
        defaultSort: { key: 'updated', dir: 'desc' },
        tabs: [
          'all',
          { key: 'showing', label: 'Showing now', filter: SHOWING },
          'drafts',
          { key: 'ended', label: 'Ended', filter: 'defined(showUntil) && showUntil <= now()' },
        ],
        groq: {
          title: 'internalTitle',
          date: 'showFrom',
          dateEnd: 'showUntil',
          extra:
            'select(format == "popup" => "Popup", "Bar") + select(enabled == false => ", turned off", "")',
        },
      },
      page: {
        title: 'Pages you build',
        noun: 'pages',
        one: 'page',
        // The stock "new page" is an empty one; the layouts are their own link over the table.
        newLabel: 'Blank page',
        explain: 'Pages of your own, beside the built-in ones.',
        emptyLead: 'Choose "Start a page from a layout" and change the words.',
        extraLabel: 'In the menu',
        defaultSort: { key: 'title', dir: 'asc' },
        groq: {
          extra:
            'select(addToMainNav == true && addToFooter == true => "Top menu and footer", addToMainNav == true => "Top menu", addToFooter == true => "Footer", "No")',
        },
      },
      sectionPreset: {
        title: 'Saved sections',
        noun: 'saved sections',
        one: 'saved section',
        explain: 'Sections you keep to use again on other pages.',
        emptyLead:
          'Use "Save a section as preset" behind the three dots at the bottom right on any page.',
      },
      redirect: {
        title: 'Redirects',
        noun: 'redirects',
        one: 'redirect',
        explain: 'Old addresses that send people to new ones. Most are made for you.',
        emptyLead: 'One appears by itself when a page gets a new web address.',
        extraLabel: 'Goes to',
        groq: {
          title: 'from',
          extra: 'coalesce(to, "Nowhere yet") + select(permanent == false => ", for now", "")',
        },
      },
    },
  },

  // ---------------------------------------------------------------------------
  // The editor: words on the left, settings on the right. A field in no card stays left.
  // ---------------------------------------------------------------------------
  editor: {
    layouts: {
      service: {
        cards: {
          status: ['showOnHomepage', 'badge', 'ctaLabel'],
          web: ['slug'],
          image: ['featuredImage'],
          organize: ['priceNumeric', 'displayOrder'],
        },
      },
      testimonial: {
        cards: {
          status: ['hideOnWebsite', 'featured'],
          image: ['photo'],
          organize: ['source', 'sourceType', 'rating', 'date', 'reviewUrl', 'googleReviewId'],
        },
      },
      pressMention: { cards: { image: ['logo'], organize: ['date', 'url'] } },
      faqItem: { cards: { organize: ['category', 'displayOrder', 'alsoShowOnProcessPage'] } },
      announcement: {
        cards: {
          status: ['enabled', 'showFrom', 'showUntil'],
          organize: ['format', 'tone', 'placement', 'pages', 'frequency'],
        },
        endsAtField: 'showUntil',
      },
    },
    // One column: photos are the whole page here, and settings have their own tabs.
    plain: ['portfolioPage', 'siteSettings', 'businessInfo', 'redirect'],
  },

  ready: {
    // The Portfolio's captions are optional, so nothing is asked for there.
    skip: ['portfolioPage', 'redirect', 'sectionPreset', 'processStep', 'philosophyPoint'],
    rules: {
      service: [
        { field: 'price', kind: 'filled', what: 'the price clients see' },
        { field: 'shortDescription', kind: 'filled', what: 'the short description' },
      ],
      testimonial: [
        { field: 'quote', kind: 'filled', what: 'their words' },
        { field: 'attribution', kind: 'filled', what: 'their name' },
        { field: 'date', kind: 'filled', what: 'the date' },
      ],
      announcement: [
        { field: 'message', kind: 'filled', what: 'the message' },
        {
          field: 'showUntil',
          kind: 'filled',
          what: 'the last day',
          detail: 'With a last day it takes itself down, so you never have to remember.',
        },
      ],
    },
    // The page layouts leave prompts in square brackets.
    placeholder: /\[[^\]]{3,}\]/,
  },

  // A built-in part of a page has no picture of its own, so its card shows its icon. Every other
  // kind has one (npm run thumbnails).
  sections: {
    picture: (type) =>
      type.endsWith('SectionMarker') ? undefined : `/section-thumbnails/${type}.jpg`,
  },

  // The Checkup already says when the rating or a notice is out of date, and these pages do
  // not go stale by age, so Needs you does not nag about them.
  stale: [],

  preview: {
    // A page Staci builds joins the top menu by its own switch (Header.astro reads
    // addToMainNav), so Live preview's page menu can turn it on and off (card 242).
    menu: 'switch',
    pages: [
      { type: 'homePage', label: 'Home' },
      { type: 'aboutPage', label: 'About' },
      { type: 'servicesPage', label: 'Services' },
      { type: 'eDesignPage', label: 'E-Design' },
      { type: 'processPage', label: 'Process' },
      { type: 'portfolioPage', label: 'Portfolio' },
      { type: 'faqPage', label: 'Questions' },
      { type: 'contactPage', label: 'Contact' },
      { type: 'privacyPage', label: 'Privacy policy' },
    ],
  },
};
