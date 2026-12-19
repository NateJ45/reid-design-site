// Case studies. Launch with 1–2; grows over time.
// Project-story narrative, not room-type categorization.

import { defineType, defineField, defineArrayMember } from 'sanity';
import { slugRule } from './_slugRule';
import { orderRankField } from '@sanity/orderable-document-list';
import { publishAtField } from './_publishAt';

// A "+ New room story" starts with [bracketed] writing prompts (src/sanity/
// templates.ts). These checks stop a project publishing while one is still in
// a field, so template text can never reach the live portfolio by accident.
const BRACKET_MESSAGE = 'Replace the [bracketed] prompt with your own words before publishing.';
const noBracketPrompt = (value: unknown) =>
  typeof value === 'string' && /^\s*\[/.test(value) ? BRACKET_MESSAGE : true;
const noBracketStory = (blocks: unknown) => {
  if (!Array.isArray(blocks)) return true;
  const open = blocks.some((b) => {
    if (!b || b._type !== 'block' || !Array.isArray(b.children)) return false;
    const text = b.children.map((c: { text?: string }) => c?.text ?? '').join('');
    return /^\s*\[/.test(text);
  });
  return open ? BRACKET_MESSAGE : true;
};

export const project = defineType({
  name: 'project',
  // 'Room story' (2026-10-18): the name the desk, Home and the Site Guide use.
  title: 'Room story',
  type: 'document',
  // The two dates sit together at the foot of the form. Scheduling a story
  // (publishAt, PORTS.md cards 111 and 114) is the free-plan way to time one:
  // releases are off on this Studio, so there is no Schedule action.
  fieldsets: [
    {
      name: 'publishing',
      title: 'Publishing',
      options: { collapsible: true, collapsed: false },
    },
  ],
  // Studio search weights (PORTS.md card 34): what Staci types into the search
  // box is the words she sees on the page, so those fields rank first.
  __experimental_search: [
    { path: 'title', weight: 5 },
    { path: 'location', weight: 3 },
    { path: 'briefSummary', weight: 2 },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Project title',
      type: 'string',
      description: 'Example: "Fishers ranch refresh".',
      options: {
        canvasApp: {
          purpose:
            'Case study title. Place-named, NOT client-named. Examples: "The Plainfield Bungalow", "Cedar Lane Living Room", "Fishers Ranch Refresh". Voice: warm, specific. The place gives the project identity without naming the homeowner.',
        },
      },
      validation: (Rule) => Rule.required().custom(noBracketPrompt),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'URL-friendly version (auto-generated).',
      options: { source: 'title', maxLength: 96 },
      validation: slugRule,
    }),
    defineField({
      name: 'metaTitle',
      title: 'SEO title (optional)',
      type: 'string',
      description:
        'Browser tab and Google result title. Aim for 50 to 60 characters. Front-load location and room type. Leave blank to use the project title.',
      options: {
        canvasApp: {
          purpose:
            'Optional per-project SEO title override. 50-60 chars. Front-load location + room type for local search ("Plainfield Kitchen Refresh" beats "Beautiful Modern Kitchen Project").',
        },
      },
      validation: (Rule) =>
        Rule.max(60).warning(
          'Titles longer than about 60 characters get cut off in Google search results.',
        ),
    }),
    defineField({
      name: 'metaDescription',
      title: 'SEO description (optional)',
      type: 'text',
      rows: 2,
      description:
        'The sentence under the title in Google results. Aim for 150 to 160 characters. Write it for a person, not a search engine. Leave blank to use the brief summary.',
      options: {
        canvasApp: {
          purpose:
            'Optional per-project SEO description. 150-160 chars. Written for a human about to click, not a search engine. Specific (location + room type + transformation) beats generic.',
        },
      },
      validation: (Rule) =>
        Rule.max(160).warning(
          'Descriptions longer than about 160 characters get cut off in Google search results.',
        ),
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      description: 'Example: "Fishers, IN".',
      validation: (Rule) => Rule.required().custom(noBracketPrompt),
    }),
    defineField({
      name: 'roomType',
      title: 'Room type',
      type: 'string',
      options: {
        list: [
          { title: 'Living room', value: 'livingRoom' },
          { title: 'Bedroom', value: 'bedroom' },
          { title: 'Kitchen', value: 'kitchen' },
          { title: 'Dining room', value: 'diningRoom' },
          { title: 'Office', value: 'office' },
          { title: 'Whole home', value: 'wholeHome' },
          { title: 'Multiple rooms', value: 'multipleRooms' },
          { title: 'Other', value: 'other' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'designStyle',
      title: 'Design style',
      type: 'string',
      description:
        'Primary style of the finished space. Used as the second filter axis on the portfolio.',
      options: {
        list: [
          { title: 'Modern traditional', value: 'modernTraditional' },
          { title: 'Transitional', value: 'transitional' },
          { title: 'Modern coastal', value: 'modernCoastal' },
          { title: 'Modern farmhouse', value: 'modernFarmhouse' },
          { title: 'Modern organic', value: 'modernOrganic' },
          { title: 'Eclectic', value: 'eclectic' },
          { title: 'Mid-century', value: 'midCentury' },
          { title: 'Other', value: 'other' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Year completed',
      type: 'number',
      initialValue: () => new Date().getFullYear(),
      validation: (Rule) => Rule.required().integer().min(2024).max(2099),
    }),
    // Added 2026-10-01 (mid-market room story). The "sample tag" line a visitor
    // reads first: where, what kind of house, what was done, what it cost.
    defineField({
      name: 'houseDescription',
      title: 'The house (optional)',
      type: 'string',
      description:
        'Era and kind of home. Shows on the project page next to the town. Example: "1990s colonial" or "1970s ranch".',
      validation: (Rule) => Rule.max(60).custom(noBracketPrompt),
    }),
    defineField({
      name: 'scopeLine',
      title: 'What we did and what it cost (optional)',
      type: 'string',
      description:
        'One line, using your real prices from the Services page. Example: "Full room design, from $995". Leave it blank if the client would rather not have their price shown.',
      validation: (Rule) => Rule.max(80).custom(noBracketPrompt),
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero image',
      type: 'image',
      description:
        'The cover photo. Shows on the portfolio grid and at the top of the project page. Add the rest of the photos in Project photos below.',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          validation: (R) => R.required(),
        }),
        defineField({
          name: 'caption',
          title: 'Caption (optional)',
          type: 'string',
          description:
            'Small italic line under the hero. Sourcing or sizing detail works well ("Oak floor, brass pendants, soapstone counters").',
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'gallery',
      title: 'Project photos',
      type: 'array',
      description:
        'The main set of project photos, beyond the cover. Add at least 3, ideally 4 to 8: wide shots, details, and a couple of different angles. Drag to reorder. These show as a gallery on the project page, and they are what make a project look like a finished story instead of a single snapshot.',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt text',
              type: 'string',
              validation: (R) => R.required(),
            }),
            defineField({ name: 'caption', title: 'Caption', type: 'string' }),
          ],
        }),
      ],
      validation: (Rule) =>
        Rule.min(3).error(
          'Add at least 3 photos so the project shows more than a single cover shot.',
        ),
    }),
    defineField({
      name: 'beforeAfters',
      title: 'Before / after pairs',
      type: 'array',
      description:
        'Optional, but high impact. Each pair becomes a draggable slider on the project page and feeds the Before & After page in the nav. Use the same room from the same angle, before and after. Leave this empty if you do not have a clean pair yet.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'beforeAfterPair',
          fields: [
            defineField({
              name: 'beforeImage',
              title: 'Before',
              type: 'image',
              options: { hotspot: true },
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Alt text',
                  type: 'string',
                  validation: (R) => R.required(),
                }),
              ],
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'afterImage',
              title: 'After',
              type: 'image',
              options: { hotspot: true },
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Alt text',
                  type: 'string',
                  validation: (R) => R.required(),
                }),
              ],
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'caption',
              title: 'Caption',
              type: 'string',
              description: 'Optional explanation of what changed.',
            }),
          ],
          preview: {
            select: { caption: 'caption', media: 'afterImage' },
            prepare: ({ caption, media }) => ({ title: caption ?? 'Before / After', media }),
          },
        }),
      ],
    }),
    defineField({
      name: 'briefSummary',
      title: 'Brief summary',
      type: 'text',
      description: 'One-sentence summary for the portfolio grid card (max ~200 characters).',
      rows: 2,
      options: {
        canvasApp: {
          purpose:
            'One-sentence summary on the portfolio grid card, max 200 chars. Voice: smart friend, not brochure. Hint at the design problem and the move. Banned: transformative, curated, elevated, tailored, sanctuary.',
        },
      },
      validation: (Rule) => Rule.required().min(60).max(200).custom(noBracketPrompt),
    }),
    // Project metadata band fields. Two one-sentence lines that read as
    // "the issue / the response" above the long intro story.
    defineField({
      name: 'briefLine',
      title: 'The brief (one sentence)',
      type: 'string',
      description:
        'What the client came in with. Example: "Beautiful reno but the family room felt unfinished."',
      options: {
        canvasApp: {
          purpose:
            'One sentence stating the design problem the homeowner brought in. Voice: smart friend describing a situation. Plain English. Examples: "Beautiful reno but the family room felt unfinished." / "Open-concept kitchen with great bones but everything floated."',
        },
      },
      validation: (Rule) => Rule.required().max(160).custom(noBracketPrompt),
    }),
    defineField({
      name: 'designCall',
      title: 'The call (one sentence)',
      type: 'string',
      description:
        'Staci\'s design move in response. Example: "Edit, don\'t add. Source one vintage piece. Anchor the seating."',
      options: {
        canvasApp: {
          purpose:
            'One sentence stating the design decision in response to the brief. First-person Staci voice OK. The "show the thinking, not the credentials" rule made visible. Examples: "Edit, don\'t add. Source one vintage piece. Anchor the seating." / "Move the sofa off the wall. Re-light from a single warm source."',
        },
      },
      validation: (Rule) => Rule.required().max(160).custom(noBracketPrompt),
    }),
    defineField({
      name: 'introStory',
      title: 'Intro story',
      type: 'array',
      description:
        'The brief, the approach, the result. Aim for at least three or four short paragraphs, and drop photos in between them where they help. This is the main story of the project.',
      options: {
        canvasApp: {
          purpose:
            'Long-form case study narrative. Open with one warm paragraph in Staci\'s voice (the client\'s situation, the brief, the approach), then walk through the design thinking. Voice: warm, plain-spoken, confident about money, slightly informal. Show the reasoning ("I started with the paint sample because the wall color sets what every other choice has to answer to"), not credentials. Stop when done. Banned: transformative, curated, elevated, tailored, sanctuary, investment in your space. No em-dashes.',
        },
      },
      of: [
        defineArrayMember({
          type: 'block',
          // Heading 2 is the top in-story level: the project title is the page's
          // H1 and the sibling sections (Before and after, Gallery) are H2, so a
          // main heading inside the story should be H2 to keep the outline from
          // skipping a level. Use Heading 3 for sub-points under an H2.
          styles: [
            { title: 'Paragraph', value: 'normal' },
            { title: 'Heading 2', value: 'h2' },
            { title: 'Heading 3', value: 'h3' },
            { title: 'Quote', value: 'blockquote' },
          ],
          lists: [
            { title: 'Bullet', value: 'bullet' },
            { title: 'Numbered', value: 'number' },
          ],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  { name: 'href', type: 'url', title: 'URL' },
                  {
                    name: 'openInNewTab',
                    type: 'boolean',
                    title: 'Open in new tab',
                    initialValue: false,
                  },
                ],
              },
              {
                // Inline "Sourced from" annotation. Renders the wrapped text in
                // italic small-caps with an optional link to the vendor.
                name: 'sourcedFrom',
                type: 'object',
                title: 'Sourced from',
                fields: [
                  {
                    name: 'vendor',
                    type: 'string',
                    title: 'Vendor / source name',
                    validation: (R) => R.required(),
                  },
                  { name: 'url', type: 'url', title: 'Vendor URL (optional)' },
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt text',
              type: 'string',
              validation: (R) => R.required(),
            }),
            defineField({
              name: 'caption',
              title: 'Caption',
              type: 'string',
              description:
                'Brief italic line under the image. Sourcing, materials, or what to notice.',
            }),
            defineField({
              name: 'decisionLine',
              title: 'The decision (optional)',
              type: 'string',
              description:
                'Optional second line above the caption, rendered as a small uppercase eyebrow. Use for the "why this image is here" moment ("Why we layered three rugs", "The mirror that fixed the proportion").',
            }),
          ],
        }),
      ],
      validation: (Rule) => Rule.required().custom(noBracketStory),
    }),
    defineField({
      name: 'servicesUsed',
      title: 'Services used',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'service' }] })],
    }),
    defineField({
      name: 'relatedTestimonial',
      title: 'Related testimonial',
      type: 'reference',
      to: [{ type: 'testimonial' }],
    }),
    defineField({
      name: 'displayOrder',
      title: 'Display order',
      type: 'number',
      description: 'Lower numbers show first in the portfolio. Leave blank to sort by year.',
    }),
    defineField({
      name: 'featured',
      title: 'Featured (pin to home page)',
      type: 'boolean',
      description:
        'If checked, this project is pinned to the homepage Featured Work section regardless of publish date. Use sparingly, the section shows the most recent 4 projects by default.',
      initialValue: false,
    }),
    defineField({
      name: 'stickyCtaLabel',
      title: 'Sticky CTA label (optional)',
      type: 'string',
      description:
        'Short label for the floating sticky CTA chip that appears once a visitor scrolls 50% of this project page. Example: "Want a room like this?". Leave blank to use the project default or hide the chip.',
    }),
    // Added 2026-10-01. Every room story shows a real family's home, so the
    // answer to "did they agree?" lives on the project itself. Photos consent
    // blocks publishing; the other two only warn.
    defineField({
      name: 'consent',
      title: 'Client OK to share',
      type: 'object',
      description:
        'Check each one once the client has said yes (a text or email counts, a line in the contract is better). You cannot publish until the photos box is checked.',
      options: { collapsible: true, collapsed: false },
      fields: [
        defineField({
          name: 'photos',
          title: 'Photos of their home',
          type: 'boolean',
          initialValue: false,
          validation: (Rule) =>
            Rule.custom((value) =>
              value === true
                ? true
                : 'Check this once the client has agreed to photos of their home being shared.',
            ),
        }),
        defineField({
          name: 'price',
          title: 'Showing what the project cost',
          type: 'boolean',
          initialValue: false,
          validation: (Rule) =>
            Rule.custom((value, context) => {
              const scope = (context.document as { scopeLine?: string } | undefined)?.scopeLine;
              return scope && value !== true
                ? {
                    message: 'A price is in the scope line but the client has not OKed showing it.',
                  }
                : true;
            }).warning(),
        }),
        defineField({
          name: 'review',
          title: 'Quoting their words (testimonial)',
          type: 'boolean',
          initialValue: false,
        }),
      ],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      description:
        'The date shown on the room story, and the sort key for the portfolio (newest first). Setting it in the future does not delay go-live on its own: to publish the story later, use "Publish automatically at" below.',
      fieldset: 'publishing',
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),
    // "Publish automatically at": keep the story a draft and it publishes
    // itself within the half hour (scripts/publish-due.mjs, run by
    // .github/workflows/publish-due.yml). No group on this type, so the field
    // takes the fieldset instead of publishAtField's default group.
    (() => {
      const { group: _group, ...field } = publishAtField();
      return { ...field, fieldset: 'publishing' };
    })(),
    // Hidden field managed by the orderable-document-list plugin.
    orderRankField({ type: 'project' }),
  ],
  preview: {
    select: {
      title: 'title',
      location: 'location',
      year: 'year',
      featured: 'featured',
      media: 'heroImage',
    },
    prepare: ({ title, location, year, featured, media }) => ({
      title: title ?? 'Untitled room story',
      subtitle: [featured ? 'On Home' : '', location, year].filter(Boolean).join(' · '),
      // The story's own photo, else the brand tile (card 119).
      media: media?.asset ? media : undefined,
    }),
  },
  orderings: [
    {
      title: 'Featured then newest',
      name: 'featuredThenDate',
      by: [
        { field: 'featured', direction: 'desc' },
        { field: 'publishedAt', direction: 'desc' },
      ],
    },
    {
      title: 'Newest first',
      name: 'publishedDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
    {
      title: 'Display order',
      name: 'orderAsc',
      by: [
        { field: 'displayOrder', direction: 'asc' },
        { field: 'publishedAt', direction: 'desc' },
      ],
    },
  ],
});
