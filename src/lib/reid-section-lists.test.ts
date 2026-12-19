// =============================================================================
// What "Add a section" offers on each page, pinned
// =============================================================================
// The Studio's interface (src/sanity/interface/, PORTABLE) swaps its own input
// onto every sections list. On another site that swap put back blocks hidden on
// purpose and skipped a page. This checks the finished lists here: same blocks,
// same page rules, nothing skipped, and guides that name what the window shows.
// =============================================================================
import { beforeAll, describe, expect, it } from 'vitest';
import { schemaTypes } from '../sanity/schemaTypes';
import { SECTION_INSERT_MENU } from '../sanity/schemaTypes/sections';
import { studioInterfaceConfig } from '../sanity/studioInterface.config';
import { withSectionEditor } from '../sanity/interface/sectionEditor';
import { PageBuilderInput } from '../sanity/interface/sectionPicker/PageBuilderInput';
import { withSectionLists } from '../sanity/interface/sectionPicker/withSectionLists';
import { guides } from '../sanity/guides/content';
import { describeSection, sectionThumbnailPath } from './section-picker';
import { setInterface } from './studio-interface';

interface FieldDef {
  name: string;
  type?: string;
  of?: { type: string }[];
  options?: { insertMenu?: unknown };
  components?: { input?: unknown };
  validation?: unknown;
  hidden?: unknown;
  readOnly?: unknown;
}
interface TypeDef {
  name: string;
  title?: string;
  fields?: FieldDef[];
}

/** The general blocks, by hand on purpose: adding or hiding one should be a decision. */
const LIBRARY = [
  'heroSection',
  'richTextSection',
  'imageTextSection',
  'gallerySection',
  'quoteSection',
  'statSection',
  'ctaBandSection',
  'videoSection',
  'spacerSection',
  'instagramSection',
  'pressSection',
  'columnsSection',
  'buttonRowSection',
  'photoSection',
  'accordionSection',
  'tabsSection',
  'noticeSection',
  'timelineSection',
  'letterSection',
  'photoCardsSection',
  'contactCardSection',
  'stepsRailSection',
  'hubSection',
].sort();
const PAGE = [...LIBRARY, 'syncedSection'].sort();
const withMarker = (marker: string) => [...PAGE, marker].sort();

const EXPECTED: Record<string, string[]> = {
  'page.pageBuilder': PAGE,
  'homePage.pageBuilder': withMarker('homeSectionMarker'),
  'aboutPage.pageBuilder': withMarker('aboutSectionMarker'),
  'servicesPage.pageBuilder': withMarker('servicesSectionMarker'),
  'processPage.pageBuilder': withMarker('processSectionMarker'),
  'eDesignPage.pageBuilder': withMarker('eDesignSectionMarker'),
  'faqPage.additionalSections': PAGE,
  'contactPage.additionalSections': PAGE,
  'privacyPage.additionalSections': PAGE,
  'portfolioPage.additionalSections': PAGE, // retired: hidden and read-only
  'sectionPreset.section': LIBRARY, // never a built-in part or a synced section
};

const before = schemaTypes as unknown as TypeDef[];
let after: TypeDef[] = [];
beforeAll(() => {
  setInterface(studioInterfaceConfig);
  after = withSectionLists(withSectionEditor(before));
});

const field = (types: TypeDef[], key: string): FieldDef => {
  const [type, name] = key.split('.');
  return types.find((t) => t.name === type)!.fields!.find((f) => f.name === name)!;
};

describe('the sections lists', () => {
  it('are all known, and none is skipped by the shared input', () => {
    const swapped = after.flatMap((t) =>
      (t.fields ?? [])
        .filter((f) => f.components?.input === PageBuilderInput)
        .map((f) => `${t.name}.${f.name}`),
    );
    expect(swapped.sort()).toEqual(Object.keys(EXPECTED).sort());
  });

  it.each(Object.entries(EXPECTED))('%s offers the same blocks', (key, blocks) => {
    expect(
      field(after, key)
        .of!.map((m) => m.type)
        .sort(),
    ).toEqual(blocks);
  });

  it.each(Object.keys(EXPECTED))('%s keeps its groups, rules and hiding', (key) => {
    const was = field(before, key);
    const now = field(after, key);
    expect(now.options?.insertMenu).toBe(SECTION_INSERT_MENU);
    expect(was.validation).toBeTypeOf('function');
    expect(now.validation).toBe(was.validation);
    expect(now.hidden).toBe(was.hidden);
    expect(now.readOnly).toBe(was.readOnly);
  });

  it('leaves the retired Portfolio list hidden', () => {
    expect(field(after, 'portfolioPage.additionalSections').hidden).toBe(true);
  });
});

describe('the words and pictures', () => {
  it('asks for no picture of a built-in part', () => {
    expect(sectionThumbnailPath('homeSectionMarker')).toBeUndefined();
    expect(sectionThumbnailPath('heroSection')).toBe('/section-thumbnails/heroSection.jpg');
  });

  it('match the Site Guide', () => {
    const guide = JSON.stringify(guides.find((g) => g.slug === 'section-kinds'));
    // Not in that guide: a spacer, and the two that fill themselves from elsewhere.
    const elsewhere = ['spacerSection', 'instagramSection', 'pressSection'];
    for (const type of LIBRARY.filter((t) => !elsewhere.includes(t))) {
      const name = describeSection(type, before.find((t) => t.name === type)?.title).name;
      expect(guide, type).toContain('`' + name + '`');
    }
  });

  it('never send Staci to a button the Studio no longer has', () => {
    const all = JSON.stringify(guides);
    expect(all).not.toContain('Insert a saved section');
    expect(all).not.toMatch(/`Add item`[^"]*section/);
  });
});
