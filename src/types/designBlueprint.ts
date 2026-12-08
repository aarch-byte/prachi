export type RegionFilter = 'All' | 'UK' | 'Australia & NZ' | 'North America' | 'India';

export type SpecialtyFocus =
  | 'All'
  | 'Physio & MSK'
  | 'Hydrotherapy / Aquatic'
  | 'Spine & Chiropractic'
  | 'Sports Medicine';

export interface RubricScores {
  industryRelevance: number; // 25%
  visualDesign: number; // 20%
  uxUiQuality: number; // 20%
  architecture: number; // 15%
  functionality: number; // 10%
  projectSuitability: number; // 10%
}

export interface RubricWeights {
  industryRelevance: number;
  visualDesign: number;
  uxUiQuality: number;
  architecture: number;
  functionality: number;
  projectSuitability: number;
}

export interface ColorTokenSwatch {
  hex: string;
  role: string;
}

export interface InnerPageScreenshot {
  label: string;
  url: string;
  imagePath: string;
  takeaway: string;
}

export interface ReferenceSite {
  id: string;
  name: string;
  url: string;
  country: string;
  region: Exclude<RegionFilter, 'All'>;
  industry: string;
  specialty: Exclude<SpecialtyFocus, 'All'>;
  screenshotPath: string;
  innerScreenshots?: InnerPageScreenshot[];
  visualIdentity: string;
  homepageLayout: string;
  navigationStructure: string;
  navItems: string[];
  palette: ColorTokenSwatch[];
  typography: {
    headingFont: string;
    bodyFont: string;
    heroScale: string;
    notes: string;
  };
  heroDesign: string;
  contentArrangement: string;
  imageryStyle: string;
  buttonCtaDesign: string;
  footerStructure: string;
  mobileResponsiveness: string;
  animationsInteractions: string;
  overallUxUi: string;
  architectureAudit: {
    homepage: string;
    aboutAndTeam: string;
    servicesAndDetail: string;
    bookingAndContact: string;
    supportingPages: string;
  };
  scores: RubricScores;
  isTopFive: boolean;
  isPrimaryInspiration?: boolean;
  rankingRationale?: string;
}

export interface ComponentInspirationPick {
  component: string;
  referenceSiteId: string;
  referenceSiteName: string;
  referenceUrl: string;
  adoptedPattern: string;
  sanmatiAdaptation: string;
}

export interface SanmatiColorSpec {
  name: string;
  token: string;
  hex: string;
  usage: string;
  contrastNote: string;
}

export interface SanmatiTypeScale {
  level: string;
  font: string;
  desktopSize: string;
  mobileSize: string;
  weight: string;
  lineHeight: string;
  sample: string;
}

export interface SitemapNode {
  id: string;
  title: string;
  path: string;
  purpose: string;
  priority: 'Core' | 'Specialty' | 'Trust & Support';
  children?: { title: string; path: string; note: string }[];
}

export interface WireframeBlock {
  order: number;
  id: string;
  sectionName: string;
  layoutPattern: string;
  objective: string;
  elements: string[];
  primaryCta?: string;
  inspirationSource: string;
  wireframePreviewType:
    | 'header'
    | 'hero'
    | 'trust-strip'
    | 'services-grid'
    | 'hydro-spotlight'
    | 'conditions-matrix'
    | 'doctor-profile'
    | 'video-library'
    | 'testimonials'
    | 'location-cta'
    | 'footer';
}

export interface InnerPageBlueprint {
  id: string;
  pageTitle: string;
  route: string;
  primaryGoal: string;
  layoutArchitecture: string;
  sections: {
    heading: string;
    contentHierarchy: string;
    keyComponents: string[];
  }[];
  interPageLinks: string[];
  inspirationRef: string;
}

export interface InteractionSpec {
  category: 'Navigation' | 'Micro-Interactions' | 'Forms & Booking' | 'Accessibility' | 'Responsive';
  title: string;
  behavior: string;
  implementationNote: string;
}

export interface BreakpointStrategy {
  device: 'Desktop' | 'Tablet' | 'Mobile';
  viewportRange: string;
  gridSystem: string;
  navigationBehavior: string;
  typographyAdjustment: string;
  conversionFocus: string;
}

export type TechCategory =
  | 'HTML & CSS Only'
  | 'Client-Side JavaScript'
  | 'Frontend Prototype Demo'
  | 'Backend-Dependent';

export interface TechRecommendation {
  feature: string;
  category: TechCategory;
  complexity: 'Low' | 'Medium' | 'High';
  studentBuildAdvice: string;
  productionUpgradePath: string;
}
