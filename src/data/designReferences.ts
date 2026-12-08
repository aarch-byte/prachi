import type { ComponentInspirationPick, ReferenceSite } from '../types/designBlueprint';

export const DESIGN_REFERENCES: ReferenceSite[] = [
  {
    id: 'bodyset',
    name: 'Bodyset',
    url: 'https://www.bodyset.co.uk',
    country: 'United Kingdom',
    region: 'UK',
    industry: 'Musculoskeletal Physiotherapy & Rehabilitation',
    specialty: 'Physio & MSK',
    screenshotPath: '/src/assets/references/bodyset-home.jpg',
    innerScreenshots: [
      {
        label: 'Services Directory (/service/)',
        url: 'https://www.bodyset.co.uk/service/',
        imagePath: '/src/assets/references/bodyset-services.jpg',
        takeaway:
          '50/50 editorial split pairing italic serif + sans headline ("Our services") with authentic hands-on rehab photography, leading into a calm #E3EEEC sage card grid.',
      },
      {
        label: 'Clinicians Directory (/clinicians/)',
        url: 'https://www.bodyset.co.uk/clinicians/',
        imagePath: '/src/assets/references/bodyset-team.jpg',
        takeaway:
          'Clean 3-column clinician cards with keyword/category search and crisp aqua-tint credential bars beneath approachable portraits.',
      },
    ],
    visualIdentity:
      'Luxury editorial healthcare that rejects sterile hospital blues in favour of deep forest-slate (#273439), calm sage-mint (#E3EEEC), warm peach accents (#EF9B7A), and a confident clinical teal (#01A5A4).',
    homepageLayout:
      'Full-bleed motion photography hero -> Trust & Google rating anchor -> Core service category bands -> Interactive clinic/treatment finder -> Clinician authority strip -> Editorial blog & booking banner.',
    navigationStructure:
      'Minimalist dark top bar with 4 dropdown categories (Services, Clinics, Pricing, About), high-contrast white phone pill (033 0333 0435), and teal Book Now CTA.',
    navItems: ['Services', 'Clinics', 'Pricing', 'About', '033 0333 0435', 'Book now'],
    palette: [
      { hex: '#0C0F10', role: 'Primary Ink / Deep Dark' },
      { hex: '#273439', role: 'Header & Dark Band Surface' },
      { hex: '#01A5A4', role: 'Primary CTA Teal' },
      { hex: '#E3EEEC', role: 'Calm Sage Surface' },
      { hex: '#EF9B7A', role: 'Warm Editorial Accent' },
    ],
    typography: {
      headingFont: 'Editorial Italic Serif + Inter',
      bodyFont: 'Inter',
      heroScale: '80px desktop H1',
      notes:
        'Pairs an italic serif emphasis word ("Your body." / "Our") with crisp grotesque Inter ("Set for life." / "services") for unmistakable warmth and authority.',
    },
    heroDesign:
      'Full-viewport outdoor runner photography with subtle dark bottom-left scrim, 80px stacked display headline, single teal primary CTA ("Find your clinic ->"), and 4.9 Google rating (2,019+ reviews) visible above the fold.',
    contentArrangement:
      'Generous whitespace with alternating white and #E3EEEC sage horizontal bands, 2-column narrative splits, and 3-column photo cards with minimal text overlays.',
    imageryStyle:
      'Candid, natural-light clinical and outdoor movement photography featuring real therapists in dark charcoal polos—zero generic stock hospital clichés.',
    buttonCtaDesign:
      'High-contrast rounded-full teal (#01A5A4) primary buttons with arrow cues paired with crisp white utility phone buttons in the header.',
    footerStructure:
      'Structured dark slate multi-column footer linking Services, Locations, Insurance/Pricing, Policies, and direct booking.',
    mobileResponsiveness:
      'Collapses to compact logo + menu + sticky booking access with fluid typography scaling and stacked 1-column service cards.',
    animationsInteractions:
      'Subtle hover transitions on dropdown menus, smooth card image reveals, filterable clinician search, and clean cookie consent handling.',
    overallUxUi:
      'Best-in-class balance of emotional reassurance, clinical credibility, and zero-friction booking across homepage, services, and clinician inner pages.',
    architectureAudit: {
      homepage: 'High-impact lifestyle hero -> trust rating -> 6 service pillars -> assessment CTA -> clinician credibility.',
      aboutAndTeam: 'Dedicated /clinicians/ directory with live keyword & specialty dropdown filters and crisp portrait cards.',
      servicesAndDetail: 'Hub page (/service/) with 50/50 split intro and 6 categories covering 26 tailored therapies + free 1-2-1 triage call.',
      bookingAndContact: 'Persistent phone number and Book Now CTA in header plus dedicated /clinics/ locator and intake flow.',
      supportingPages: 'Transparent Pricing page, Private Health Insurance guide, FAQs, and clinical insights blog.',
    },
    scores: {
      industryRelevance: 92,
      visualDesign: 96,
      uxUiQuality: 94,
      architecture: 91,
      functionality: 88,
      projectSuitability: 92,
    },
    isTopFive: true,
    isPrimaryInspiration: true,
    rankingRationale:
      'Selected as #1 Primary Design Inspiration (92.7/100). Its expressive editorial-meets-clinical visual language, uncluttered 4-link navigation, warm authentic photography, and serene #E3EEEC + teal palette translate seamlessly to a premium doctor-led clinic in Hubballi without feeling bloated or overly corporate.',
  },
  {
    id: 'complete-physio',
    name: 'Complete Physio',
    url: 'https://complete-physio.co.uk',
    country: 'United Kingdom',
    region: 'UK',
    industry: 'Specialist Physiotherapy & Diagnostic Rehabilitation',
    specialty: 'Physio & MSK',
    screenshotPath: '/src/assets/references/complete-physio-home.jpg',
    innerScreenshots: [
      {
        label: 'Clinicians Team (/team/)',
        url: 'https://complete-physio.co.uk/team/',
        imagePath: '/src/assets/references/complete-physio-team.jpg',
        takeaway:
          'Centered search input + clinic filter chips over clean circular portrait cards showing exact clinical roles and qualifications.',
      },
      {
        label: 'Condition Guide (/back-pain/)',
        url: 'https://complete-physio.co.uk/back-pain/',
        imagePath: '/src/assets/references/complete-physio-services.jpg',
        takeaway:
          '2-column reading layout with anatomical diagram, expandable "In This Article" index, and a sticky right-hand "Book an appointment" sidebar.',
      },
    ],
    visualIdentity:
      'High-trust clinical authority anchored by deep navy-charcoal (#15242D), crisp sky-cyan (#1DB1DB), frosted glass overlays, and off-white reading surfaces (#F6FAFB).',
    homepageLayout:
      'Utility announcement ribbon -> Dark header -> Frosted hero box pairing headline & live Trustpilot review -> 4-metric trust ribbon -> Services grid -> Conditions -> Team & Reviews.',
    navigationStructure:
      '5 concise uppercase nav items (Services, Our Clinics, Team, Pricing, Contact Us) with click-to-call phone number stacked over Book Online CTA.',
    navItems: ['SERVICES', 'OUR CLINICS', 'TEAM', 'PRICING', 'CONTACT US', 'Book Online'],
    palette: [
      { hex: '#15242D', role: 'Dark Header Surface' },
      { hex: '#1DB1DB', role: 'Primary Action Cyan' },
      { hex: '#F6FAFB', role: 'Clinical Canvas' },
      { hex: '#4B565F', role: 'Body Copy Slate' },
      { hex: '#172029', role: 'Footer Deep Navy' },
    ],
    typography: {
      headingFont: 'Montserrat',
      bodyFont: 'Open Sans',
      heroScale: '56px desktop H1',
      notes:
        'Geometric Montserrat headings paired with ultra-legible Open Sans body copy ideal for detailed patient education articles.',
    },
    heroDesign:
      'Hands-on manual therapy background photograph overlaid with a translucent frosted card containing headline, dual CTAs (Book Online + direct phone), and a verified 4.9★ patient quote card.',
    contentArrangement:
      'Metrics-first hierarchy with clear breadcrumbs on every inner page and sticky conversion sidebars beside long-form clinical explanations.',
    imageryStyle:
      'Authentic clinical examination photography on homepage paired with clear anatomical illustrations (e.g., sciatic nerve diagram) on condition detail pages.',
    buttonCtaDesign:
      'High-visibility #1DB1DB rounded buttons paired with white secondary phone buttons for instant call conversion.',
    footerStructure:
      'Deep #172029 multi-column footer containing clinic addresses, phone numbers, insurance codes, and core service links.',
    mobileResponsiveness:
      'Clean responsive collapse of the frosted hero panel and bottom-docked booking pathways on small screens.',
    animationsInteractions:
      'Smooth mega-menu hover states, live clinician search filtering, and collapsible "In This Article" table of contents accordions.',
    overallUxUi:
      'Exceptional clinical conversion architecture—immediately establishes proof through numbers (clinics, team, 2,145 five-star reviews) and keeps booking one click away inside educational pages.',
    architectureAudit: {
      homepage: 'Hero + immediate testimonial + 4 KPI metrics strip directly above the fold.',
      aboutAndTeam: 'Filterable /team/ directory highlighting credentials and specialties with individual bio pages.',
      servicesAndDetail: 'Deep condition-led pages (/back-pain/, etc.) featuring anatomical diagrams, FAQs, and sticky appointment cards.',
      bookingAndContact: 'Direct online booking modal/portal plus prominent telephone CTA in every header and sidebar.',
      supportingPages: 'Transparent pricing table, insurance provider codes, and comprehensive condition blog.',
    },
    scores: {
      industryRelevance: 90,
      visualDesign: 88,
      uxUiQuality: 93,
      architecture: 94,
      functionality: 89,
      projectSuitability: 84,
    },
    isTopFive: true,
    rankingRationale:
      'Ranked #2 (90.1/100). Best-in-class clinical trust architecture: its above-the-fold metric strip and sticky appointment sidebar on condition pages (Back Pain, Cervical, Knee OA) are directly adapted for Sanmati’s Conditions & Service Detail blueprints.',
  },
  {
    id: 'sportsmed',
    name: 'Sportsmed',
    url: 'https://www.sportsmed.com.au',
    country: 'Australia',
    region: 'Australia & NZ',
    industry: 'Orthopaedics, Physiotherapy & Heated Hydrotherapy',
    specialty: 'Hydrotherapy / Aquatic',
    screenshotPath: '/src/assets/references/sportsmed-home.jpg',
    innerScreenshots: [
      {
        label: 'Hydrotherapy Service (/our-services/hydrotherapy/)',
        url: 'https://www.sportsmed.com.au/our-services/hydrotherapy/',
        imagePath: '/src/assets/references/sportsmed-hydro.jpg',
        takeaway:
          'Full-width curved aquatic banner + split "About Hydrotherapy" guide explaining mandatory 30-min physio assessment and multi-session class passes.',
      },
    ],
    visualIdentity:
      'Warm, approachable Australian clinical modernity blending crisp white space, charcoal typography (#333333), curved organic photo frames, and energetic amber-gold CTAs (#FEB62B).',
    homepageLayout:
      'Full-bleed consultation slider with built-in "How can we help you today?" search widget -> About intro -> Services showcase -> Conditions directory -> Patient Info & News.',
    navigationStructure:
      'Clean transparent-to-solid header with Services, Conditions & Treatments, Patient Information, News, About, inline search input, phone icon, and gold Contact Us button.',
    navItems: ['Services', 'Conditions & Treatments', 'Patient Information', 'News', 'About', 'Contact Us'],
    palette: [
      { hex: '#FEB62B', role: 'Primary Action Amber Gold' },
      { hex: '#FFFFFF', role: 'Primary Light Surface' },
      { hex: '#333333', role: 'Primary Heading Ink' },
      { hex: '#5C5D5D', role: 'Secondary Body Ink' },
      { hex: '#B4B4B4', role: 'Subtle Structural Rule' },
    ],
    typography: {
      headingFont: 'Raleway (Light / Regular)',
      bodyFont: 'System UI / Sans-Serif',
      heroScale: 'Light architectural display headings',
      notes:
        'Airy thin-weight Raleway headlines create a calm, modern, non-intimidating hospital tone.',
    },
    heroDesign:
      'Warm doctor-patient consultation photography paired with a left value proposition and a right-hand symptom/service search box ("How can we help you today?").',
    contentArrangement:
      'Logical dual taxonomy separating "Services" (how we treat, including Hydrotherapy) from "Conditions & Treatments" (what hurts).',
    imageryStyle:
      'Custom curved-corner photography showing genuine indoor heated pool sessions with buoyancy dumbbells and 1-on-1 physio supervision.',
    buttonCtaDesign:
      'High-contrast rounded-full #FEB62B gold buttons with crisp #000000 text ensuring strong WCAG contrast.',
    footerStructure:
      'Clean multi-location footer with clinic hours, patient information links, and referral pathways.',
    mobileResponsiveness:
      'Fluidly stacks split service intros and maintains full accessibility to the condition search bar on tablet and mobile.',
    animationsInteractions:
      'Hero carousel controls, live sitewide service/condition search, and smooth dropdown mega-menus.',
    overallUxUi:
      'Outstanding real-world benchmark for integrating a heated indoor hydrotherapy pool seamlessly alongside mainstream physiotherapy and orthopaedic rehab.',
    architectureAudit: {
      homepage: 'Patient-intent search directly in hero + clear separation of Services vs Conditions.',
      aboutAndTeam: 'Dedicated discipline hubs for Physiotherapists, Sports Doctors, and Exercise Physiologists.',
      servicesAndDetail: 'Dedicated /our-services/hydrotherapy/ page detailing pool supervision, pre-pool assessment, and pass packages.',
      bookingAndContact: 'Location-aware Contact Us CTA and weekend injury clinic guidance.',
      supportingPages: 'Structured Patient Information hub (health insurance, preparation checklists, FAQs).',
    },
    scores: {
      industryRelevance: 95,
      visualDesign: 85,
      uxUiQuality: 85,
      architecture: 90,
      functionality: 84,
      projectSuitability: 84,
    },
    isTopFive: true,
    rankingRationale:
      'Ranked #3 (88.0/100). Highest industry relevance (95/100) because it operates a heated indoor hydrotherapy pool alongside musculoskeletal physiotherapy—providing the exact clinical blueprint for Sanmati’s flagship Indoor Aqua Therapy page.',
  },
  {
    id: 'west1-physio',
    name: 'West 1 Health',
    url: 'https://www.west1physio.com',
    country: 'United Kingdom',
    region: 'UK',
    industry: 'Boutique Physiotherapy, Osteopathy & Acupuncture',
    specialty: 'Physio & MSK',
    screenshotPath: '/src/assets/references/west1-physio-home.jpg',
    innerScreenshots: [
      {
        label: 'Physiotherapy Detail (/service/physiotherapy-harley-street)',
        url: 'https://www.west1physio.com/service/physiotherapy-harley-street',
        imagePath: '/src/assets/references/west1-service.jpg',
        takeaway:
          'Crisp left-hand "All Services" sticky menu paired with empathetic clinical copy, breadcrumbs, and an accordion Physiotherapy FAQ below.',
      },
    ],
    visualIdentity:
      'Minimalist Harley Street sophistication built on pure white backgrounds (#FFFFFF), deep ink-navy (#1E2245), refined sage-mint teal (#54BAA9), and disciplined DM Sans typography.',
    homepageLayout:
      'Crisp white top bar -> Full-width hands-on clinical hero with dual New/Existing Patient CTAs -> Services overview -> Recoveries proof -> Practitioner profiles -> Transparent fees & reviews.',
    navigationStructure:
      'Single-row white header highlighting flagship therapies directly (Physio, Osteo, Shockwave, Other Services, About Us, Fees, Contact) plus teal phone number and sharp Book Now button.',
    navItems: ['Physio', 'Osteo', 'Shockwave', 'Other Services', 'About Us', 'Fees', 'Contact', 'Book Now'],
    palette: [
      { hex: '#FFFFFF', role: 'Primary Clean Surface' },
      { hex: '#1E2245', role: 'Clinical Navy Ink' },
      { hex: '#54BAA9', role: 'Primary Accent Mint-Teal' },
      { hex: '#F0F4F5', role: 'Subtle Sidebar Surface' },
      { hex: '#343436', role: 'Footer Charcoal' },
    ],
    typography: {
      headingFont: 'DM Sans (Bold)',
      bodyFont: 'DM Sans (Regular)',
      heroScale: '62px desktop H1',
      notes:
        'Unified DM Sans typographic system gives the single-clinic brand a remarkably calm, luxury architectural poise.',
    },
    heroDesign:
      'Warm indoor treatment-room photography with left-aligned 62px headline, quantifiable outcome line ("8,200 full recoveries every year"), dual booking buttons (New vs Existing Patients), and 5.0 rating (300+ reviews).',
    contentArrangement:
      'Left-sidebar + main-column layout on service detail pages allows instant switching between Physiotherapy, Acupuncture, and Osteopathy without bouncing back to the menu.',
    imageryStyle:
      'Authentic, quiet treatment-room photography with soft daylight and real hands-on cervical/spinal assessment.',
    buttonCtaDesign:
      'Crisp low-radius (3px) rectangular #54BAA9 filled primary buttons paired with white-bordered ghost secondary buttons.',
    footerStructure:
      'Compact #343436 charcoal footer with Harley Street address, clinic hours, fee links, and regulatory accreditations.',
    mobileResponsiveness:
      'Clean single-column collapse with persistent Book Now access and readable DM Sans scale.',
    animationsInteractions:
      'Subtle hover transitions, expandable FAQ accordions on service pages, and floating chat assistant widget.',
    overallUxUi:
      'Ideal architectural scale for an independent, single-location premium clinic—proves a local practice can feel world-class without multi-branch complexity.',
    architectureAudit: {
      homepage: 'Direct flagship modality nav + outcome-driven hero + immediate review proof.',
      aboutAndTeam: 'Focused About Us & clinician bio pages highlighting specialist qualifications.',
      servicesAndDetail: 'Sticky "All Services" left sidebar switcher + empathetic patient copy + embedded FAQs.',
      bookingAndContact: 'Clean separation between New Patient Booking and Existing Patients.',
      supportingPages: 'Dedicated /prices page with clear session durations and transparent fee structure.',
    },
    scores: {
      industryRelevance: 86,
      visualDesign: 90,
      uxUiQuality: 89,
      architecture: 87,
      functionality: 82,
      projectSuitability: 92,
    },
    isTopFive: true,
    rankingRationale:
      'Ranked #4 (87.8/100). Highest single-clinic suitability (92/100) alongside Bodyset—covers both Physiotherapy and Acupuncture in a calm, luxury independent format, and its sticky "All Services" inner-page sidebar is ideal for Sanmati’s 6 therapies.',
  },
  {
    id: 'physiotattva',
    name: 'Physiotattva',
    url: 'https://www.physiotattva.com',
    country: 'India (Bengaluru, Karnataka)',
    region: 'India',
    industry: 'Physiotherapy, Chiropractic & Neuro Rehabilitation',
    specialty: 'Spine & Chiropractic',
    screenshotPath: '/src/assets/references/physiotattva-home.jpg',
    innerScreenshots: [
      {
        label: 'Contact & Callback Page (/contact-us)',
        url: 'https://www.physiotattva.com/contact-us',
        imagePath: '/src/assets/references/physiotattva-contact.jpg',
        takeaway:
          '2-column Indian clinic contact layout pairing structured Call/Email/Clinic Address cards on the left with a clean +91 "Request a call back" form and floating WhatsApp/Call buttons.',
      },
    ],
    visualIdentity:
      'Modern Karnataka clinical polish: crisp white canvas (#FFFFFF), deep navy utility/footer bands (#0C2740), calm clinical blue (#1B6CA8), and clean rounded clinic photography.',
    homepageLayout:
      'Dark top address/phone bar -> Clean nav -> Split 2-column hero (Value prop + clinic photo) -> "Not sure where to start?" guided callback form -> Services/Therapies -> Symptoms -> Reviews.',
    navigationStructure:
      'Top utility bar showing Bangalore clinic address, +91 phone, and email; main bar with About, Services, Treatments, Therapies, Symptoms, Blogs, Contact, and Book Now CTA.',
    navItems: ['About', 'Services', 'Treatments', 'Therapies', 'Symptoms', 'Blogs', 'Contact', 'Book Now'],
    palette: [
      { hex: '#1B6CA8', role: 'Primary Clinical Blue' },
      { hex: '#0C2740', role: 'Utility & Footer Navy' },
      { hex: '#FFFFFF', role: 'Primary Surface' },
      { hex: '#F1F4F8', role: 'Input & Card Tint' },
      { hex: '#16212E', role: 'Primary Heading Ink' },
    ],
    typography: {
      headingFont: 'Poppins',
      bodyFont: 'Inter',
      heroScale: '36px–44px bold desktop H1',
      notes:
        'Clean Poppins + Inter pairing balances warm friendliness with strong readability across Indian mobile devices.',
    },
    heroDesign:
      'Split 50/50 layout: left column pairs "Trusted by 50,000+ Patients" cue, explicit "Physiotherapy, Chiropractic & Neuro Rehab" headline, dual Book/Call buttons; right column showcases bright modern clinic interiors.',
    contentArrangement:
      'Separates "Treatments", "Therapies", and "Symptoms" clearly, backed immediately by a low-friction callback request card right below the hero.',
    imageryStyle:
      'Bright, clean clinic reception and physiotherapy interior photography showing hygienic, modern Indian facilities.',
    buttonCtaDesign:
      'Rounded-full #1B6CA8 primary buttons paired with outlined "+91 Call" buttons and persistent floating bottom-right Call + WhatsApp actions.',
    footerStructure:
      'Deep #0C2740 structured footer organizing clinic locations, core therapies, symptoms, and patient support links.',
    mobileResponsiveness:
      'Mobile-first Indian UX with thumb-friendly floating Call and WhatsApp FABs and single-column +91 phone inputs.',
    animationsInteractions:
      'Smooth form validation states, floating WhatsApp/Call quick triggers, and structured dropdown selectors.',
    overallUxUi:
      'Strongest Indian physiotherapy reference audited—demonstrates exactly how Karnataka patients expect to enquire via callback form, direct +91 call, and WhatsApp.',
    architectureAudit: {
      homepage: 'Clinic-or-Home clarity + immediate "Talk to a physiotherapy expert" callback form.',
      aboutAndTeam: 'Dedicated /about page presenting clinical leadership and multi-disciplinary care standards.',
      servicesAndDetail: 'Clear taxonomy across Services, Treatments, Therapies, and Symptoms (including Chiropractic).',
      bookingAndContact: 'High-converting /contact-us with +91 country code, privacy checkbox, and WhatsApp fallback.',
      supportingPages: 'Patient condition blogs and city-specific clinic landing pages.',
    },
    scores: {
      industryRelevance: 90,
      visualDesign: 83,
      uxUiQuality: 86,
      architecture: 85,
      functionality: 86,
      projectSuitability: 90,
    },
    isTopFive: true,
    rankingRationale:
      'Ranked #5 (86.7/100). Best Indian & Karnataka regional benchmark: matches Sanmati’s Physiotherapy + Chiropractic scope and provides our exact blueprint for Indian patient conversion (+91 callback form, clinic timings, and WhatsApp enquiry).',
  },
  {
    id: 'reliva',
    name: 'ReLiva Physiotherapy & Rehab',
    url: 'https://reliva.in',
    country: 'India',
    region: 'India',
    industry: 'Pan-India Physiotherapy & Rehabilitation Network',
    specialty: 'Physio & MSK',
    screenshotPath: '/src/assets/references/reliva-home.jpg',
    innerScreenshots: [
      {
        label: 'About Us (/aboutus/)',
        url: 'https://reliva.in/aboutus/',
        imagePath: '/src/assets/references/reliva-about.jpg',
        takeaway:
          'Structured Vision, Approach, Core Team, and 4-step clinical treatment process built for Indian patients and families.',
      },
    ],
    visualIdentity:
      'Trustworthy Indian clinical green (#28824E) paired with slate-navy headings (#2F4858) and soft neutral surfaces (#F9F9FC).',
    homepageLayout:
      'Split hero with Google Reviews 4.9/5 (6,700+) trust block -> Featured partnership/care banner -> Conditions we treat -> Clinic/Home/Online care tracks -> Patient stories.',
    navigationStructure:
      '5 uncluttered top links (About, Locations, Conditions We Treat, For Patients, For Hospitals) plus prominent green (+91) phone pill.',
    navItems: ['About', 'Locations', 'Conditions We Treat', 'For Patients', 'For Hospitals', '(+91) 9920991584'],
    palette: [
      { hex: '#28824E', role: 'Primary Clinical Green' },
      { hex: '#2F4858', role: 'Heading Slate Navy' },
      { hex: '#F9F9FC', role: 'Light Page Canvas' },
      { hex: '#D4E6DC', role: 'Soft Mint Tint' },
      { hex: '#1A202C', role: 'Dark Copy Ink' },
    ],
    typography: {
      headingFont: 'Nunito',
      bodyFont: 'Nunito',
      heroScale: '45px desktop H1',
      notes: 'Rounded humanist Nunito softens medical anxiety for elderly and chronic-pain patients.',
    },
    heroDesign:
      'Left-aligned plain-language value proposition ("explain it in plain language, and build a treatment and exercise plan") + large Google Reviews rating directly beside clinical shoulder-rehab photography.',
    contentArrangement:
      'Condition-driven menus (Knee Pain, Neck Pain, Shoulder Pain, Back Pain, Stroke Rehab) make self-navigation effortless for non-medical visitors.',
    imageryStyle:
      'Warm Indian patient-therapist photography with subtle anatomical callout overlays.',
    buttonCtaDesign:
      'Signature sticky bottom-right pill combining "Ask For Callback | WhatsApp" in #28824E green.',
    footerStructure:
      'Comprehensive directory of clinics, conditions, and patient resources.',
    mobileResponsiveness:
      'Strong mobile ergonomics with persistent sticky Callback + WhatsApp bar.',
    animationsInteractions:
      'Callback drawer trigger, condition mega-menus, and testimonial carousels.',
    overallUxUi:
      'Highly effective Indian clinical UX; slightly less editorial polish than Bodyset, but validates the exact clinical green palette and Google Review hero placement suited for Hubballi.',
    architectureAudit: {
      homepage: 'Plain-language promise + prominent Google Review score + sticky Callback/WhatsApp bar.',
      aboutAndTeam: 'Dedicated /aboutus/ detailing clinical process and core leadership.',
      servicesAndDetail: 'Symptom-first condition pages (Back, Neck, Knee, Shoulder, Stroke).',
      bookingAndContact: 'One-tap telephone button + dual Callback/WhatsApp dock.',
      supportingPages: 'Patient exercise guides, hospital partner info, and clinic locators.',
    },
    scores: {
      industryRelevance: 88,
      visualDesign: 78,
      uxUiQuality: 83,
      architecture: 84,
      functionality: 82,
      projectSuitability: 89,
    },
    isTopFive: false,
  },
  {
    id: 'sydney-sports-physio',
    name: 'Sydney Sports Physio & Rehab',
    url: 'https://sportsphysioandrehab.com.au',
    country: 'Australia',
    region: 'Australia & NZ',
    industry: 'Sports Physiotherapy & Private Hydrotherapy Pool',
    specialty: 'Hydrotherapy / Aquatic',
    screenshotPath: '/src/assets/references/sydney-sports-physio-home.jpg',
    innerScreenshots: [
      {
        label: 'Hydrotherapy Page (/hydrotherapy-service)',
        url: 'https://sportsphysioandrehab.com.au/hydrotherapy-service',
        imagePath: '/src/assets/references/sydney-hydro.jpg',
        takeaway:
          'Plain-language aquatic benefits explanation paired with a 4-photo strip of real supervised hydrotherapy pool sessions.',
      },
    ],
    visualIdentity:
      'Calm muted sage-teal (#5A8E89) clinical branding over clean white layouts with crisp charcoal text (#3D3E3D).',
    homepageLayout:
      'Teal contact top bar -> White logo & nav bar -> Full-width clinic hero -> Service highlight blocks -> Hydrotherapy & NDIS rehab tracks -> Team & Testimonials.',
    navigationStructure:
      'Elevates "Hydrotherapy" directly into the top-level menu alongside About Us, Services, Rehabilitation, FAQs, Blog, and Contact Us.',
    navItems: ['About Us', 'Services', 'Rehabilitation', 'Hydrotherapy', 'FAQs', 'Blog', 'Contact Us'],
    palette: [
      { hex: '#5A8E89', role: 'Primary Sage Teal' },
      { hex: '#FFFFFF', role: 'Clean Canvas' },
      { hex: '#3D3E3D', role: 'Primary Charcoal Text' },
      { hex: '#0780C3', role: 'Accessibility Accent' },
    ],
    typography: {
      headingFont: 'Open Sans',
      bodyFont: 'Open Sans',
      heroScale: '38px–44px desktop display',
      notes: 'Straightforward Open Sans ensures high legibility across older and post-surgical rehab patients.',
    },
    heroDesign:
      'Full-bleed exterior hospital/clinic banner with concise reassurance copy and bordered CTA, plus dedicated top-right Book Online button.',
    contentArrangement:
      'Simple scannable sections with real 4-up pool photo strips on the Hydrotherapy page that prove facility authenticity.',
    imageryStyle:
      'Unpolished but highly authentic real-clinic hydrotherapy pool photos showing physiotherapists working in water with patients.',
    buttonCtaDesign:
      'Crisp rectangular white Book Online button in utility bar and outlined ghost hero CTA.',
    footerStructure:
      'Sage-teal #5A8E89 footer displaying clinic address, hours, phone, and sitemap.',
    mobileResponsiveness:
      'Responsive stacked navigation and readable text columns with built-in floating accessibility toolbar.',
    animationsInteractions:
      'Hero slide dots, accessibility contrast/font widget, and expandable FAQ items.',
    overallUxUi:
      'Visually more traditional than Bodyset, yet highly instructive for giving Hydrotherapy first-class navigation prominence and authentic pool photography.',
    architectureAudit: {
      homepage: 'Direct facility positioning + prominent top-level Hydrotherapy navigation link.',
      aboutAndTeam: 'Integrated /about-us featuring physiotherapist profiles and clinic ethos.',
      servicesAndDetail: 'Dedicated /hydrotherapy-service with real pool photos, NDIS eligibility, and arthritis/post-op guidance.',
      bookingAndContact: 'Persistent phone/email bar + Book Online CTA + /contact-us map.',
      supportingPages: 'Dedicated /faqs page answering session duration, attire, and referral questions.',
    },
    scores: {
      industryRelevance: 92,
      visualDesign: 72,
      uxUiQuality: 76,
      architecture: 84,
      functionality: 75,
      projectSuitability: 84,
    },
    isTopFive: false,
  },
  {
    id: 'neuro-alliance',
    name: 'Neuro Alliance',
    url: 'https://neuroalliance.com.au',
    country: 'Australia',
    region: 'Australia & NZ',
    industry: 'Neurological Rehabilitation & Aquatic Therapy',
    specialty: 'Hydrotherapy / Aquatic',
    screenshotPath: '/src/assets/references/neuro-alliance-home.jpg',
    visualIdentity:
      'Authoritative deep navy (#003057) paired with aquatic cyan (#009DB9) and high-visibility warm amber-to-crimson accents (#ED8B00 / #CE0037).',
    homepageLayout:
      'Centered phone strip -> Clean white nav -> Architectural facility hero ("Rehabilitation Aquatic Therapy") -> Service & Package cards -> Conditions -> Referral pathway.',
    navigationStructure:
      '7 clear navigation items (About, Services & Packages, Rehab Programs, Conditions, Referrals, Careers, Contact) plus specialty switch button.',
    navItems: ['About', 'Services & Packages', 'Rehab Programs', 'Conditions', 'Referrals', 'Contact'],
    palette: [
      { hex: '#003057', role: 'Institutional Deep Navy' },
      { hex: '#009DB9', role: 'Aquatic Therapy Cyan' },
      { hex: '#ED8B00', role: 'Warm Accent Amber' },
      { hex: '#CE0037', role: 'Highlight Crimson' },
      { hex: '#FFFFFF', role: 'Primary Surface' },
    ],
    typography: {
      headingFont: 'Mulish',
      bodyFont: 'Mulish',
      heroScale: '80px desktop H1',
      notes: 'Clean geometric Mulish renders crisply at large display sizes and high-contrast accessibility modes.',
    },
    heroDesign:
      'Full-bleed architectural exterior of their purpose-built Rehabilitation & Hydrotherapy centre with bold centered 80px white typography.',
    contentArrangement:
      'Groups clinical offerings into digestible "Services & Packages" and "Rehab Programs", clarifying long-term recovery journeys.',
    imageryStyle:
      'Facility-forward photography highlighting wheelchair accessibility, wide spaces, and hydrotherapy signage.',
    buttonCtaDesign:
      'Rounded warm gradient specialty CTA and dedicated floating Accessibility Menu button for mobility/vision-impaired visitors.',
    footerStructure:
      'Deep #003057 navy footer with referral forms, safety policies, and location contact details.',
    mobileResponsiveness:
      'Strong WCAG compliance and clean mobile menu stacking with oversized touch targets.',
    animationsInteractions:
      'Built-in Accessibility Menu (font scaling, contrast, focus highlights) and smooth back-to-top anchor.',
    overallUxUi:
      'Excellent benchmark for accessibility-conscious rehab UX and transparent package framing for neurological and aquatic therapy patients.',
    architectureAudit: {
      homepage: 'Immediate Rehabilitation & Aquatic Therapy positioning with dedicated Accessibility Menu.',
      aboutAndTeam: 'About + Safety at Neuro Alliance + Our Team credential pages.',
      servicesAndDetail: 'Dedicated /services/aquatic-therapy/ page plus multidisciplinary rehab program guides.',
      bookingAndContact: 'Dedicated Referrals page for doctors alongside direct patient contact.',
      supportingPages: 'Patient feedback portal and clinic safety standards.',
    },
    scores: {
      industryRelevance: 90,
      visualDesign: 78,
      uxUiQuality: 80,
      architecture: 83,
      functionality: 80,
      projectSuitability: 78,
    },
    isTopFive: false,
  },
  {
    id: 'aquatic-physio',
    name: 'Hydro at Waverley',
    url: 'https://www.aquaticphysio.com.au',
    country: 'Australia',
    region: 'Australia & NZ',
    industry: 'Dedicated Aquatic Physiotherapy & Hydrotherapy',
    specialty: 'Hydrotherapy / Aquatic',
    screenshotPath: '/src/assets/references/aquatic-physio-home.jpg',
    visualIdentity:
      'Bright, joyful water-first clinical aesthetic led by deep cobalt (#03428F) and pool-water sky blue (#009DE0) over clean white grids.',
    homepageLayout:
      'White logo/nav header -> Full-width blue clinic logistics bar (Location, Phone, Email, Opening Hours) -> Real hydrotherapy pool hero -> 4-column intro strip (Welcome, Hydrotherapy, Group Classes, FAQ).',
    navigationStructure:
      '8 flat, jargon-free single-level links (Home, About Us, Our Team, Hydrotherapy, Group Classes, Service Fees, FAQ, Contact).',
    navItems: ['Home', 'About Us', 'Our Team', 'Hydrotherapy', 'Group Classes', 'Service Fees', 'FAQ', 'Contact'],
    palette: [
      { hex: '#03428F', role: 'Deep Hydro Cobalt' },
      { hex: '#009DE0', role: 'Aquatic Primary Blue' },
      { hex: '#56AFD5', role: 'Soft Water Accent' },
      { hex: '#464646', role: 'Body Copy Charcoal' },
      { hex: '#FFFFFF', role: 'Primary Light Canvas' },
    ],
    typography: {
      headingFont: 'Nunito',
      bodyFont: 'Open Sans',
      heroScale: '50px desktop H1',
      notes: 'Friendly rounded Nunito headings paired with Open Sans body keep senior-friendly legibility high.',
    },
    heroDesign:
      'Smiling senior patients performing water-dumbbell rehab inside a sunlit pool—immediately demystifies aquatic therapy for older adults with knee/back arthritis.',
    contentArrangement:
      'Immediately beneath the hero sits a 4-column scannable overview (Welcome, Hydrotherapy, Group Classes, FAQ) with zero fluff.',
    imageryStyle:
      'Authentic, joyful aquatic exercise photography featuring older adults (directly mirroring Sanmati’s knee osteoarthritis & senior rehab audience).',
    buttonCtaDesign:
      'Rounded-full #009DE0 blue hero button ("Our Services") and clickable Opening Hours bar.',
    footerStructure:
      'Neutral #6B727A slate footer summarizing hospital pool address, hours, and contact.',
    mobileResponsiveness:
      '4-item info bar and 4-column overview stack cleanly into readable vertical blocks on phones.',
    animationsInteractions:
      'Simple hero carousel arrows and expandable opening-hours quick view.',
    overallUxUi:
      'Older visual styling than Bodyset, but uniquely valuable for its senior-friendly pool photography, upfront clinic logistics strip, and practical aquatic FAQ architecture.',
    architectureAudit: {
      homepage: 'Upfront Address/Phone/Hours logistics ribbon + welcoming pool hero + 4-pillar quick guide.',
      aboutAndTeam: 'Dedicated About Us and Our Team pages highlighting aquatic-trained physiotherapists.',
      servicesAndDetail: 'Clear split between 1-on-1 Hydrotherapy and progressive Group Classes.',
      bookingAndContact: 'Direct telephone, email, and pool-location contact page.',
      supportingPages: 'Dedicated Service Fees page and practical pool FAQ (what to bring, water temperature, non-swimmer safety).',
    },
    scores: {
      industryRelevance: 89,
      visualDesign: 70,
      uxUiQuality: 76,
      architecture: 81,
      functionality: 70,
      projectSuitability: 80,
    },
    isTopFive: false,
  },
  {
    id: 'fowler-kennedy',
    name: 'Fowler Kennedy Sport Medicine Clinic',
    url: 'https://www.fowlerkennedy.com',
    country: 'Canada',
    region: 'North America',
    industry: 'Academic Sports Medicine & Physiotherapy Clinic',
    specialty: 'Sports Medicine',
    screenshotPath: '/src/assets/references/fowler-kennedy-home.jpg',
    visualIdentity:
      'Refined academic-editorial healthcare blending pure white space, classical serif typography (Superior Title), institutional deep plum (#502D82), and icy grey-blue accents (#DDE6ED).',
    homepageLayout:
      'Utility bar (Referral Forms, Careers, Contact) -> Clean white nav -> Asymmetric split hero (Editorial serif H1 + studio team portrait) -> Services -> Research & Education -> Locations.',
    navigationStructure:
      '2-tier academic header separating patient navigation (For Patients, For Students, About Us, Research, Events, Contact Us) from administrative utilities.',
    navItems: ['For Patients', 'For Students', 'About Us', 'Research', 'Events', 'Contact Us'],
    palette: [
      { hex: '#502D82', role: 'Academic Primary Plum' },
      { hex: '#DDE6ED', role: 'Secondary Button Tint' },
      { hex: '#FFFFFF', role: 'Editorial White Canvas' },
      { hex: '#2C2B2D', role: 'Dark Footer Charcoal' },
      { hex: '#414042', role: 'Body Copy Slate' },
    ],
    typography: {
      headingFont: 'Superior Title (Editorial Serif)',
      bodyFont: 'System UI Sans',
      heroScale: 'Large stacked editorial display serif',
      notes:
        'Demonstrates how high-contrast serif display headings elevate a clinic into an academic, research-backed institution.',
    },
    heroDesign:
      'Asymmetric split layout: bold 4-line stacked serif headline ("Get healthy. Stay active.") with dual Contact Us / Meet Our Team buttons on the left; warm multidisciplinary clinician portrait on a clean studio backdrop on the right.',
    contentArrangement:
      'Editorial cadence with generous breathing room, crisp cards, and strong separation between patient care and clinical research.',
    imageryStyle:
      'High-key studio portraits of real clinicians in clinical attire—builds instant trust before a patient reads a paragraph.',
    buttonCtaDesign:
      'Sharp 4px-radius #502D82 primary buttons paired with soft #DDE6ED secondary buttons.',
    footerStructure:
      'Structured #2C2B2D charcoal footer housing multi-clinic addresses, referral PDFs, and academic links.',
    mobileResponsiveness:
      'Editorial split hero stacks cleanly above the clinician portrait with readable serif scaling.',
    animationsInteractions:
      'Dropdown navigation panels, site search overlay, and filterable physician/physio directory.',
    overallUxUi:
      'Superb typographic authority and editorial restraint—reinforces our choice of pairing Fraunces display serif with clean clinical sans for Sanmati.',
    architectureAudit: {
      homepage: 'Editorial serif hero + real clinical team portrait + integrated care overview.',
      aboutAndTeam: 'Detailed About Us & multidisciplinary clinician roster with academic credentials.',
      servicesAndDetail: 'Organized under For Patients covering Physiotherapy, Sports Medicine, Bracing, and Rehab.',
      bookingAndContact: 'Dedicated Referral Forms for doctors + Contact Us location directory.',
      supportingPages: 'Insurance guide, clinical research library, and patient events.',
    },
    scores: {
      industryRelevance: 82,
      visualDesign: 88,
      uxUiQuality: 84,
      architecture: 85,
      functionality: 78,
      projectSuitability: 80,
    },
    isTopFive: false,
  },
  {
    id: 'stone-clinic',
    name: 'The Stone Clinic',
    url: 'https://www.stoneclinic.com',
    country: 'United States',
    region: 'North America',
    industry: 'Orthopaedic Surgery & Biologic Rehabilitation',
    specialty: 'Sports Medicine',
    screenshotPath: '/src/assets/references/stone-clinic-home.jpg',
    visualIdentity:
      'Founder-led medical prestige combining crisp white headers, trustworthy forest green (#267424) for in-person bookings, deep clinical blue (#155388), and video-led storytelling.',
    homepageLayout:
      'Clean header with dual consultation CTAs -> Full-bleed founder-patient video hero -> Outcomes & Rehab philosophy -> Video Library -> Injury Symptom Checker -> Patient Stories.',
    navigationStructure:
      'Action-forward header prioritizing "Complimentary Virtual Consultation" (#155388) and "Book In-Person Visit" (#267424) above New Visitors, Resources, Physical Therapy, and About Us.',
    navItems: ['New Visitors', 'Resources', 'Physical Therapy', 'About Us', 'Book In-Person Visit'],
    palette: [
      { hex: '#267424', role: 'In-Person Booking Green' },
      { hex: '#155388', role: 'Clinical Blue & Footer' },
      { hex: '#FFFFFF', role: 'Clean Canvas' },
      { hex: '#222222', role: 'Primary Ink' },
      { hex: '#495057', role: 'Muted Slate Copy' },
    ],
    typography: {
      headingFont: 'Serif Hero + Helvetica Neue',
      bodyFont: 'Helvetica Neue',
      heroScale: 'Centered editorial serif welcome headline',
      notes: 'Classic editorial serif hero headline paired with neutral Helvetica Neue UI text.',
    },
    heroDesign:
      'Warm video-backed consultation frame featuring the lead doctor shaking hands with a recovering patient, centered welcome serif heading, and a play trigger ("Here’s How We Achieve Outcomes").',
    contentArrangement:
      'Content-rich educational hub integrating video rehabilitation explainers directly alongside clinical service descriptions.',
    imageryStyle:
      'Authentic doctor-patient rapport photography and structured rehabilitation video thumbnails.',
    buttonCtaDesign:
      'Semantic dual-color 4px buttons distinguishing in-person clinic visits (#267424) from remote consultations (#155388).',
    footerStructure:
      'Deep #155388 clinical blue footer housing San Francisco clinic address, video hub links, and doctor referrals.',
    mobileResponsiveness:
      'Adapts dual booking CTAs into clean full-width stacked actions on mobile viewports.',
    animationsInteractions:
      'Interactive Injury Symptom Checker, embedded outcome videos, and mega-menu navigation.',
    overallUxUi:
      'Gold standard for founder-led clinical authority and video-driven patient education—directly inspires how we showcase Dr. Harsha Yalgi’s existing YouTube channel on Sanmati’s site.',
    architectureAudit: {
      homepage: 'Founder-patient trust hero + outcome video + structured educational pathways.',
      aboutAndTeam: 'Dedicated "Meet Dr. Stone" founder biography and Physical Therapy team pages.',
      servicesAndDetail: 'Physical Therapy rehab protocols paired with Injury & Treatment Video Library.',
      bookingAndContact: 'Dual consultation pathways + New Visitors orientation page.',
      supportingPages: 'Injury Symptom Checker, patient outcome stories, and peer-reviewed resources.',
    },
    scores: {
      industryRelevance: 82,
      visualDesign: 82,
      uxUiQuality: 83,
      architecture: 86,
      functionality: 88,
      projectSuitability: 80,
    },
    isTopFive: false,
  },
  {
    id: 'the-lab-physio',
    name: 'The Lab Physio',
    url: 'https://thelabphysio.co.uk',
    country: 'United Kingdom',
    region: 'UK',
    industry: 'Sports & Spinal Physiotherapy Clinic',
    specialty: 'Spine & Chiropractic',
    screenshotPath: '/src/assets/references/the-lab-physio-home.jpg',
    visualIdentity:
      'High-contrast athletic performance studio pairing moody dark backdrops (#0D1414), vibrant emerald-teal (#009C8F), and bold geometric sans-serif typography.',
    homepageLayout:
      'Dark full-bleed gym/clinic hero -> Private insurance logo strip -> Conditions & Spinal services -> 3-clinic selector -> Client results & consultation CTA.',
    navigationStructure:
      'Transparent header over dark hero with About, Locations, Services, Conditions We Treat, Pricing, Blog, Contact, and crisp white Book Now button.',
    navItems: ['About', 'Locations', 'Services', 'Conditions We Treat', 'Pricing', 'Blog', 'Contact', 'Book Now'],
    palette: [
      { hex: '#0D1414', role: 'Dark Hero Canvas' },
      { hex: '#009C8F', role: 'Primary Emerald-Teal' },
      { hex: '#005C55', role: 'Deep Teal Hover' },
      { hex: '#FFFFFF', role: 'Light Section Canvas' },
      { hex: '#181818', role: 'Heading Charcoal' },
    ],
    typography: {
      headingFont: 'Poppins / Public Sans',
      bodyFont: 'Raleway',
      heroScale: 'Bold uppercase hero display',
      notes: 'High-impact athletic typography—energetic for young sports patients though slightly intense for elderly arthritis patients.',
    },
    heroDesign:
      'Dark performance-studio backdrop with bold "NO GUESSWORK" headline, teal subheadline, centered "Book Your Free Consultation" button, and Google 5-star + GBC accreditation badges.',
    contentArrangement:
      'Strong social-proof transition immediately below the fold ("Trusted by all major private health insurances").',
    imageryStyle:
      'High-contrast editorial studio photography with energetic coach-patient interaction.',
    buttonCtaDesign:
      'Crisp 6px-radius #009C8F button with subtle 1px white outline for contrast over dark backgrounds.',
    footerStructure:
      'Dark footer organizing 3 London clinic branches, conditions, and booking shortcuts.',
    mobileResponsiveness:
      'Clean responsive stacking with sticky Book Now access.',
    animationsInteractions:
      'Angled SVG section divider below hero, dropdown menus, and booking modal integration.',
    overallUxUi:
      'Confident outcomes-oriented messaging and strong "Conditions We Treat" taxonomy, though a calmer light-surface palette suits Sanmati’s broader multi-generational Hubballi demographic better.',
    architectureAudit: {
      homepage: 'Bold outcomes promise + free consultation CTA + accreditation & review badges.',
      aboutAndTeam: 'About Us & Meet The Team pages highlighting sports/spinal credentials.',
      servicesAndDetail: 'Separate dropdowns for Services vs Conditions We Treat.',
      bookingAndContact: 'Multi-clinic location pages with direct online booking.',
      supportingPages: 'Pricing, Private Healthcare Insurance guide, and clinical blog.',
    },
    scores: {
      industryRelevance: 84,
      visualDesign: 81,
      uxUiQuality: 78,
      architecture: 82,
      functionality: 79,
      projectSuitability: 76,
    },
    isTopFive: false,
  },
  {
    id: 'modern-physio',
    name: 'Modern Physiotherapy',
    url: 'https://modernphysio.com.au',
    country: 'Australia',
    region: 'Australia & NZ',
    industry: 'Boutique Musculoskeletal Physiotherapy',
    specialty: 'Physio & MSK',
    screenshotPath: '/src/assets/references/modern-physio-home.jpg',
    visualIdentity:
      'Warm boutique elegance pairing crisp white header space, deep charcoal navigation (#333333), understated champagne-gold accents (#CEA44A), and Gotham sans typography.',
    homepageLayout:
      '2-tier header (Logo + Phone + Book + Refer A Patient; dark nav strip) -> Full-width local team portrait hero -> Clinical philosophy -> Services -> Fees & Resources.',
    navigationStructure:
      'Compact 6-link dark bar (Home, Meet the Experts, Services, Fees, Resources, Contact) with dedicated "Book An Appointment" and "Refer A Patient" actions above.',
    navItems: ['Home', 'Meet the Experts', 'Services', 'Fees', 'Resources', 'Contact'],
    palette: [
      { hex: '#333333', role: 'Primary Charcoal' },
      { hex: '#CEA44A', role: 'Warm Boutique Gold' },
      { hex: '#F4F7FA', role: 'Soft Cool Canvas' },
      { hex: '#FFFFFF', role: 'Header & Card White' },
      { hex: '#666666', role: 'Muted Body Ink' },
    ],
    typography: {
      headingFont: 'Gotham Medium',
      bodyFont: 'Gotham Light',
      heroScale: 'Understated editorial brand lockup',
      notes: 'Clean luxury boutique feel; thin body weight requires careful contrast tuning on smaller screens.',
    },
    heroDesign:
      'Human-first full-bleed portrait of the actual 4-person clinical team photographed against the local Perth river skyline—immediately signals local roots and real people.',
    contentArrangement:
      'Streamlined single-clinic journey emphasizing clinician expertise, transparent fees, and GP referral convenience.',
    imageryStyle:
      'Natural daylight outdoor team photography establishing genuine neighborhood authenticity.',
    buttonCtaDesign:
      'Sharp 5px-radius #333333 charcoal buttons for Book An Appointment and Refer A Patient.',
    footerStructure:
      'Minimalist local clinic footer with South Perth address, phone, hours, and social links.',
    mobileResponsiveness:
      'Collapses top dual CTA bar neatly above mobile drawer navigation.',
    animationsInteractions:
      'Clean dropdown reveals and external online booking handoff.',
    overallUxUi:
      'Great lesson in local authenticity and adding a lightweight "For Referring Doctors" pathway—useful for Sanmati receiving orthopaedic referrals in Hubballi.',
    architectureAudit: {
      homepage: 'Team-first local hero + prominent dual Patient Booking & Doctor Referral buttons.',
      aboutAndTeam: 'Dedicated "Meet the Experts" clinician profile page.',
      servicesAndDetail: 'Concise Services dropdown tailored to an independent clinic.',
      bookingAndContact: 'Direct phone + Book An Appointment + Refer A Patient form.',
      supportingPages: 'Transparent Fees page and patient exercise Resources.',
    },
    scores: {
      industryRelevance: 82,
      visualDesign: 80,
      uxUiQuality: 78,
      architecture: 79,
      functionality: 74,
      projectSuitability: 84,
    },
    isTopFive: false,
  },
  {
    id: 'spinalogy',
    name: 'Spinalogy Clinic',
    url: 'https://www.spinalogy.com',
    country: 'India (Pune, Maharashtra)',
    region: 'India',
    industry: 'Non-Surgical Spine, Joint & Pain Clinic',
    specialty: 'Spine & Chiropractic',
    screenshotPath: '/src/assets/references/spinalogy-home.jpg',
    visualIdentity:
      'Clinical Indian healthcare blue (#004590) and bright action green (#36C166) built on clean white sections with Poppins typography.',
    homepageLayout:
      'Top appointment-only bar -> Nav with Call Us + Book buttons -> Patient outcome hero -> Bold 50,000+ non-surgical stats ribbon -> Conditions We Treat grid -> Team & FAQs.',
    navigationStructure:
      '5 main items (About, Services, Conditions, Resources, Contact Us) flanked by green Call Us and blue Book An Appointment buttons.',
    navItems: ['About', 'Services', 'Conditions', 'Resources', 'Contact Us', 'Book An Appointment'],
    palette: [
      { hex: '#004590', role: 'Primary Clinical Navy-Blue' },
      { hex: '#36C166', role: 'Call & WhatsApp Green' },
      { hex: '#007BFF', role: 'Booking Action Blue' },
      { hex: '#FFFFFF', role: 'Primary Surface' },
      { hex: '#273945', role: 'Dark Copy Ink' },
    ],
    typography: {
      headingFont: 'Poppins',
      bodyFont: 'Poppins',
      heroScale: '38px desktop H1',
      notes: 'Clean Poppins scale, though the dark-blue stat banner uses low-contrast text that we explicitly avoid in our blueprint.',
    },
    heroDesign:
      'Patient-quote hero highlighting non-surgical back pain & disc bulge relief, followed directly by a 50,000+ patients treated banner.',
    contentArrangement:
      'Clear non-surgical spine narrative tailored to Indian patients fearful of spine surgery—directly relevant to Sanmati’s slip-disc and sciatica audience.',
    imageryStyle:
      'Real Indian patient portraits and clean vector condition icons.',
    buttonCtaDesign:
      'Dual-action 6px buttons (green Call Us + blue Book An Appointment) plus floating WhatsApp bubble.',
    footerStructure:
      'Pune clinic address, consultation hours, condition shortcuts, and quick enquiry form.',
    mobileResponsiveness:
      'Stacks cleanly on mobile with instant WhatsApp and Click-to-Call triggers.',
    animationsInteractions:
      'Hero quote slider, condition hover cards, and FAQ accordions.',
    overallUxUi:
      'Strong Indian spine-care messaging and FAQ architecture, though visual contrast on its stat band shows why strict WCAG contrast discipline is vital.',
    architectureAudit: {
      homepage: 'Non-surgical positioning + patient trust quote + Conditions We Treat entry.',
      aboutAndTeam: 'Dedicated Our Philosophy and Our Team pages.',
      servicesAndDetail: 'Clear separation between Investigations, Non-Surgical Treatments, and Conditions.',
      bookingAndContact: 'Consultation-by-appointment banner + Contact Us + WhatsApp.',
      supportingPages: 'Dedicated /faqs page and patient education resources.',
    },
    scores: {
      industryRelevance: 86,
      visualDesign: 72,
      uxUiQuality: 75,
      architecture: 80,
      functionality: 75,
      projectSuitability: 84,
    },
    isTopFive: false,
  },
  {
    id: 'liveactive',
    name: 'LiveActive Sport Medicine',
    url: 'https://liveactivesportmed.com',
    country: 'Canada',
    region: 'North America',
    industry: 'Sport Medicine & Manual Physiotherapy',
    specialty: 'Sports Medicine',
    screenshotPath: '/src/assets/references/liveactive-home.jpg',
    visualIdentity:
      'Minimalist editorial studio palette combining deep navy (#1E336A), muted warm grey (#EEEEEC), restrained golden-yellow accents (#FDB92E), and calm monochrome clinical imagery.',
    homepageLayout:
      'Navy locations ribbon -> Transparent minimal nav -> Full-bleed monochrome treatment hero -> Core services -> Specialty programs -> Blog & Online Booking.',
    navigationStructure:
      '6 ultra-minimal links (Home, About, Services, Programs, Blog, Book Online) beneath a slim dark locations strip.',
    navItems: ['Home', 'About', 'Services', 'Programs', 'Blog', 'Book Online'],
    palette: [
      { hex: '#1E336A', role: 'Primary Studio Navy' },
      { hex: '#FDB92E', role: 'Accent Gold Underline' },
      { hex: '#EEEEEC', role: 'Warm Stone Canvas' },
      { hex: '#181818', role: 'Primary Ink' },
      { hex: '#FFFFFF', role: 'Hero Text & Cards' },
    ],
    typography: {
      headingFont: 'Open Sans (Bold Italic)',
      bodyFont: 'Yantramanav',
      heroScale: '56px desktop H1',
      notes: 'Clean active typography with restrained gold active-link underlines.',
    },
    heroDesign:
      'Calm monochrome photograph of hands-on shoulder assessment on the left, balanced with right-aligned display headline and single navy "Book an Appointment" pill.',
    contentArrangement:
      'Minimalist uncluttered vertical rhythm avoiding crowded grids.',
    imageryStyle:
      'Desaturated monochrome clinical photography projecting calm focus and craftsmanship.',
    buttonCtaDesign:
      'High-contrast rounded-full #1E336A button with generous horizontal padding.',
    footerStructure:
      'Clean white footer with clinic locations, hours, and booking link.',
    mobileResponsiveness:
      'Lightweight layout loads swiftly and collapses cleanly on mobile.',
    animationsInteractions:
      'Subtle underline indicators and smooth section scroll.',
    overallUxUi:
      'Admirable visual restraint and calm hands-on photography, though slightly sparse on immediate above-the-fold social proof and service taxonomy.',
    architectureAudit: {
      homepage: 'Minimal monochrome hands-on hero + single primary booking CTA.',
      aboutAndTeam: 'About LiveActive + Team + Community Partners.',
      servicesAndDetail: 'Location-specific physiotherapy and specialty rehab program pages.',
      bookingAndContact: 'Direct Book Online link in header and hero.',
      supportingPages: 'Clinical blog and athlete program guides.',
    },
    scores: {
      industryRelevance: 79,
      visualDesign: 84,
      uxUiQuality: 80,
      architecture: 76,
      functionality: 74,
      projectSuitability: 78,
    },
    isTopFive: false,
  },
  {
    id: 'the-physio-institute',
    name: 'The Physio Institute',
    url: 'https://www.thephysioinstitute.co.nz',
    country: 'New Zealand',
    region: 'Australia & NZ',
    industry: 'Independent Sports & Musculoskeletal Physiotherapy',
    specialty: 'Physio & MSK',
    screenshotPath: '/src/assets/references/the-physio-institute-home.jpg',
    visualIdentity:
      'Warm boutique minimalism built on deep petrol-teal (#022F3B), warm copper-ochre links (#CD7E2F), pure white header, and sunlit movement photography.',
    homepageLayout:
      'White 5-link header with outlined Book Now button -> Full-bleed sunlit runner hero -> "RELIEVE. RESTORE. ENHANCE." philosophy -> Services -> Meet Our Team -> Contact.',
    navigationStructure:
      'Ultra-simple 5-link single-clinic nav (Home, About, Meet Our Team, Physio Services, Contact) + outlined Book Now pill.',
    navItems: ['HOME', 'ABOUT', 'MEET OUR TEAM', 'PHYSIO SERVICES', 'CONTACT', 'BOOK NOW'],
    palette: [
      { hex: '#022F3B', role: 'Deep Petrol Teal' },
      { hex: '#CD7E2F', role: 'Warm Copper Accent' },
      { hex: '#242424', role: 'Primary Body Ink' },
      { hex: '#FFFFFF', role: 'Clean Canvas' },
    ],
    typography: {
      headingFont: 'Custom Geometric Sans',
      bodyFont: 'Arial / Sans-Serif',
      heroScale: '57px desktop display',
      notes: 'Clean tracked uppercase navigation paired with concise 3-word positioning.',
    },
    heroDesign:
      'Full-bleed golden-hour running imagery creating an aspirational, recovery-oriented first impression.',
    contentArrangement:
      'Compact single-clinic architecture easy for patients to browse in under two minutes.',
    imageryStyle:
      'Warm golden-hour active lifestyle photography.',
    buttonCtaDesign:
      'Minimalist 1px outlined pill button in header and solid #022F3B Book Online buttons below.',
    footerStructure:
      'Compact clinic hours, Nelson location map, and direct contact info.',
    mobileResponsiveness:
      'Simple stacked mobile layout with quick Book Now access.',
    animationsInteractions:
      'Subtle angled section dividers and embedded booking service selector.',
    overallUxUi:
      'Demonstrates the power of disciplined 5-item navigation for a single-location clinic, though lacks rich above-the-fold copy and condition depth.',
    architectureAudit: {
      homepage: 'Minimalist lifestyle hero + 3-word mission statement + quick service cards.',
      aboutAndTeam: 'Dedicated About and Meet Our Team pages.',
      servicesAndDetail: 'Concise Physio Services overview tailored to a local community.',
      bookingAndContact: 'Direct /services-booking page and contact details.',
      supportingPages: 'Compact local clinic information without unnecessary bloat.',
    },
    scores: {
      industryRelevance: 78,
      visualDesign: 79,
      uxUiQuality: 76,
      architecture: 74,
      functionality: 72,
      projectSuitability: 80,
    },
    isTopFive: false,
  },
  {
    id: 'champion-pt',
    name: 'Champion PT & Performance',
    url: 'https://championptandperformance.com',
    country: 'United States',
    region: 'North America',
    industry: 'Physical Therapy & Athletic Performance',
    specialty: 'Sports Medicine',
    screenshotPath: '/src/assets/references/champion-pt-home.jpg',
    visualIdentity:
      'High-energy athletic brand pairing bold crimson (#B22927), stark charcoal (#181818), off-white surfaces (#FAFAFA), and condensed Oswald headlines.',
    homepageLayout:
      'Utility social/schedule strip -> Crisp white nav with red Get Started CTA -> Bold athletic hero -> "HOW CAN WE HELP?" goal-selector -> Programs -> Results.',
    navigationStructure:
      '5 streamlined program links (Physical Therapy, Sports Performance, Adult Fitness, Online Training, Info) + red GET STARTED button.',
    navItems: ['Physical Therapy', 'Sports Performance', 'Adult Fitness', 'Online Training', 'Info', 'GET STARTED'],
    palette: [
      { hex: '#B22927', role: 'Primary Athletic Crimson' },
      { hex: '#181818', role: 'High-Contrast Dark' },
      { hex: '#FAFAFA', role: 'Clean Light Canvas' },
      { hex: '#4D4D4D', role: 'Body Copy Slate' },
      { hex: '#FFFFFF', role: 'Header White' },
    ],
    typography: {
      headingFont: 'Oswald (Condensed Bold)',
      bodyFont: 'Roboto',
      heroScale: 'Bold condensed display uppercase',
      notes: 'High-octane sports typography great for athletes, though crimson + condensed uppercase feels too aggressive for a calm family/senior physiotherapy clinic.',
    },
    heroDesign:
      'Dark athletic turf backdrop with bold centered slogan ("IF YOU HAVE A BODY, YOU’RE AN ATHLETE") and single crimson CTA.',
    contentArrangement:
      'Strong "HOW CAN WE HELP?" audience segmentation directly below the hero.',
    imageryStyle:
      'Moody athletic training photography (note: a broken white-logo image in the live hero highlights the value of strict asset verification).',
    buttonCtaDesign:
      'Crisp 3px-radius #B22927 solid buttons with clear uppercase labels.',
    footerStructure:
      'Multi-column Boston clinic info, program shortcuts, and newsletter.',
    mobileResponsiveness:
      'Clean mobile collapse with prominent Get Started CTA.',
    animationsInteractions:
      'Hover card reveals and structured program intake form.',
    overallUxUi:
      'Great "How Can We Help?" goal-based segmentation, but its aggressive crimson sports aesthetic is less aligned with Sanmati’s calm hydrotherapy and spine care identity.',
    architectureAudit: {
      homepage: 'High-energy tagline + immediate goal-based pathway selector.',
      aboutAndTeam: 'The Champion Difference & clinician roster.',
      servicesAndDetail: 'Dedicated Physical Therapy vs Adult Fitness tracks.',
      bookingAndContact: 'Single unified Get Started intake funnel.',
      supportingPages: 'Performance blog and patient testimonials.',
    },
    scores: {
      industryRelevance: 76,
      visualDesign: 74,
      uxUiQuality: 76,
      architecture: 78,
      functionality: 75,
      projectSuitability: 68,
    },
    isTopFive: false,
  },
  {
    id: 'mission-health',
    name: 'Mission Health',
    url: 'https://www.missionhealth.co.in',
    country: 'India (Ahmedabad, Gujarat)',
    region: 'India',
    industry: 'Super-Speciality Physiotherapy, Spine & Neuro Rehab',
    specialty: 'Spine & Chiropractic',
    screenshotPath: '/src/assets/references/mission-health-home.jpg',
    visualIdentity:
      'Bold corporate Indian healthcare driven by pure white surfaces, vibrant crimson-orange (#E11D31), dark charcoal (#212529), and Poppins sans.',
    homepageLayout:
      'White logo/nav header -> Split corporate banner -> "Who are we?" overview -> Joint-specific Clinics (Spine, Shoulder, Knee, Hip) -> Technology & Robotics -> Testimonials.',
    navigationStructure:
      '7 discipline items (Physiotherapy & Rehab, Ability Clinic, Technology, Robotics, Rehab Tourism, Fitness, Medical Gym) with joint-specific dropdown clinics.',
    navItems: ['Physiotherapy & Rehab', 'Ability Clinic', 'Technology', 'Robotics', 'Rehab Tourism', 'Fitness', 'Medical Gym'],
    palette: [
      { hex: '#E11D31', role: 'Primary Brand Crimson' },
      { hex: '#212529', role: 'Primary Heading Ink' },
      { hex: '#3E3E3E', role: 'Footer Slate' },
      { hex: '#FFFFFF', role: 'Primary Canvas' },
      { hex: '#0D6EFD', role: 'Utility Link Blue' },
    ],
    typography: {
      headingFont: 'Poppins',
      bodyFont: 'Poppins',
      heroScale: '42px desktop H1',
      notes: 'Clean Poppins hierarchy, though promotional graphic banners reduce editorial calmness.',
    },
    heroDesign:
      'Split layout pairing bold headline and rounded "Get in Touch" button with a brand graphic; floating right-side Call, WhatsApp, and Pay Online tabs.',
    contentArrangement:
      'Joint-by-joint sub-clinic architecture (Spine Clinic, Shoulder Clinic, Knee Clinic, Foot Clinic) helps Indian patients self-diagnose where to click.',
    imageryStyle:
      'Mix of modern clinic interiors and promotional red graphic illustrations.',
    buttonCtaDesign:
      'Rounded-full #E11D31 primary buttons plus persistent right-edge Call and WhatsApp icons.',
    footerStructure:
      'Dark #3E3E3E multi-column footer with Gujarat branch addresses and feedback links.',
    mobileResponsiveness:
      'Responsive grid with floating phone/WhatsApp shortcuts.',
    animationsInteractions:
      'Hero carousel arrows, sticky side Pay Online tab, and joint-clinic dropdowns.',
    overallUxUi:
      'Useful Indian benchmark for joint-specific clinic navigation (Spine/Knee/Shoulder), though overly promotional graphics and red urgency accents lack the serene sophistication we want for Sanmati.',
    architectureAudit: {
      homepage: 'Super-speciality positioning + joint-specific clinic entry points.',
      aboutAndTeam: 'Who Are We + clinical leadership overview.',
      servicesAndDetail: 'Dedicated Spine Clinic, Knee Clinic, and Shoulder Clinic pages.',
      bookingAndContact: 'Get in Touch CTA + sticky Call/WhatsApp buttons.',
      supportingPages: 'Technology showcase and patient feedback section.',
    },
    scores: {
      industryRelevance: 82,
      visualDesign: 68,
      uxUiQuality: 71,
      architecture: 78,
      functionality: 74,
      projectSuitability: 74,
    },
    isTopFive: false,
  },
];

export const COMPONENT_INSPIRATION_MAP: ComponentInspirationPick[] = [
  {
    component: 'Overall Visual Identity, Typography & Calm Palette',
    referenceSiteId: 'bodyset',
    referenceSiteName: 'Bodyset (UK)',
    referenceUrl: 'https://www.bodyset.co.uk',
    adoptedPattern:
      'Editorial italic-serif + clean sans pairing, deep forest/slate header contrast, serene sage-tinted surfaces, and natural-light clinical photography.',
    sanmatiAdaptation:
      'Adapt into Sanmati’s Warm Paper (#FBF9F5) + Deep Forest Clinical Ink (#14532D) + Aquatic Pool Teal (#0D7490) system using Fraunces + Plus Jakarta Sans.',
  },
  {
    component: 'Hero Trust Ribbon & Condition Detail Sidebar',
    referenceSiteId: 'complete-physio',
    referenceSiteName: 'Complete Physio (UK)',
    referenceUrl: 'https://complete-physio.co.uk',
    adoptedPattern:
      'Above-the-fold metric strip (experience, reviews, rating) and sticky right-hand "Book an appointment" sidebar beside condition guides.',
    sanmatiAdaptation:
      'Showcase Sanmati’s verified 10+ Years Experience, 4.8★ (200+ Reviews), Dedicated Indoor Aqua Pool, and sticky Keshwapur appointment card on Back Pain / Knee OA / Disc Bulge pages.',
  },
  {
    component: 'Indoor Aqua Therapy / Hydrotherapy Specialty Page',
    referenceSiteId: 'sportsmed',
    referenceSiteName: 'Sportsmed (Australia)',
    referenceUrl: 'https://www.sportsmed.com.au/our-services/hydrotherapy/',
    adoptedPattern:
      'Dedicated aquatic hero, split "About Hydrotherapy" clinical overview, pre-pool assessment protocol, and multi-session clarity.',
    sanmatiAdaptation:
      'Elevate Indoor Aqua Therapy as Sanmati’s #1 signature showcase with buoyancy benefits, arthritis/post-op suitability, pool safety checklist, and real pool gallery (complemented by Hydro at Waverley’s FAQs).',
  },
  {
    component: 'Individual Service Switcher & Transparent Clinic Scale',
    referenceSiteId: 'west1-physio',
    referenceSiteName: 'West 1 Health (UK)',
    referenceUrl: 'https://www.west1physio.com/service/physiotherapy-harley-street',
    adoptedPattern:
      'Sticky left-hand "All Services" menu on treatment pages + clean single-clinic header without corporate bloat.',
    sanmatiAdaptation:
      'Enable effortless 1-click switching across Sanmati’s 6 core modalities (Physiotherapy, Aqua Therapy, Chiropractic, Acupuncture, Spine/Joint Rehab, Therapeutic Diet).',
  },
  {
    component: 'Indian Clinic Contact, +91 Callback & WhatsApp Flow',
    referenceSiteId: 'physiotattva',
    referenceSiteName: 'Physiotattva (Bengaluru, India)',
    referenceUrl: 'https://www.physiotattva.com/contact-us',
    adoptedPattern:
      '2-column contact page pairing structured Call/Address/Timings cards with a low-friction +91 callback request form and floating Call + WhatsApp triggers.',
    sanmatiAdaptation:
      'Tailor to Keshwapur, Hubballi with +91 98447 64551 click-to-call, pre-filled WhatsApp enquiry, Shanti Nagar landmark directions, and simple slot-preference request form.',
  },
  {
    component: 'Doctor-Led Exercise & Recovery Video Library',
    referenceSiteId: 'stone-clinic',
    referenceSiteName: 'The Stone Clinic (USA)',
    referenceUrl: 'https://www.stoneclinic.com',
    adoptedPattern:
      'Integrates founder-led clinical videos directly into patient education and condition recovery pages.',
    sanmatiAdaptation:
      'Transform Dr. Harsha Yalgi’s existing @SanmatiPhysiotherapyClinic YouTube videos into a categorized, searchable Rehab Video Library on the clinic website.',
  },
];
