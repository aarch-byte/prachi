import type {
  BreakpointStrategy,
  InnerPageBlueprint,
  InteractionSpec,
  SanmatiColorSpec,
  SanmatiTypeScale,
  SitemapNode,
  TechRecommendation,
  WireframeBlock,
} from '../types/designBlueprint';

export const SANMATI_LOCKED_PROFILE = {
  businessName: 'Sanmati Physiotherapy Clinic',
  leadClinician: 'Dr. Harsha Bharatraj Yalgi',
  qualifications: 'BPT, MHM',
  address: 'Plot No. 9, Shanti Nagar, Keshwapur, Hubballi, Karnataka 580023',
  phone: '+91 98447 64551',
  established: 'Circa 2015 (10+ Years in Hubballi)',
  reputation: '4.7–4.8★ across 200+ patient reviews (Justdial)',
  digitalStatus: 'Category B — Social Media Only (YouTube @SanmatiPhysiotherapyClinic & Facebook; no official website)',
  coreServices: [
    'Advanced Physiotherapy & Musculoskeletal Rehabilitation',
    'Indoor Aqua Therapy / Hydrotherapy Pool Sessions',
    'Chiropractic Adjustments & Spinal Mobilization',
    'Acupuncture & Electrotherapy',
    'Spine & Joint Rehab (Back Pain, Cervical Disc Bulge, Knee OA, Frozen Shoulder)',
    'Therapeutic Diet & Recovery Nutrition Planning',
  ],
};

export const SANMATI_COLOR_SYSTEM: SanmatiColorSpec[] = [
  {
    name: 'Clinical Deep Forest',
    token: '--color-brand-primary',
    hex: '#14532D',
    usage: 'Primary CTAs, active navigation indicators, doctor credentials, and key clinical trust accents.',
    contrastNote: 'AAA contrast (9.4:1) on #FFFFFF and #FBF9F5 — signals calm clinical authority without cold hospital clichés.',
  },
  {
    name: 'Hydrotherapy Aqua Teal',
    token: '--color-brand-aqua',
    hex: '#0D7490',
    usage: 'Indoor Aqua Therapy spotlight band, hydrotherapy icons, water-rehab diagrams, and secondary specialty links.',
    contrastNote: 'AA+ contrast (5.3:1) on white — visually differentiates Sanmati’s rare indoor pool capability.',
  },
  {
    name: 'Warm Paper Canvas',
    token: '--color-surface-canvas',
    hex: '#FBF9F5',
    usage: 'Primary page background replacing harsh sterile white to reduce eye strain for senior patients.',
    contrastNote: 'Soft daylight reflectance pairing seamlessly with pure white elevated cards.',
  },
  {
    name: 'Crisp Clinical White',
    token: '--color-surface-card',
    hex: '#FFFFFF',
    usage: 'Service cards, sticky booking sidebar, doctor profile panels, and enquiry forms.',
    contrastNote: 'Clean separation against #FBF9F5 using 1px #E6E1D8 hairline borders.',
  },
  {
    name: 'Calm Sage Tint',
    token: '--color-surface-sage',
    hex: '#EEF4F0',
    usage: 'Alternating editorial section bands, hydrotherapy preparation checklists, and testimonial surfaces (inspired by Bodyset’s #E3EEEC).',
    contrastNote: 'Supports #14532D and #1C1917 ink cleanly at > 8.5:1 contrast.',
  },
  {
    name: 'Deep Slate Ink',
    token: '--color-ink-primary',
    hex: '#1C1917',
    usage: 'Display headlines (H1–H3) and primary high-emphasis copy.',
    contrastNote: '16.5:1 contrast on #FBF9F5; softer and warmer than pure #000000.',
  },
  {
    name: 'Muted Clinical Slate',
    token: '--color-ink-secondary',
    hex: '#57534E',
    usage: 'Body paragraphs, medical explanations, metadata labels, and form helper text.',
    contrastNote: '7.1:1 AAA contrast on light surfaces for effortless reading.',
  },
  {
    name: 'Warm Sandstone Rule',
    token: '--color-border-hairline',
    hex: '#E6E1D8',
    usage: '1px structural card borders, table dividers, and form field outlines.',
    contrastNote: 'Subtle architectural structure without heavy drop shadows.',
  },
];

export const SANMATI_TYPE_SCALE: SanmatiTypeScale[] = [
  {
    level: 'Display H1 (Hero)',
    font: 'Fraunces (Editorial Serif)',
    desktopSize: '56px / 3.5rem',
    mobileSize: '34px / 2.125rem',
    weight: '500 (Medium + Italic emphasis)',
    lineHeight: '1.08',
    sample: 'Evidence-led physiotherapy & indoor aqua therapy in Hubballi.',
  },
  {
    level: 'Section H2',
    font: 'Fraunces (Editorial Serif)',
    desktopSize: '36px / 2.25rem',
    mobileSize: '26px / 1.625rem',
    weight: '500 (Medium)',
    lineHeight: '1.16',
    sample: 'Specialized non-surgical spine, joint & aquatic rehabilitation',
  },
  {
    level: 'Card & Module H3',
    font: 'Plus Jakarta Sans',
    desktopSize: '20px / 1.25rem',
    mobileSize: '18px / 1.125rem',
    weight: '600 (SemiBold)',
    lineHeight: '1.3',
    sample: 'Indoor Aqua Therapy & Hydrotherapy Pool',
  },
  {
    level: 'Lead Intro Paragraph',
    font: 'Plus Jakarta Sans',
    desktopSize: '18px / 1.125rem',
    mobileSize: '16px / 1rem',
    weight: '400 (Regular)',
    lineHeight: '1.6',
    sample: 'Led by Dr. Harsha Bharatraj Yalgi (BPT, MHM) with 10+ years of hands-on musculoskeletal care in Keshwapur.',
  },
  {
    level: 'Body Copy',
    font: 'Plus Jakarta Sans',
    desktopSize: '16px / 1rem',
    mobileSize: '15px / 0.9375rem',
    weight: '400 (Regular)',
    lineHeight: '1.65',
    sample: 'Warm water buoyancy offloads up to 70% of joint stress, allowing safer mobilization for knee arthritis and post-operative recovery.',
  },
  {
    level: 'Clinical Metadata & Numbers',
    font: 'IBM Plex Mono',
    desktopSize: '12px / 0.75rem',
    mobileSize: '11px / 0.6875rem',
    weight: '500 (Tabular Numerals)',
    lineHeight: '1.4',
    sample: '4.8★ (200+ REVIEWS) · EST. 2015 · +91 98447 64551',
  },
];

export const SANMATI_COMPONENT_RULES = {
  buttons: [
    {
      variant: 'Primary Conversion CTA',
      spec: 'Background #14532D, Text #FFFFFF, Padding 12px 24px, Radius 8px, Plus Jakarta Sans 15px SemiBold. Hover darkens to #0F3F22 with 150ms transition.',
      useCase: 'Book Appointment, Request Callback, Submit Enquiry.',
    },
    {
      variant: 'Aqua Specialty CTA',
      spec: 'Background #0D7490, Text #FFFFFF, Padding 12px 22px, Radius 8px. Used exclusively inside Indoor Aqua Therapy sections.',
      useCase: 'Explore Hydrotherapy Pool, Book Pool Assessment.',
    },
    {
      variant: 'Secondary Utility / Phone Button',
      spec: 'Background #FFFFFF, 1px solid #D6D1C7, Text #1C1917, Padding 11px 20px, Radius 8px. Hover adds #F5F2EB fill.',
      useCase: 'Call +91 98447 64551, WhatsApp Enquiry, View Directions.',
    },
  ],
  spacingAndGrid: [
    'Max container width: 1240px centered with 24px desktop / 16px mobile horizontal gutters.',
    'Section vertical rhythm: 88px–104px on desktop, 56px–64px on mobile for calm clinical breathing room.',
    '12-column responsive CSS Grid (3-column service cards on desktop, 2-column on tablet, 1-column on mobile).',
    'Flat card discipline: 1px solid #E6E1D8 border, 12px radius, subtle 0 2px 10px rgba(28,25,23,0.04) elevation on hover only—zero nested cards or heavy drop shadows.',
  ],
  imageryAndIcons: [
    'Icons: Lucide crisp 1.5px stroke monochrome icons (#14532D or #0D7490) — never glossy 3D clipart or inconsistent emoji stacks.',
    'Photography: Real, well-lit photographs of Sanmati’s Keshwapur indoor hydrotherapy pool, Dr. Harsha Yalgi conducting manual therapy, and calm treatment bays.',
    'Aspect ratios: 16:10 for hero and hydrotherapy spotlight banners; 4:3 for service cards; 3:4 portrait for Dr. Harsha Yalgi’s bio frame.',
  ],
};

export const SANMATI_SITEMAP: SitemapNode[] = [
  {
    id: 'home',
    title: 'Home',
    path: '/',
    purpose: 'First-impression clinical authority, flagship Indoor Aqua Therapy highlight, condition entry points, doctor credibility, and instant booking.',
    priority: 'Core',
  },
  {
    id: 'about',
    title: 'About & Dr. Harsha Yalgi',
    path: '/about',
    purpose: 'Clinic story since 2015, Dr. Harsha Bharatraj Yalgi (BPT, MHM) credentials, patient-first philosophy, and Keshwapur facility tour.',
    priority: 'Core',
  },
  {
    id: 'services',
    title: 'Services Hub',
    path: '/services',
    purpose: 'Structured directory of all 6 core clinical modalities with clear descriptions and 1-click drilldown.',
    priority: 'Core',
    children: [
      { title: 'Indoor Aqua Therapy / Hydrotherapy', path: '/services/aqua-therapy', note: 'Flagship differentiator page' },
      { title: 'Musculoskeletal Physiotherapy', path: '/services/physiotherapy', note: 'Manual therapy & exercise rehab' },
      { title: 'Chiropractic & Spinal Mobilization', path: '/services/chiropractic', note: 'Non-surgical alignment & relief' },
      { title: 'Acupuncture & Electrotherapy', path: '/services/acupuncture-electrotherapy', note: 'Pain modulation modalities' },
      { title: 'Therapeutic Diet Planning', path: '/services/therapeutic-diet', note: 'Anti-inflammatory & weight-offload nutrition' },
    ],
  },
  {
    id: 'conditions',
    title: 'Conditions We Treat',
    path: '/conditions',
    purpose: 'Patient-friendly symptom hub (Lower Back Pain & Sciatica, Cervical Disc Bulge, Knee Osteoarthritis, Frozen Shoulder, Post-Surgical Rehab).',
    priority: 'Specialty',
    children: [
      { title: 'Back Pain, Slip Disc & Sciatica', path: '/conditions/back-pain-sciatica', note: 'High local search intent' },
      { title: 'Neck Pain & Cervical Spondylosis', path: '/conditions/cervical-neck-pain', note: 'Desk-worker & posture care' },
      { title: 'Knee Osteoarthritis & Post-TKR', path: '/conditions/knee-osteoarthritis', note: 'Cross-links to Aqua Therapy' },
      { title: 'Frozen Shoulder & Rotator Cuff', path: '/conditions/frozen-shoulder', note: 'Mobilization protocol guide' },
    ],
  },
  {
    id: 'videos',
    title: 'Rehab Video Library & Gallery',
    path: '/videos-gallery',
    purpose: 'Curated embeds from @SanmatiPhysiotherapyClinic YouTube channel paired with real Keshwapur clinic & pool facility photos.',
    priority: 'Trust & Support',
  },
  {
    id: 'faqs',
    title: 'Patient Guide & FAQs',
    path: '/faqs',
    purpose: 'First-visit preparation, what to bring for Aqua Therapy, session durations, doctor referrals, and senior accessibility answers.',
    priority: 'Trust & Support',
  },
  {
    id: 'contact',
    title: 'Contact & Book Appointment',
    path: '/contact',
    purpose: 'Appointment request form, Keshwapur Google Map embed, clinic timings, +91 98447 64551 click-to-call, and WhatsApp enquiry.',
    priority: 'Core',
  },
];

export const HOMEPAGE_WIREFRAME_BLOCKS: WireframeBlock[] = [
  {
    order: 1,
    id: 'wf-header',
    sectionName: 'Sticky Clinical Navigation Header',
    layoutPattern: '3-Zone Horizontal Bar (72px Desktop / 60px Mobile)',
    objective: 'Zero-clutter orientation with immediate click-to-call and appointment access.',
    elements: [
      'Left: Sanmati Physiotherapy Clinic refined wordmark + Keshwapur subtitle',
      'Center: 5 single-line links — Services, Aqua Therapy, Conditions, About, Videos & FAQs',
      'Right: Direct phone link (+91 98447 64551) + Primary #14532D "Book Visit" button',
    ],
    primaryCta: 'Book Visit',
    inspirationSource: 'Bodyset + West 1 Health',
    wireframePreviewType: 'header',
  },
  {
    order: 2,
    id: 'wf-hero',
    sectionName: 'Split Editorial Hero Section',
    layoutPattern: '60/40 Asymmetric Grid (Desktop) / Stacked (Mobile)',
    objective: 'Communicate clinical credibility and Sanmati’s rare Indoor Aqua Therapy advantage within 3 seconds.',
    elements: [
      'Micro-label: KESHWAPUR, HUBBALLI · EST. 2015',
      'Fraunces Display H1: "Evidence-led physiotherapy & indoor aqua therapy for lasting mobility."',
      'Subcopy introducing Dr. Harsha Yalgi (BPT, MHM) & non-surgical spine/joint care',
      'Dual CTAs: Primary "Book an Assessment" + Secondary "Explore Aqua Therapy"',
      'Right visual frame: Authentic high-res clinic/hydrotherapy pool photograph (16:10)',
    ],
    primaryCta: 'Book an Assessment',
    inspirationSource: 'Bodyset + Physiotattva',
    wireframePreviewType: 'hero',
  },
  {
    order: 3,
    id: 'wf-trust',
    sectionName: 'Verified Clinical Trust Strip',
    layoutPattern: '4-Column Hairline Ledger Strip (Tabular Numerals)',
    objective: 'Anchor immediate medical confidence with real, verifiable local proof.',
    elements: [
      '10+ Years — Serving Hubballi–Dharwad since ~2015',
      '4.8 / 5.0 — Rated across 200+ patient reviews',
      'Indoor Pool — Dedicated supervised Aqua Therapy facility',
      'BPT, MHM — Led by Dr. Harsha Bharatraj Yalgi',
    ],
    inspirationSource: 'Complete Physio',
    wireframePreviewType: 'trust-strip',
  },
  {
    order: 4,
    id: 'wf-services',
    sectionName: 'Core Therapies & Clinical Modalities Grid',
    layoutPattern: '3x2 Structured Service Grid on #FBF9F5 Canvas',
    objective: 'Present all 6 verified services cleanly with direct paths to individual detail pages.',
    elements: [
      '6 flat #FFFFFF cards with 1px #E6E1D8 border & 1.5px Lucide icon',
      'Cards: Physiotherapy, Indoor Aqua Therapy, Chiropractic, Acupuncture & Electrotherapy, Spine/Joint Rehab, Therapeutic Diet',
      'Each card holds 1 crisp title, 2-line patient-friendly benefit, and "Learn more ->" link',
    ],
    primaryCta: 'View All Services',
    inspirationSource: 'Bodyset Services + West 1 Health',
    wireframePreviewType: 'services-grid',
  },
  {
    order: 5,
    id: 'wf-hydro',
    sectionName: 'Signature Indoor Aqua Therapy Spotlight',
    layoutPattern: 'Full-Width #EEF4F0 Sage/Aqua Feature Split (50/50)',
    objective: 'Spotlight Sanmati’s rarest Hubballi differentiator so arthritis, spine, and post-op patients immediately understand aquatic rehab.',
    elements: [
      'Left: Dedicated indoor pool photography with supervised water-exercise visual',
      'Right: Aqua Teal (#0D7490) kicker + H2 "Why Hydrotherapy Accelerates Joint Recovery"',
      '3 concise clinical benefits: Joint Buoyancy Relief, Safe Mobility Training, Guided 1-on-1 Supervision',
      'Aqua CTA: "Explore Indoor Aqua Therapy ->" linking to /services/aqua-therapy',
    ],
    primaryCta: 'Explore Indoor Aqua Therapy',
    inspirationSource: 'Sportsmed Hydrotherapy + Hydro at Waverley',
    wireframePreviewType: 'hydro-spotlight',
  },
  {
    order: 6,
    id: 'wf-conditions',
    sectionName: 'Conditions We Treat — Interactive Symptom Finder',
    layoutPattern: 'Filterable 2-Column Clinical Matrix (Body Region Tabs)',
    objective: 'Help non-medical patients navigate by where it hurts rather than medical jargon.',
    elements: [
      'Clean horizontal tabs: Spine & Back | Neck & Shoulder | Knee & Hip | Post-Surgical',
      'Lists plain-language symptoms, recommended Sanmati therapies, and direct link to condition guide',
    ],
    inspirationSource: 'ReLiva + Complete Physio',
    wireframePreviewType: 'conditions-matrix',
  },
  {
    order: 7,
    id: 'wf-doctor',
    sectionName: 'Meet Dr. Harsha Bharatraj Yalgi',
    layoutPattern: '40/60 Portrait + Clinical Ethos Split',
    objective: 'Build personal doctor-patient rapport essential in Indian healthcare decision-making.',
    elements: [
      'Left: 3:4 warm clinical portrait frame with subtle caption',
      'Right: Qualifications (BPT, MHM), 10+ years Keshwapur practice philosophy, 3-step assessment approach (Diagnose -> Treat -> Sustain)',
      'Link to full /about page + referring doctor coordination note',
    ],
    primaryCta: 'Read Full Clinician Profile',
    inspirationSource: 'Fowler Kennedy + The Stone Clinic',
    wireframePreviewType: 'doctor-profile',
  },
  {
    order: 8,
    id: 'wf-videos',
    sectionName: 'Rehab Video Library Preview (YouTube Integration)',
    layoutPattern: '3-Card Video Thumbnail Strip with Category Filter',
    objective: 'Leverage Dr. Harsha Yalgi’s active @SanmatiPhysiotherapyClinic YouTube education directly on the site.',
    elements: [
      '3 curated video cards (e.g., Lower Back Mobility, Cervical Posture Reset, Aqua Therapy Overview)',
      'Click-to-play lightweight facade embed (preserves fast Core Web Vitals)',
      'Link to complete /videos-gallery page',
    ],
    primaryCta: 'Browse All Exercise Videos',
    inspirationSource: 'The Stone Clinic',
    wireframePreviewType: 'video-library',
  },
  {
    order: 9,
    id: 'wf-testimonials',
    sectionName: 'Patient Recovery Stories & Verified Reviews',
    layoutPattern: '3-Column Editorial Quote Grid + 4.8★ Summary Header',
    objective: 'Reinforce local Hubballi trust through realistic recovery outcomes (back pain, knee mobility, post-op rehab).',
    elements: [
      'Aggregate summary: 4.8★ rating across 200+ local clinic reviews',
      '3 clean quote cards listing condition treated, recovery milestone, and neighborhood context (Keshwapur / Vidyanagar / Dharwad)',
    ],
    inspirationSource: 'Complete Physio + ReLiva',
    wireframePreviewType: 'testimonials',
  },
  {
    order: 10,
    id: 'wf-contact',
    sectionName: 'Keshwapur Clinic Location & Quick Appointment Band',
    layoutPattern: '50/50 Split — Clinic Info & Map + Quick Callback Form',
    objective: 'Convert ready visitors right on the homepage without forcing an extra page load.',
    elements: [
      'Left: Plot No. 9, Shanti Nagar, Keshwapur, Hubballi 580023 · Clinic Timings · Click-to-Call +91 98447 64551 · WhatsApp CTA · Google Map preview',
      'Right: Compact 4-field Callback Request form (Name, +91 Phone, Primary Concern dropdown, Preferred Time)',
    ],
    primaryCta: 'Request Appointment Callback',
    inspirationSource: 'Physiotattva Contact',
    wireframePreviewType: 'location-cta',
  },
  {
    order: 11,
    id: 'wf-footer',
    sectionName: 'Structured Clinical Footer',
    layoutPattern: '4-Column Deep Charcoal/Forest Footer (#14261C)',
    objective: 'Clear secondary navigation, verified contact details, social links, and medical disclaimer.',
    elements: [
      'Col 1: Brand lockup, Dr. Harsha Yalgi (BPT, MHM), Keshwapur address & phone',
      'Col 2: Therapies (Aqua Therapy, Physiotherapy, Chiropractic, Acupuncture, Diet)',
      'Col 3: Patient Resources (Conditions, Video Library, FAQs, Book Visit)',
      'Col 4: Clinic Hours, YouTube & Facebook links, plus educational medical disclaimer',
    ],
    inspirationSource: 'Bodyset + Complete Physio',
    wireframePreviewType: 'footer',
  },
];

export const INNER_PAGE_BLUEPRINTS: InnerPageBlueprint[] = [
  {
    id: 'aqua-therapy',
    pageTitle: 'Indoor Aqua Therapy / Hydrotherapy (Flagship Service)',
    route: '/services/aqua-therapy',
    primaryGoal: 'Educate patients on warm-water rehabilitation, dispel swimming fears, and drive initial pool assessments.',
    layoutArchitecture: 'Full-width Aqua Hero -> 8-col Clinical Content + 4-col Sticky Booking Sidebar -> Pool Photo Strip -> Aqua FAQs',
    sections: [
      {
        heading: '1. Aquatic Hero & Breadcrumb',
        contentHierarchy: 'Home > Services > Indoor Aqua Therapy | Fraunces H1 + 2-line buoyancy summary + Book Pool Assessment CTA.',
        keyComponents: ['Breadcrumb trail', 'Real indoor pool hero image', 'Aqua Teal (#0D7490) primary CTA'],
      },
      {
        heading: '2. Who Benefits & How It Works (Main 8-Column Body)',
        contentHierarchy: 'Structured breakdown for Knee Osteoarthritis, Post-Joint Replacement, Lumbar Disc Bulge, Neurological Balance, and Obesity-related joint pain.',
        keyComponents: ['Clinical benefit checklist', '3-step session journey (Assessment -> Supervised Pool Plan -> Progression)', 'Sticky right sidebar with +91 call & slot request'],
      },
      {
        heading: '3. Indoor Pool Gallery & First-Visit Checklist',
        contentHierarchy: '4-photo real facility strip + "What to bring & non-swimmer reassurance" box.',
        keyComponents: ['4-column lightbox gallery', 'What-to-bring checklist (swimwear, towel, grip footwear)', 'Accordion Aqua FAQs'],
      },
    ],
    interPageLinks: ['Links to Knee Osteoarthritis Guide', 'Links to Back Pain Guide', 'Links to Book Appointment (/contact)'],
    inspirationRef: 'Sportsmed (/our-services/hydrotherapy/) + Sydney Sports Physio + Hydro at Waverley',
  },
  {
    id: 'services-detail',
    pageTitle: 'Services Hub & Individual Modality Detail Page',
    route: '/services & /services/:slug',
    primaryGoal: 'Allow patients to compare all 6 therapies and inspect exact clinical methods (Physiotherapy, Chiropractic, Acupuncture, Diet).',
    layoutArchitecture: 'Left Sticky "All Services" Switcher (3-col) + Clinical Detail Column (6-col) + Compact Booking Card (3-col)',
    sections: [
      {
        heading: '1. Editorial 50/50 Intro Banner',
        contentHierarchy: 'Short empathetic intro explaining holistic non-surgical care before listing the 6 modalities.',
        keyComponents: ['Fraunces display title', 'Authentic treatment room photo', 'Quick jump links'],
      },
      {
        heading: '2. Modality Switcher & Treatment Protocol',
        contentHierarchy: 'Sticky left menu listing all 6 therapies; main column covers What It Treats, What Happens in a Session, Expected Timeline, and Safety.',
        keyComponents: ['Left sticky service menu (West 1 Health pattern)', 'Structured session breakdown', 'Condition cross-links'],
      },
      {
        heading: '3. Modality-Specific FAQ & CTA Banner',
        contentHierarchy: '3–5 targeted questions (e.g., "Is chiropractic adjustment painful?") followed by direct callback button.',
        keyComponents: ['Accessible native accordion', 'Direct WhatsApp & Call CTA'],
      },
    ],
    interPageLinks: ['Cross-links between all 6 services', 'Links to Dr. Harsha Yalgi (/about)', 'Links to /contact'],
    inspirationRef: 'Bodyset (/service/) + West 1 Health (/service/physiotherapy-harley-street)',
  },
  {
    id: 'conditions',
    pageTitle: 'Conditions We Treat & Condition Detail Guides',
    route: '/conditions & /conditions/:slug',
    primaryGoal: 'Capture local symptom searches (back pain, slip disc, knee arthritis, frozen shoulder) and guide patients to the right therapy.',
    layoutArchitecture: 'Filterable Body-Area Index -> Detail Page with Sticky Right Booking Sidebar & Expandable Article TOC',
    sections: [
      {
        heading: '1. Symptom & Body-Region Filter Bar',
        contentHierarchy: 'Filterable cards across Spine, Neck & Shoulder, Knee & Hip, and Post-Operative recovery.',
        keyComponents: ['Client-side region filter tabs', 'Plain-language symptom tags', 'Recommended treatment preview'],
      },
      {
        heading: '2. Patient-Friendly Condition Breakdown',
        contentHierarchy: 'Clear sections: Common Symptoms, Root Causes, When to See a Physiotherapist, How Sanmati Treats It (linking to Aqua Therapy/Manual Rehab).',
        keyComponents: ['Expandable "In This Guide" index', 'Red-flag safety note (when to seek urgent care)', 'Sticky right Appointment Card'],
      },
    ],
    interPageLinks: ['Links to matching Service pages', 'Embeds related YouTube rehab video', 'Sticky link to /contact'],
    inspirationRef: 'Complete Physio (/back-pain/) + ReLiva',
  },
  {
    id: 'about-team',
    pageTitle: 'About Clinic & Dr. Harsha Bharatraj Yalgi Profile',
    route: '/about',
    primaryGoal: 'Establish warm, trustworthy medical authority for Dr. Harsha Yalgi (BPT, MHM) and Sanmati’s 10+ years in Keshwapur.',
    layoutArchitecture: 'Hero Story Split -> Doctor Credentials & Philosophy -> 3-Step Clinical Process -> Keshwapur Facility Highlights',
    sections: [
      {
        heading: '1. Lead Clinician Bio & Credentials',
        contentHierarchy: 'Portrait of Dr. Harsha Bharatraj Yalgi, BPT, MHM qualifications, clinical experience since ~2015, and areas of specialization.',
        keyComponents: ['3:4 portrait frame', 'Structured qualification ledger', 'Doctor’s personal care note'],
      },
      {
        heading: '2. The Sanmati 3-Step Recovery Method',
        contentHierarchy: 'Step 01: Root-Cause Assessment -> Step 02: Personalized Manual / Aqua / Chiropractic Plan -> Step 03: Home Exercise & Diet Sustainment.',
        keyComponents: ['3-column numbered process grid', 'Keshwapur hygiene & safety standards'],
      },
      {
        heading: '3. For Referring Doctors & Families',
        contentHierarchy: 'Clear note welcoming orthopaedic/neurology post-op referrals with progress reporting.',
        keyComponents: ['Direct doctor coordination phone/email', 'Clinic photo strip'],
      },
    ],
    interPageLinks: ['Links to Services Hub', 'Links to Rehab Video Library', 'Links to Book Visit'],
    inspirationRef: 'Bodyset Clinicians + Fowler Kennedy + Modern Physiotherapy',
  },
  {
    id: 'videos-gallery',
    pageTitle: 'Rehab Video Library & Facility Gallery',
    route: '/videos-gallery',
    primaryGoal: 'Surface Dr. Harsha Yalgi’s @SanmatiPhysiotherapyClinic YouTube videos and real facility photos to build pre-visit familiarity.',
    layoutArchitecture: 'Category Filter Tabs -> 3-Column YouTube Facade Grid + Dedicated Clinic & Pool Photo Gallery with Lightbox',
    sections: [
      {
        heading: '1. Categorized Rehab Video Hub',
        contentHierarchy: 'Filterable videos (Back & Spine, Neck & Posture, Knee & Mobility, Aqua Therapy Demos) using fast click-to-load YouTube embeds.',
        keyComponents: ['Category filter buttons', 'Lightweight YouTube thumbnail facades', 'Educational safety disclaimer'],
      },
      {
        heading: '2. Clinic & Hydrotherapy Pool Gallery',
        contentHierarchy: 'Verified photos of reception, manual therapy bays, electrotherapy unit, and indoor aquatic pool.',
        keyComponents: ['Filterable photo grid', 'Keyboard-accessible lightbox viewer'],
      },
    ],
    interPageLinks: ['Each video links to its related Condition & Service page', 'CTA to book personalized assessment'],
    inspirationRef: 'The Stone Clinic + Sydney Sports Physio',
  },
  {
    id: 'contact-booking',
    pageTitle: 'Contact Us & Appointment Enquiry',
    route: '/contact',
    primaryGoal: 'Make booking, calling, WhatsApp messaging, and finding Plot No. 9, Shanti Nagar, Keshwapur completely effortless.',
    layoutArchitecture: '2-Column Asymmetric Split: Left Clinic Logistics & Interactive Map | Right +91 Appointment Request Form',
    sections: [
      {
        heading: '1. Direct Contact & Landmark Logistics (Left Column)',
        contentHierarchy: 'Full address (Plot No. 9, Shanti Nagar, Keshwapur, Hubballi 580023), clinic timings, one-tap +91 98447 64551 phone button, and pre-filled WhatsApp enquiry button.',
        keyComponents: ['Structured contact card', 'Click-to-call tel: link', 'Pre-filled WhatsApp wa.me link', 'Embedded Google Map + Open in Maps button'],
      },
      {
        heading: '2. Low-Friction Appointment Enquiry Form (Right Column)',
        contentHierarchy: 'Full Name, +91 Mobile Number, Service/Condition selector (including Aqua Therapy), Preferred Day & Slot (Morning/Evening), optional note.',
        keyComponents: ['Accessible labeled inputs with inline validation', 'Clear confirmation state showing expected callback window', 'Zero account-creation friction'],
      },
    ],
    interPageLinks: ['Links to First-Visit FAQs (/faqs)', 'Links to Indoor Aqua Therapy checklist'],
    inspirationRef: 'Physiotattva (/contact-us) + ReLiva',
  },
];

export const INTERACTION_AND_UX_SPECS: InteractionSpec[] = [
  {
    category: 'Navigation',
    title: 'Single-Line Sticky Header with Mobile Action Bar',
    behavior:
      'Desktop maintains a calm 72px sticky header (5 links + phone + Book Visit). Mobile collapses nav into a slide-out drawer while docking a slim 56px bottom bar with two thumb-friendly actions: Call Clinic and WhatsApp / Book.',
    implementationNote: 'CSS position: sticky + React drawer state with focus trap and Escape key dismissal.',
  },
  {
    category: 'Micro-Interactions',
    title: 'Restrained Clinical Hover & Transition Discipline',
    behavior:
      'Subtle 150ms–200ms border-color darkening (#E6E1D8 -> #14532D), gentle 2px arrow translation on links, and crisp focus rings—strictly avoiding bouncy/gimmicky scroll-jacking that disorients older or dizzy patients.',
    implementationNote: 'Honors prefers-reduced-motion: reduce across all CSS transitions.',
  },
  {
    category: 'Forms & Booking',
    title: 'Instant Client-Side Validation & WhatsApp Handoff',
    behavior:
      'Validates Indian 10-digit mobile numbers (+91), required patient name, and selected therapy inline. Offers an instant "Send Details via WhatsApp" option alongside standard callback submission so the clinic receives requests even before a full backend CMS is live.',
    implementationNote: 'Constructs a clean URL-encoded wa.me/919844764551?text=... payload with patient concern and preferred slot.',
  },
  {
    category: 'Micro-Interactions',
    title: 'Interactive Condition Filter & FAQ Accordions',
    behavior:
      'Patients filter conditions by body area (Spine, Neck, Knee, Post-Op) with zero page reloads, and expand FAQ answers via smooth, keyboard-navigable accordions.',
    implementationNote: 'Native <details>/<summary> or ARIA aria-expanded buttons for full screen-reader support.',
  },
  {
    category: 'Accessibility',
    title: 'Senior-Friendly Clinical Readability (WCAG 2.1 AA+)',
    behavior:
      'Minimum 16px body text, ≥ 4.5:1 text contrast (9.4:1 on primary forest buttons), minimum 44x44px touch targets on mobile, visible keyboard focus outlines, and meaningful alt text on all clinical photography.',
    implementationNote: 'Semantic landmarks (<header>, <nav>, <main>, <footer>), single H1 per page, and explicit <label htmlFor> pairings.',
  },
  {
    category: 'Responsive',
    title: 'Lazy-Loaded YouTube Facades & Optimized Photography',
    behavior:
      'Rehab videos render lightweight static thumbnails with a play button and only inject the YouTube iframe on user click—cutting initial mobile data usage for Hubballi 4G users by > 1.5 MB.',
    implementationNote: 'loading="lazy" on below-the-fold images + responsive srcset WebP/JPEG variants.',
  },
];

export const RESPONSIVE_BREAKPOINTS: BreakpointStrategy[] = [
  {
    device: 'Desktop',
    viewportRange: '≥ 1024px (1240px max container)',
    gridSystem: '12-column CSS Grid · 3-col Service Cards · 60/40 Hero · 8/4 Inner Detail + Sticky Sidebar',
    navigationBehavior: 'Full 3-zone sticky top bar (Logo | 5 single-line links | +91 Phone + Book Visit CTA).',
    typographyAdjustment: 'Fraunces H1 56px, H2 36px, Body 16px, generous 88px–104px section spacing.',
    conversionFocus: 'Dual hero CTAs, sticky sidebar booking card on inner pages, and inline footer callback band.',
  },
  {
    device: 'Tablet',
    viewportRange: '640px – 1023px',
    gridSystem: '8-column CSS Grid · 2-col Service Cards · 50/50 Aqua Spotlight · Stacked Inner Sidebar below intro',
    navigationBehavior: 'Compact header showing Logo, Book Visit button, and clean hamburger drawer for 5 links.',
    typographyAdjustment: 'Fraunces H1 42px, H2 30px, Body 16px, 64px section rhythm.',
    conversionFocus: 'Prominent header Book Visit button + full-width Contact/Map split.',
  },
  {
    device: 'Mobile',
    viewportRange: '320px – 639px (Verified at 390px)',
    gridSystem: 'Single-column vertical stack · 16px horizontal padding · 2x2 Trust Metric grid · Horizontal swipeable tabs',
    navigationBehavior: 'Slim 60px top bar (Logo + Menu) + fixed 56px bottom thumb dock (Call +91 | WhatsApp / Book).',
    typographyAdjustment: 'Fraunces H1 34px, H2 26px, Body 15–16px (never below 14px), 44x44px minimum tap targets.',
    conversionFocus: 'One-tap tel:+919844764551 call, pre-filled WhatsApp enquiry, and short 4-field callback form.',
  },
];

export const TECH_RECOMMENDATIONS: TechRecommendation[] = [
  {
    feature: 'Responsive Layout, Grid System, Design Tokens & Print Styles',
    category: 'HTML & CSS Only',
    complexity: 'Low',
    studentBuildAdvice:
      'Build with semantic HTML5 and Tailwind CSS custom tokens (--color-brand-primary, Fraunces + Plus Jakarta Sans via Google Fonts). Zero JS needed for layout or responsive stacking.',
    productionUpgradePath: 'Self-host WOFF2 font subsets for even faster first paint on Hubballi mobile networks.',
  },
  {
    feature: 'Click-to-Call (+91), WhatsApp Deep Link & Google Maps Embed',
    category: 'HTML & CSS Only',
    complexity: 'Low',
    studentBuildAdvice:
      'Use standard tel:+919844764551 links, wa.me/919844764551 pre-filled enquiry URLs, and a responsive Google Maps iframe for Plot No. 9, Shanti Nagar, Keshwapur.',
    productionUpgradePath: 'Add UTM tracking parameters to measure call vs WhatsApp conversion rates.',
  },
  {
    feature: 'Mobile Navigation Drawer, FAQ Accordions & Condition Region Filter',
    category: 'Client-Side JavaScript',
    complexity: 'Low',
    studentBuildAdvice:
      'Implement with clean React state or vanilla JS event listeners. Use accessible ARIA attributes (aria-expanded, aria-controls) and smooth keyboard navigation.',
    productionUpgradePath: 'Sync active filter tabs with URL query params (e.g., /conditions?region=spine) for shareable links.',
  },
  {
    feature: 'Lightweight YouTube Rehab Video Facade & Facility Photo Lightbox',
    category: 'Client-Side JavaScript',
    complexity: 'Medium',
    studentBuildAdvice:
      'Store curated @SanmatiPhysiotherapyClinic YouTube video IDs in a clean JSON/TS array; load the YouTube iframe only when the patient clicks Play.',
    productionUpgradePath: 'Optionally pull latest uploads via YouTube Data API cached on a static build schedule.',
  },
  {
    feature: 'Interactive Appointment / Callback Request Form (Demo Mode)',
    category: 'Frontend Prototype Demo',
    complexity: 'Low',
    studentBuildAdvice:
      'For a college prototype or static launch, validate inputs client-side, show a realistic confirmation receipt, AND offer a 1-click "Send via WhatsApp" button or Formspree/Web3Forms endpoint.',
    productionUpgradePath: 'Connect to an email/SMS notification webhook or clinic WhatsApp Business API.',
  },
  {
    feature: 'Live Real-Time Slot Calendar, Patient Portal & Automated SMS Reminders',
    category: 'Backend-Dependent',
    complexity: 'High',
    studentBuildAdvice:
      'Do NOT fake real-time database availability in a static college build—clearly mark live slot locking, EMR storage, and automated SMS reminders as Phase 2 backend/clinic-software integrations.',
    productionUpgradePath: 'Integrate Practo Ray, Cliniko, or a Firebase/PostgreSQL booking backend with clinic receptionist dashboard.',
  },
  {
    feature: 'CMS for Publishing New Rehab Articles & Managing Reviews',
    category: 'Backend-Dependent',
    complexity: 'Medium',
    studentBuildAdvice:
      'Keep initial content in structured TypeScript/JSON files for simplicity and zero hosting cost during academic evaluation.',
    productionUpgradePath: 'Upgrade to Sanity, Strapi, or Firestore admin panel so Dr. Harsha Yalgi’s staff can add videos and announcements without code edits.',
  },
];
