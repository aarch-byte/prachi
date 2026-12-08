import type {
  BusinessRecord,
  CriterionScores,
  IndustryGroup,
  RankedCandidate,
  ScoringWeights,
  TopFiveEvaluation,
  TopTenDossier,
  WebsiteStatusCode,
} from '../types/research';

export const DEFAULT_SCORING_WEIGHTS: ScoringWeights = {
  digitalGap: 25,
  uniqueness: 20,
  webPotential: 20,
  businessBenefit: 15,
  mbbsRelevance: 10,
  infoAvailability: 10,
};

export const WEBSITE_STATUS_META: Record<
  WebsiteStatusCode,
  { shortLabel: string; fullLabel: string; priority: number }
> = {
  A: {
    shortLabel: 'Cat A · No website',
    fullLabel: 'A. No official website found after reasonable verification',
    priority: 1,
  },
  B: {
    shortLabel: 'Cat B · Social only',
    fullLabel: 'B. Only social media presence; no dedicated website',
    priority: 2,
  },
  C: {
    shortLabel: 'Cat C · Outdated site',
    fullLabel: 'C. Official website exists but is outdated, incomplete, or experiences downtime',
    priority: 3,
  },
  D: {
    shortLabel: 'Cat D · Active site',
    fullLabel: 'D. Official website exists and is professionally developed',
    priority: 5,
  },
  E: {
    shortLabel: 'Cat E · Uncertain',
    fullLabel: 'E. Website availability uncertain / unconfirmed domain attribution',
    priority: 4,
  },
};

export const OPPORTUNITY_PRIORITY: Record<BusinessRecord['websiteOpportunity'], number> = {
  'Very High': 1,
  High: 2,
  Moderate: 3,
  Low: 4,
};

export function normalizeWeights(weights: ScoringWeights): ScoringWeights {
  const total =
    weights.digitalGap +
    weights.uniqueness +
    weights.webPotential +
    weights.businessBenefit +
    weights.mbbsRelevance +
    weights.infoAvailability;

  if (total <= 0) {
    return { ...DEFAULT_SCORING_WEIGHTS };
  }

  return {
    digitalGap: (weights.digitalGap / total) * 100,
    uniqueness: (weights.uniqueness / total) * 100,
    webPotential: (weights.webPotential / total) * 100,
    businessBenefit: (weights.businessBenefit / total) * 100,
    mbbsRelevance: (weights.mbbsRelevance / total) * 100,
    infoAvailability: (weights.infoAvailability / total) * 100,
  };
}

export function computeWeightedScore(
  scores: CriterionScores,
  weights: ScoringWeights = DEFAULT_SCORING_WEIGHTS
): { total: number; breakdown: Record<keyof CriterionScores, number> } {
  const norm = normalizeWeights(weights);

  const breakdown: Record<keyof CriterionScores, number> = {
    digitalGap: Number(((scores.digitalGap / 10) * norm.digitalGap).toFixed(2)),
    uniqueness: Number(((scores.uniqueness / 10) * norm.uniqueness).toFixed(2)),
    webPotential: Number(((scores.webPotential / 10) * norm.webPotential).toFixed(2)),
    businessBenefit: Number(((scores.businessBenefit / 10) * norm.businessBenefit).toFixed(2)),
    mbbsRelevance: Number(((scores.mbbsRelevance / 10) * norm.mbbsRelevance).toFixed(2)),
    infoAvailability: Number(((scores.infoAvailability / 10) * norm.infoAvailability).toFixed(2)),
  };

  const exactTotal =
    (scores.digitalGap / 10) * norm.digitalGap +
    (scores.uniqueness / 10) * norm.uniqueness +
    (scores.webPotential / 10) * norm.webPotential +
    (scores.businessBenefit / 10) * norm.businessBenefit +
    (scores.mbbsRelevance / 10) * norm.mbbsRelevance +
    (scores.infoAvailability / 10) * norm.infoAvailability;

  return {
    total: Number(exactTotal.toFixed(2)),
    breakdown,
  };
}

export function rankTopFiveCandidates(
  evaluations: TopFiveEvaluation[],
  weights: ScoringWeights = DEFAULT_SCORING_WEIGHTS
): RankedCandidate[] {
  const computed = evaluations.map((entry) => {
    const { total, breakdown } = computeWeightedScore(entry.scores, weights);
    return {
      businessId: entry.businessId,
      weightedScore: total,
      rank: 0,
      scores: entry.scores,
      breakdown,
    };
  });

  computed.sort((a, b) => {
    if (b.weightedScore !== a.weightedScore) {
      return b.weightedScore - a.weightedScore;
    }
    return b.scores.digitalGap - a.scores.digitalGap;
  });

  return computed.map((item, idx) => ({
    ...item,
    rank: idx + 1,
  }));
}

export interface DirectoryFilterOptions {
  searchQuery: string;
  group: IndustryGroup | 'All';
  websiteStatus: WebsiteStatusCode | 'All';
  sortBy: 'opportunity' | 'status' | 'name';
  shortlistedOnly?: boolean;
  shortlistedIds?: string[];
}

export function filterAndSortBusinesses(
  businesses: BusinessRecord[],
  options: DirectoryFilterOptions
): BusinessRecord[] {
  const q = options.searchQuery.trim().toLowerCase();

  const filtered = businesses.filter((b) => {
    if (options.group !== 'All' && b.group !== options.group) return false;
    if (options.websiteStatus !== 'All' && b.websiteStatus !== options.websiteStatus) return false;
    if (options.shortlistedOnly && options.shortlistedIds) {
      if (!options.shortlistedIds.includes(b.id)) return false;
    }
    if (!q) return true;

    const haystack = [
      b.name,
      b.category,
      b.locality,
      b.address,
      b.ownerOrFounder,
      b.uniqueness,
      ...b.servicesOffered,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });

  return [...filtered].sort((a, b) => {
    if (options.sortBy === 'name') {
      return a.name.localeCompare(b.name);
    }
    if (options.sortBy === 'status') {
      const diff =
        WEBSITE_STATUS_META[a.websiteStatus].priority -
        WEBSITE_STATUS_META[b.websiteStatus].priority;
      if (diff !== 0) return diff;
      return a.name.localeCompare(b.name);
    }
    const oppDiff =
      OPPORTUNITY_PRIORITY[a.websiteOpportunity] - OPPORTUNITY_PRIORITY[b.websiteOpportunity];
    if (oppDiff !== 0) return oppDiff;
    const statusDiff =
      WEBSITE_STATUS_META[a.websiteStatus].priority -
      WEBSITE_STATUS_META[b.websiteStatus].priority;
    if (statusDiff !== 0) return statusDiff;
    return a.name.localeCompare(b.name);
  });
}

export function summarizeDirectoryStats(businesses: BusinessRecord[]) {
  const statusCounts: Record<WebsiteStatusCode, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  let healthcareCount = 0;
  let hubballiPrimaryCount = 0;

  for (const b of businesses) {
    statusCounts[b.websiteStatus] += 1;
    if (
      b.group === 'Healthcare and Medical' ||
      b.group === 'Health-Tech and Medical Innovation' ||
      b.healthcareEvaluation
    ) {
      healthcareCount += 1;
    }
    if (b.city === 'Hubballi') {
      hubballiPrimaryCount += 1;
    }
  }

  return {
    total: businesses.length,
    noWebsiteOrSocialOnly: statusCounts.A + statusCounts.B,
    outdatedSites: statusCounts.C,
    activeComparators: statusCounts.D,
    uncertain: statusCounts.E,
    statusCounts,
    healthcareCount,
    hubballiPrimaryCount,
  };
}

export type OutreachChannel = 'in-person' | 'whatsapp' | 'email';

export function buildOutreachScript(params: {
  studentName: string;
  collegeName: string;
  business: BusinessRecord;
  channel: OutreachChannel;
}): string {
  const student = params.studentName.trim() || '[Your Name]';
  const college = params.collegeName.trim() || 'KIMS Hubballi (MBBS)';
  const { business } = params;
  const addressee =
    business.ownerOrFounder !== 'Unavailable in public records'
      ? business.ownerOrFounder.split('(')[0].trim()
      : `${business.name} Team`;

  if (params.channel === 'whatsapp') {
    return `Namaskara ${addressee},\n\nI am ${student}, an MBBS student at ${college}. As part of my college web-development project, I have been researching respected local healthcare and community institutions in Hubballi that do not yet have a dedicated official website.\n\nI came across ${business.name} in ${business.locality} and was genuinely impressed by ${business.uniqueness.toLowerCase()}.\n\nWith your permission, I would love to design a complimentary, modern website prototype for ${business.name} strictly for my academic project—and share the finished design with you for feedback at zero cost. Could I drop by for 10 minutes this week at a convenient time to verify clinic timings and services directly from you?\n\nThank you for your time,\n${student}\n${college}`;
  }

  if (params.channel === 'email') {
    return `Subject: Academic Website Prototype Proposal (Zero-Cost) — ${business.name}, Hubballi\n\nDear ${addressee},\n\nNamaskara. My name is ${student}, and I am currently pursuing my MBBS at ${college}.\n\nFor an upcoming college web-development project focused on strengthening local digital accessibility in Hubballi, I conducted a verification study of organizations across the city. ${business.name} (${business.locality}) stood out for its distinctive contribution: ${business.uniqueness}\n\nI noticed that while patients and local residents can find ${business.name} through directory listings or social channels, there is currently no dedicated official website that consolidates verified services, timings, directions, and educational guidance in one trustworthy place.\n\nWhat I am requesting:\n1. Your informal permission to feature ${business.name} as the subject of my academic website prototype.\n2. A brief 15-minute conversation (in person or by phone) to verify accurate service descriptions, timings, and any publicly sharable photographs—so zero clinical or operational details are ever assumed or invented.\n3. Clear commitment: This is a student academic initiative with zero fees or obligations. You are welcome to review the completed prototype and decide whether you would ever like to adopt or adapt it in the future.\n\nPlease let me know a convenient window to visit ${business.address} or speak briefly.\n\nWarm regards,\n${student}\nMBBS Student · ${college}`;
  }

  return `IN-PERSON VISIT GUIDE — ${business.name.toUpperCase()}\nLocation: ${business.address}\nBest Time to Visit: Mid-morning (10:30–11:30 AM) or late afternoon (4:30–5:30 PM), avoiding peak patient rush.\n\n1. OPENING (30 seconds)\n"Namaskara, I am ${student}, an MBBS student at ${college}. I am not here to sell anything—I am doing an academic college project building a modern website prototype for a respected local organization in Hubballi, and I wanted to ask 5 minutes with ${addressee}."\n\n2. SHOW, DON'T JUST TELL (1 minute)\nOpen a 2-screen tablet/laptop wireframe sketch showing how ${business.name}'s verified address, timings, and services (${business.servicesOffered.slice(0, 3).join(', ')}) look on mobile.\n\n3. CLEAR PERMISSION & ETHICS ASSURANCE (1 minute)\n"As a medical student, I want every detail—especially qualifications, clinical descriptions, and photographs—to be 100% accurate and approved by you. I will never publish anything live without your explicit consent, and there is no cost or commercial string attached."\n\n4. CONCRETE ASK\nRequest: (a) 10 minutes to verify exact timings and service list, (b) permission to photograph the exterior/reception (no patients visible), and (c) a WhatsApp/email contact to share the finished prototype link.`;
}

export function generateMarkdownReport(params: {
  businesses: BusinessRecord[];
  topTen: TopTenDossier[];
  topFiveRanked: RankedCandidate[];
  topFiveEvals: TopFiveEvaluation[];
  weights: ScoringWeights;
}): string {
  const { businesses, topTen, topFiveRanked, weights } = params;
  const byId = new Map(businesses.map((b) => [b.id, b]));
  const lines: string[] = [];

  lines.push('# Comprehensive Local Business Research — Hubballi, Karnataka');
  lines.push('');
  lines.push(
    '> Prepared for an MBBS student website development project. All 26 entities were verified via live web research; unavailable fields are explicitly marked.'
  );
  lines.push('');

  lines.push('## 1. Master Comparison Table (26 Verified Entities)');
  lines.push('');
  lines.push('| Business Name | Category | Location | What Makes It Unique | Website Status | Website Opportunity |');
  lines.push('|---|---|---|---|---|---|');
  for (const b of businesses) {
    lines.push(
      `| ${b.name} | ${b.category} | ${b.locality}, ${b.city} | ${b.uniqueness} | ${WEBSITE_STATUS_META[b.websiteStatus].shortLabel} | ${b.websiteOpportunity} |`
    );
  }
  lines.push('');

  lines.push('## 2. Top 10 Shortlisted Candidates');
  lines.push('');
  for (const d of topTen) {
    const b = byId.get(d.businessId);
    if (!b) continue;
    lines.push(`### ${d.rank}. ${b.name} (${b.locality}, ${b.city})`);
    lines.push(`- **Category:** ${b.group} — ${b.category}`);
    lines.push(`- **Address:** ${b.address}`);
    lines.push(`- **Owner / Founder:** ${b.ownerOrFounder}`);
    lines.push(`- **Contact:** Phone: ${b.phone} | Email: ${b.email}`);
    lines.push(`- **Website Status:** ${WEBSITE_STATUS_META[b.websiteStatus].fullLabel}`);
    lines.push(`- **Introduction:** ${d.introduction}`);
    lines.push(`- **Why Interesting:** ${d.whyInteresting}`);
    lines.push(`- **Differentiator:** ${d.differentiator}`);
    lines.push(`- **Why It Deserves a Website:** ${d.whyItDeservesWebsite}`);
    lines.push(`- **Proposed Pages:** ${d.proposedPagesAndFeatures.map((p) => p.page).join(', ')}`);
    lines.push(`- **Sources:** ${b.sources.map((s) => `[${s.label}](${s.url})`).join(' · ')}`);
    lines.push('');
  }

  lines.push('## 3. Top 5 Weighted Scoring Matrix');
  lines.push('');
  lines.push(
    `Weights: Digital Gap ${weights.digitalGap}% | Uniqueness ${weights.uniqueness}% | Web Potential ${weights.webPotential}% | Business Benefit ${weights.businessBenefit}% | MBBS Relevance ${weights.mbbsRelevance}% | Info Availability ${weights.infoAvailability}%`
  );
  lines.push('');
  lines.push('| Rank | Business | Gap | Unique | Web | Benefit | MBBS | Info | Weighted Score |');
  lines.push('|---:|---|---:|---:|---:|---:|---:|---:|---:|');
  for (const r of topFiveRanked) {
    const b = byId.get(r.businessId);
    if (!b) continue;
    lines.push(
      `| #${r.rank} | ${b.name} | ${r.scores.digitalGap} | ${r.scores.uniqueness} | ${r.scores.webPotential} | ${r.scores.businessBenefit} | ${r.scores.mbbsRelevance} | ${r.scores.infoAvailability} | **${r.weightedScore.toFixed(2)} / 100** |`
    );
  }
  lines.push('');
  lines.push('## 4. Final #1 Recommended Project');
  lines.push('');
  const winner = byId.get(topFiveRanked[0]?.businessId ?? '');
  if (winner) {
    lines.push(`**Recommended Business:** ${winner.name} (${winner.address})`);
    lines.push(`**Contact:** ${winner.phone}`);
    lines.push(`**Core Value Proposition:** ${winner.uniqueness}`);
  }

  return lines.join('\n');
}
