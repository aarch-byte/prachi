import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_DESIGN_WEIGHTS,
  buildBlueprintMarkdown,
  calculateDesignScore,
  filterReferenceSites,
  rankReferenceSites,
} from './designScoring.ts';
import { DESIGN_REFERENCES } from '../data/designReferences.ts';
import {
  HOMEPAGE_WIREFRAME_BLOCKS,
  INNER_PAGE_BLUEPRINTS,
  SANMATI_COLOR_SYSTEM,
  SANMATI_SITEMAP,
  SANMATI_TYPE_SCALE,
  TECH_RECOMMENDATIONS,
} from '../data/sanmatiBlueprint.ts';

describe('Phase 2 Design Research Scoring & Blueprint Integrity', () => {
  it('uses exact default rubric weights summing to 100%', () => {
    const sum =
      DEFAULT_DESIGN_WEIGHTS.industryRelevance +
      DEFAULT_DESIGN_WEIGHTS.visualDesign +
      DEFAULT_DESIGN_WEIGHTS.uxUiQuality +
      DEFAULT_DESIGN_WEIGHTS.architecture +
      DEFAULT_DESIGN_WEIGHTS.functionality +
      DEFAULT_DESIGN_WEIGHTS.projectSuitability;
    assert.equal(sum, 100);
    assert.equal(DEFAULT_DESIGN_WEIGHTS.industryRelevance, 25);
    assert.equal(DEFAULT_DESIGN_WEIGHTS.visualDesign, 20);
    assert.equal(DEFAULT_DESIGN_WEIGHTS.uxUiQuality, 20);
    assert.equal(DEFAULT_DESIGN_WEIGHTS.architecture, 15);
    assert.equal(DEFAULT_DESIGN_WEIGHTS.functionality, 10);
    assert.equal(DEFAULT_DESIGN_WEIGHTS.projectSuitability, 10);
  });

  it('audits 18 unique live reference websites with real URLs and screenshots', () => {
    assert.equal(DESIGN_REFERENCES.length, 18);
    const urls = new Set(DESIGN_REFERENCES.map((s) => s.url));
    assert.equal(urls.size, 18);
    for (const site of DESIGN_REFERENCES) {
      assert.ok(site.url.startsWith('https://'), `Invalid URL for ${site.id}`);
      assert.ok(
        site.screenshotPath.startsWith('/src/assets/references/') &&
          site.screenshotPath.endsWith('.jpg'),
        `Invalid screenshot path for ${site.id}`,
      );
      assert.ok(site.palette.length >= 3, `Missing palette for ${site.id}`);
      assert.ok(site.palette.every((c) => /^#[0-9A-F]{6}$/.test(c.hex)), `Invalid HEX in ${site.id}`);
    }
  });

  it('ranks Bodyset #1 Primary Inspiration and matches Top 5 flags under default weights', () => {
    const ranked = rankReferenceSites(DESIGN_REFERENCES);
    assert.equal(ranked[0].id, 'bodyset');
    assert.equal(ranked[0].isPrimaryInspiration, true);
    const topFiveIds = ranked.slice(0, 5).map((r) => r.id);
    assert.deepEqual(topFiveIds, [
      'bodyset',
      'complete-physio',
      'sportsmed',
      'west1-physio',
      'physiotattva',
    ]);
    assert.ok(ranked.slice(0, 5).every((r) => r.isTopFive));
    assert.ok(ranked.slice(5).every((r) => !r.isTopFive));
  });

  it('recalculates scores accurately when custom sensitivity weights are supplied', () => {
    const sample = {
      industryRelevance: 100,
      visualDesign: 50,
      uxUiQuality: 50,
      architecture: 50,
      functionality: 50,
      projectSuitability: 50,
    };
    const relevanceHeavy = calculateDesignScore(sample, {
      industryRelevance: 80,
      visualDesign: 4,
      uxUiQuality: 4,
      architecture: 4,
      functionality: 4,
      projectSuitability: 4,
    });
    assert.equal(relevanceHeavy, 90);
  });

  it('filters reference sites by region, specialty, top-five toggle, and text query', () => {
    const ranked = rankReferenceSites(DESIGN_REFERENCES);
    const indiaSites = filterReferenceSites(ranked, {
      query: '',
      region: 'India',
      specialty: 'All',
      topFiveOnly: false,
    });
    assert.equal(indiaSites.length, 4);

    const hydroSites = filterReferenceSites(ranked, {
      query: '',
      region: 'All',
      specialty: 'Hydrotherapy / Aquatic',
      topFiveOnly: false,
    });
    assert.equal(hydroSites.length, 4);

    const topFiveFiltered = filterReferenceSites(ranked, {
      query: 'body',
      region: 'UK',
      specialty: 'All',
      topFiveOnly: true,
    });
    assert.equal(topFiveFiltered.length, 1);
    assert.equal(topFiveFiltered[0].id, 'bodyset');
  });

  it('exports a complete Markdown blueprint grounded in Sanmati Physiotherapy Clinic', () => {
    const ranked = rankReferenceSites(DESIGN_REFERENCES);
    const md = buildBlueprintMarkdown({
      rankedSites: ranked,
      primarySite: ranked[0],
      colors: SANMATI_COLOR_SYSTEM,
      typeScale: SANMATI_TYPE_SCALE,
      sitemap: SANMATI_SITEMAP,
      homepageBlocks: HOMEPAGE_WIREFRAME_BLOCKS,
      innerPages: INNER_PAGE_BLUEPRINTS,
      techMatrix: TECH_RECOMMENDATIONS,
    });
    assert.ok(md.includes('Sanmati Physiotherapy Clinic'));
    assert.ok(md.includes('Dr. Harsha Bharatraj Yalgi'));
    assert.ok(md.includes('+91 98447 64551'));
    assert.ok(md.includes('Bodyset'));
    assert.ok(md.includes('Hydrotherapy'));
    assert.ok(md.includes('HTML & CSS Only'));
    assert.ok(md.includes('Backend-Dependent'));
  });
});
