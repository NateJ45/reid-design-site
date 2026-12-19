// The kit's staff view (Staci's) shows the tools in kit.config.ts `staffTools`. Site stats is
// not listed there: sanity.config.ts adds it after the kit, so everyone has it.
import { describe, expect, it } from 'vitest';
import { kitConfig } from '../sanity/kit.config';

describe('the staff view', () => {
  it('has the Media library (decided 2026-12-19) and the everyday tools', () => {
    expect(kitConfig.staffTools).toEqual([
      'home',
      'quick-update',
      'structure',
      'presentation',
      'site-guide',
      'checkup',
      'media',
    ]);
  });
  it('leaves the Report to administrators', () => {
    expect(kitConfig.staffTools).not.toContain('report');
    expect(kitConfig.toolOrder).toContain('report');
  });
});
