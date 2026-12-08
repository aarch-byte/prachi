export type IndustryGroup =
  | 'Healthcare and Medical'
  | 'Health-Tech and Medical Innovation'
  | 'Social Enterprises and NGOs'
  | 'Unique Creative and Manufacturing'
  | 'Other Innovative Local Businesses';

export type WebsiteStatusCode = 'A' | 'B' | 'C' | 'D' | 'E';

export type OpportunityLevel = 'Very High' | 'High' | 'Moderate' | 'Low';

export interface SourceReference {
  label: string;
  url: string;
}

export interface HealthcareEvaluation {
  medicalRelevance: string;
  patientEducationPotential: string;
  accessibilityAndAffordability: string;
  publicHealthImportance: string;
  proposedClinicalFeatures: string[];
}

export interface BusinessRecord {
  id: string;
  name: string;
  group: IndustryGroup;
  category: string;
  address: string;
  locality: string;
  city: 'Hubballi' | 'Dharwad';
  servicesOffered: string[];
  yearEstablished: string;
  ownerOrFounder: string;
  phone: string;
  email: string;
  googleBusinessSearchUrl: string;
  socialMediaLinks: { platform: string; label: string; url: string }[];
  officialWebsiteUrl: string | null;
  websiteStatus: WebsiteStatusCode;
  websiteAuditNotes: string;
  operatingEvidence: string;
  uniqueness: string;
  websiteOpportunity: OpportunityLevel;
  websiteOpportunitySummary: string;
  isTopTen: boolean;
  topTenRank?: number;
  isTopFive: boolean;
  sources: SourceReference[];
  healthcareEvaluation?: HealthcareEvaluation;
}

export interface TopTenDossier {
  businessId: string;
  rank: number;
  introduction: string;
  whyInteresting: string;
  differentiator: string;
  verifiedWebsiteAudit: string;
  whyItDeservesWebsite: string;
  verifiedFactsSummary: string[];
  proposedPagesAndFeatures: { page: string; purpose: string }[];
  developmentChallenges: string[];
}

export interface ScoringWeights {
  digitalGap: number; // default 25
  uniqueness: number; // default 20
  webPotential: number; // default 20
  businessBenefit: number; // default 15
  mbbsRelevance: number; // default 10
  infoAvailability: number; // default 10
}

export interface CriterionScores {
  digitalGap: number; // 0-10
  uniqueness: number; // 0-10
  webPotential: number; // 0-10
  businessBenefit: number; // 0-10
  mbbsRelevance: number; // 0-10
  infoAvailability: number; // 0-10
}

export interface TopFiveEvaluation {
  businessId: string;
  scores: CriterionScores;
  rationale: {
    digitalGap: string;
    uniqueness: string;
    webPotential: string;
    businessBenefit: string;
    mbbsRelevance: string;
    infoAvailability: string;
  };
}

export interface RankedCandidate {
  businessId: string;
  weightedScore: number;
  rank: number;
  scores: CriterionScores;
  breakdown: Record<keyof CriterionScores, number>;
}
