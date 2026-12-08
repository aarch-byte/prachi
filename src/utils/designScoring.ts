import type {
  ReferenceSite,
  RegionFilter,
  RubricScores,
  RubricWeights,
  SpecialtyFocus,
} from '../types/designBlueprint';

export const DEFAULT_DESIGN_WEIGHTS: RubricWeights = {
  industryRelevance: 25,
  visualDesign: 20,
  uxUiQuality: 20,
  architecture: 15,
  functionality: 10,
  projectSuitability: 10,
};

export interface RankedReferenceSite extends ReferenceSite {
  weightedScore: number;
  rank: number;
}

export function calculateDesignScore(
  scores: RubricScores,
  weights: RubricWeights = DEFAULT_DESIGN_WEIGHTS,
): number {
  const totalWeight =
    weights.industryRelevance +
    weights.visualDesign +
    weights.uxUiQuality +
    weights.architecture +
    weights.functionality +
    weights.projectSuitability;

  if (totalWeight <= 0) return 0;

  const raw =
    scores.industryRelevance * weights.industryRelevance +
    scores.visualDesign * weights.visualDesign +
    scores.uxUiQuality * weights.uxUiQuality +
    scores.architecture * weights.architecture +
    scores.functionality * weights.functionality +
    scores.projectSuitability * weights.projectSuitability;

  return Number((raw / totalWeight).toFixed(1));
}

export function rankReferenceSites(
  sites: ReferenceSite[],
  weights: RubricWeights = DEFAULT_DESIGN_WEIGHTS,
): RankedReferenceSite[] {
  return [...sites]
    .map((site) => ({
      ...site,
      weightedScore: calculateDesignScore(site.scores, weights),
      rank: 0,
    }))
    .sort((a, b) => {
      if (b.weightedScore !== a.weightedScore) {
        return b.weightedScore - a.weightedScore;
      }
      return b.scores.industryRelevance - a.scores.industryRelevance;
    })
    .map((site, index) => ({
      ...site,
      rank: index + 1,
    }));
}

export function filterReferenceSites(
  sites: RankedReferenceSite[],
  params: {
    query: string;
    region: RegionFilter;
    specialty: SpecialtyFocus;
    topFiveOnly: boolean;
  },
): RankedReferenceSite[] {
  const q = params.query.trim().toLowerCase();
  return sites.filter((site) => {
    if (params.topFiveOnly && !site.isTopFive) return false;
    if (params.region !== 'All' && site.region !== params.region) return false;
    if (params.specialty !== 'All' && site.specialty !== params.specialty) return false;
    if (!q) return true;
    const haystack = [
      site.name,
      site.country,
      site.industry,
      site.specialty,
      site.visualIdentity,
      site.typography.headingFont,
      site.typography.bodyFont,
      ...site.palette.map((p) => p.hex),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function buildBlueprintMarkdown(params: {
  rankedSites: RankedReferenceSite[];
  primarySite: RankedReferenceSite;
  colors: { name: string; hex: string; usage: string }[];
  typeScale: { level: string; font: string; desktopSize: string; weight: string }[];
  sitemap: { title: string; path: string; purpose: string }[];
  homepageBlocks: { order: number; sectionName: string; layoutPattern: string; objective: string }[];
  innerPages: { pageTitle: string; route: string; primaryGoal: string }[];
  techMatrix: { feature: string; category: string; studentBuildAdvice: string }[];
}): string {
  const topFive = params.rankedSites.slice(0, 5);
  const lines: string[] = [
    '# Website Design Research & Complete Blueprint — Sanmati Physiotherapy Clinic (Hubballi)',
    '',
    '## Selected Business (Locked from Phase 1)',
    '- **Clinic Name**: Sanmati Physiotherapy Clinic',
    '- **Lead Clinician**: Dr. Harsha Bharatraj Yalgi (BPT, MHM)',
    '- **Address**: Plot No. 9, Shanti Nagar, Keshwapur, Hubballi, Karnataka 580023',
    '- **Phone**: +91 98447 64551',
    '- **Core Differentiator**: Dedicated Indoor Aqua Therapy / Hydrotherapy Pool + Musculoskeletal Physiotherapy, Chiropractic, Acupuncture, Spine & Joint Rehab, and Therapeutic Diet Planning',
    '',
    `## 1. Live Reference Websites Audited (${params.rankedSites.length} Real Operating Clinics)`,
    ...params.rankedSites.map(
      (s) =>
        `${s.rank}. **${s.name}** (${s.country}) — ${s.url} | Score: **${s.weightedScore}/100** | Fonts: ${s.typography.headingFont} / ${s.typography.bodyFont} | Palette: ${s.palette.map((p) => p.hex).join(', ')}`,
    ),
    '',
    '## 2. Weighted Top 5 Ranking (25% Relevance | 20% Visual | 20% UX | 15% Architecture | 10% Functionality | 10% Suitability)',
    ...topFive.map(
      (s) =>
        `- **#${s.rank} ${s.name}** (${s.weightedScore}/100) — ${s.rankingRationale ?? s.visualIdentity}`,
    ),
    '',
    `## 3. Primary Design Inspiration: ${params.primarySite.name} (${params.primarySite.url})`,
    `- **Visual Identity**: ${params.primarySite.visualIdentity}`,
    `- **Hero Strategy**: ${params.primarySite.heroDesign}`,
    `- **Navigation**: ${params.primarySite.navigationStructure}`,
    `- **Why Selected**: ${params.primarySite.rankingRationale ?? ''}`,
    '',
    '## 4. Sanmati Physiotherapy Clinic Design System',
    '### Color Tokens',
    ...params.colors.map((c) => `- **${c.name}** (${c.hex}): ${c.usage}`),
    '',
    '### Typography Hierarchy',
    ...params.typeScale.map(
      (t) => `- **${t.level}**: ${t.font} · ${t.desktopSize} · Weight ${t.weight}`,
    ),
    '',
    '## 5. Website Sitemap',
    ...params.sitemap.map((n) => `- **${n.title}** (\`${n.path}\`) — ${n.purpose}`),
    '',
    '## 6. Homepage Section-by-Section Wireframe',
    ...params.homepageBlocks.map(
      (b) => `${b.order}. **${b.sectionName}** (${b.layoutPattern}) — ${b.objective}`,
    ),
    '',
    '## 7. Inner-Page Wireframes',
    ...params.innerPages.map((p) => `- **${p.pageTitle}** (\`${p.route}\`) — ${p.primaryGoal}`),
    '',
    '## 8. Technical Implementation & Feasibility Guide',
    ...params.techMatrix.map((m) => `- **[${m.category}] ${m.feature}**: ${m.studentBuildAdvice}`),
    '',
  ];
  return lines.join('\n');
}
