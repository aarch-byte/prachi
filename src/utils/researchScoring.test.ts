import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HUBBALLI_BUSINESSES,
  TOP_FIVE_EVALUATIONS,
  TOP_TEN_DOSSIERS,
} from '../data/hubballiBusinesses';
import {
  DEFAULT_SCORING_WEIGHTS,
  buildOutreachScript,
  computeWeightedScore,
  filterAndSortBusinesses,
  generateMarkdownReport,
  normalizeWeights,
  rankTopFiveCandidates,
  summarizeDirectoryStats,
} from './researchScoring';

test('dataset includes at least 20 real verified Hubballi-Dharwad businesses across all 5 groups', () => {
  assert.ok(HUBBALLI_BUSINESSES.length >= 20, `Expected >= 20 businesses, got ${HUBBALLI_BUSINESSES.length}`);
  const groups = new Set(HUBBALLI_BUSINESSES.map((b) => b.group));
  assert.equal(groups.size, 5, 'All 5 required industry groups must be represented');
  assert.equal(TOP_TEN_DOSSIERS.length, 10, 'Exactly 10 shortlisted candidates must exist');
  assert.equal(TOP_FIVE_EVALUATIONS.length, 5, 'Exactly 5 weighted Top 5 candidates must exist');
});

test('default weighted scoring computes exact expected Top 5 order with Sanmati #1 and Ramila #2', () => {
  const ranked = rankTopFiveCandidates(TOP_FIVE_EVALUATIONS, DEFAULT_SCORING_WEIGHTS);
  assert.equal(ranked[0].businessId, 'sanmati-physiotherapy');
  assert.equal(ranked[0].weightedScore, 92.25);
  assert.equal(ranked[1].businessId, 'ramila-prashanti-mandir-hospice');
  assert.equal(ranked[1].weightedScore, 91.75);
  assert.equal(ranked[2].businessId, 'kkgss-bengeri-khadi');
  assert.equal(ranked[2].weightedScore, 83);
  assert.equal(ranked[3].businessId, 'hubli-lions-blood-bank');
  assert.equal(ranked[3].weightedScore, 82.25);
  assert.equal(ranked[4].businessId, 'mohan-skin-care');
  assert.equal(ranked[4].weightedScore, 80.5);
});

test('sensitivity weight adjustments normalize cleanly and dynamically re-rank candidates', () => {
  const normalized = normalizeWeights({
    digitalGap: 50,
    uniqueness: 0,
    webPotential: 0,
    businessBenefit: 0,
    mbbsRelevance: 50,
    infoAvailability: 0,
  });
  assert.equal(normalized.digitalGap, 50);
  assert.equal(normalized.mbbsRelevance, 50);

  // When emphasizing Digital Gap (50%) + MBBS Relevance (50%), Ramila (10/10 & 10/10) rises to #1
  const shifted = rankTopFiveCandidates(TOP_FIVE_EVALUATIONS, {
    digitalGap: 50,
    uniqueness: 0,
    webPotential: 0,
    businessBenefit: 0,
    mbbsRelevance: 50,
    infoAvailability: 0,
  });
  assert.equal(shifted[0].businessId, 'ramila-prashanti-mandir-hospice');
  assert.equal(shifted[0].weightedScore, 100);
});

test('computeWeightedScore handles all-zero weights safely by falling back to defaults', () => {
  const result = computeWeightedScore(TOP_FIVE_EVALUATIONS[0].scores, {
    digitalGap: 0,
    uniqueness: 0,
    webPotential: 0,
    businessBenefit: 0,
    mbbsRelevance: 0,
    infoAvailability: 0,
  });
  assert.equal(result.total, 92.25);
});

test('directory filtering and sorting accurately filters by status, group, search, and shortlist', () => {
  const catA = filterAndSortBusinesses(HUBBALLI_BUSINESSES, {
    searchQuery: '',
    group: 'All',
    websiteStatus: 'A',
    sortBy: 'name',
  });
  assert.ok(catA.length >= 6, 'Should contain multiple verified Category A businesses');
  assert.ok(catA.every((b) => b.websiteStatus === 'A'));

  const hydroSearch = filterAndSortBusinesses(HUBBALLI_BUSINESSES, {
    searchQuery: 'hydrotherapy',
    group: 'All',
    websiteStatus: 'All',
    sortBy: 'opportunity',
  });
  assert.equal(hydroSearch.length, 1);
  assert.equal(hydroSearch[0].id, 'sanmati-physiotherapy');

  const stats = summarizeDirectoryStats(HUBBALLI_BUSINESSES);
  assert.equal(stats.total, HUBBALLI_BUSINESSES.length);
  assert.equal(stats.noWebsiteOrSocialOnly, stats.statusCounts.A + stats.statusCounts.B);
});

test('outreach script builder and Markdown report exporter output verified business details', () => {
  const sanmati = HUBBALLI_BUSINESSES.find((b) => b.id === 'sanmati-physiotherapy')!;
  const script = buildOutreachScript({
    studentName: 'Aarav Kulkarni',
    collegeName: 'KIMS Hubballi',
    business: sanmati,
    channel: 'whatsapp',
  });
  assert.ok(script.includes('Aarav Kulkarni'));
  assert.ok(script.includes('Sanmati Physiotherapy Clinic'));
  assert.ok(script.includes('Dr. Harsha Bharatraj Yalgi'));

  const ranked = rankTopFiveCandidates(TOP_FIVE_EVALUATIONS, DEFAULT_SCORING_WEIGHTS);
  const md = generateMarkdownReport({
    businesses: HUBBALLI_BUSINESSES,
    topTen: TOP_TEN_DOSSIERS,
    topFiveRanked: ranked,
    topFiveEvals: TOP_FIVE_EVALUATIONS,
    weights: DEFAULT_SCORING_WEIGHTS,
  });
  assert.ok(md.includes('# Comprehensive Local Business Research'));
  assert.ok(md.includes('Sanmati Physiotherapy Clinic'));
  assert.ok(md.includes('Ramila Prashanti Mandir Hospice Palliative Care Centre'));
  assert.ok(md.includes('92.25 / 100'));
});
