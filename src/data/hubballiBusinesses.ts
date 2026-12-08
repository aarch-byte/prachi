import type {
  BusinessRecord,
  TopFiveEvaluation,
  TopTenDossier,
} from '../types/research';

export const HUBBALLI_EDITORIAL_IMAGES = {
  heroStreetscape: '/src/assets/images/hero_hubballi_editorial_1796722420432.jpg',
  hydrotherapyConcept: '/src/assets/images/spotlight_hydrotherapy_rehab_1796722423860.jpg',
  hospiceGardenConcept: '/src/assets/images/spotlight_palliative_garden_1796722423003.jpg',
} as const;

export const HUBBALLI_BUSINESSES: BusinessRecord[] = [
  // =========================================================================
  // GROUP 1: HEALTHCARE AND MEDICAL BUSINESSES (8)
  // =========================================================================
  {
    id: 'sanmati-physiotherapy',
    name: 'Sanmati Physiotherapy Clinic',
    group: 'Healthcare and Medical',
    category: 'Physiotherapy, Hydrotherapy & Spine Rehab',
    address: 'Plot No. 9, Shanti Nagar, Keshwapur, Hubballi, Karnataka 580023',
    locality: 'Shanti Nagar, Keshwapur',
    city: 'Hubballi',
    servicesOffered: [
      'Advanced Physiotherapy & Musculoskeletal Rehabilitation',
      'Indoor Aqua Therapy / Hydrotherapy Pool Sessions',
      'Chiropractic Adjustments & Spinal Mobilization',
      'Acupuncture & Electrotherapy',
      'Rehabilitation for Back Pain, Cervical Disc Bulge, Knee Osteoarthritis & Frozen Shoulder',
      'Therapeutic Diet Planning',
    ],
    yearEstablished: 'Circa 2015 (8–10+ years of verified local practice)',
    ownerOrFounder: 'Dr. Harsha Bharatraj Yalgi (BPT, MHM)',
    phone: '+91 98447 64551',
    email: 'Unavailable in public records',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Sanmati+Physiotherapy+Clinic+Shanti+Nagar+Keshwapur+Hubballi',
    socialMediaLinks: [
      {
        platform: 'YouTube',
        label: '@SanmatiPhysiotherapyClinic',
        url: 'https://www.youtube.com/@SanmatiPhysiotherapyClinic',
      },
      {
        platform: 'Facebook',
        label: 'facebook.com/sanmati.physiotherapy',
        url: 'https://www.facebook.com/sanmati.physiotherapy',
      },
    ],
    officialWebsiteUrl: null,
    websiteStatus: 'B',
    websiteAuditNotes:
      'Verified across Google, Justdial, Apollo 24/7, Facebook, and YouTube. Operates an active YouTube demonstration channel and Facebook page, but has NO dedicated official domain or clinic website.',
    operatingEvidence:
      'Active YouTube channel publishing clinical exercise and aqua-therapy demonstrations, 4.7–4.8★ rating across 200+ patient reviews on Justdial, and active Apollo 24/7 and directory listings.',
    uniqueness:
      'One of the very few independent physiotherapy clinics in Hubballi equipped with an indoor hydrotherapy / aqua-therapy pool alongside chiropractic, acupuncture, and spine rehabilitation.',
    websiteOpportunity: 'Very High',
    websiteOpportunitySummary:
      'Flagship MBBS-aligned clinical project: anatomical condition guides, hydrotherapy eligibility education, structured video library, and direct appointment inquiries.',
    isTopTen: true,
    topTenRank: 1,
    isTopFive: true,
    sources: [
      {
        label: 'YouTube · Sanmati Physiotherapy Clinic Hubli',
        url: 'https://www.youtube.com/@SanmatiPhysiotherapyClinic',
      },
      {
        label: 'Facebook · Sanmati Physiotherapy',
        url: 'https://www.facebook.com/sanmati.physiotherapy',
      },
      {
        label: 'Justdial · Sanmati Physiotherapy Keshwapur',
        url: 'https://www.justdial.com/Hubli/Physiotherapy-Centres',
      },
      {
        label: 'Apollo 24/7 · Dr. Harsha Bharatraj Yalgi Profile',
        url: 'https://www.apollo247.com',
      },
    ],
    healthcareEvaluation: {
      medicalRelevance:
        'Directly integrates orthopedics, physical medicine & rehabilitation (PMR), neuro-musculoskeletal biomechanics, hydrostatics of aquatic exercise, and non-surgical spine care.',
      patientEducationPotential:
        'High need in Hubballi for clear, non-alarmist guidance on lumbar/cervical disc prolapse, knee osteoarthritis load reduction via buoyancy, and post-arthroplasty recovery timelines.',
      accessibilityAndAffordability:
        'Neighborhood standalone practice in Keshwapur making specialized aqua-rehab accessible outside expensive metro tertiary hospitals.',
      publicHealthImportance:
        'Addresses Karnataka’s rising burden of sedentary cervical/lumbar spondylosis, geriatric osteoarthritis mobility loss, and post-stroke rehabilitation.',
      proposedClinicalFeatures: [
        'Anatomy-indexed condition guide (Spine, Knee, Shoulder, Neuro-rehab)',
        'Hydrotherapy suitability & contraindication patient checklist',
        'Verified clinician profile (Dr. Harsha Bharatraj Yalgi, BPT, MHM)',
        'Curated home-exercise safety videos linked from existing clinic YouTube',
        'Structured appointment & physiotherapy assessment enquiry form',
      ],
    },
  },
  {
    id: 'mohan-skin-care',
    name: 'Mohan Skin Care Clinic',
    group: 'Healthcare and Medical',
    category: 'Clinical Dermatology & Trichology',
    address:
      'No. 22, 2nd Floor, Kataria Trade Centre, Above Airtel Office, Koppikar Road, Hubballi, Karnataka 580020',
    locality: 'Koppikar Road, New Hubli',
    city: 'Hubballi',
    servicesOffered: [
      'Clinical Dermatology Consultations',
      'Acne, Pigmentation & Dark Spot Management',
      'Eczema, Contact Dermatitis & Skin Allergy Diagnosis',
      'Hair Fall, Dandruff & Scalp Health Treatments',
    ],
    yearEstablished: 'Unavailable in public records',
    ownerOrFounder: 'Dr. Mohan Shendre (MBBS, MD Dermatology, DNB)',
    phone: '+91 99645 19764',
    email: 'Unavailable in public records',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Mohan+Skin+Care+Clinic+Kataria+Trade+Centre+Koppikar+Road+Hubballi',
    socialMediaLinks: [],
    officialWebsiteUrl: null,
    websiteStatus: 'A',
    websiteAuditNotes:
      'Verified across Google, Justdial, Practo, Apollo 24/7, and Eka.care. Zero official website and zero dedicated clinic social media handles found.',
    operatingEvidence:
      'Active physician listings across Practo, Apollo 24/7, Eka.care, and Justdial with verified Koppikar Road clinic address and active contact line.',
    uniqueness:
      'Credentialed specialist clinical dermatology practice (MBBS, MD, DNB) focused on evidence-based skin and scalp disease diagnosis in central Hubballi rather than commercial salon packages.',
    websiteOpportunity: 'Very High',
    websiteOpportunitySummary:
      'Complete zero-to-one digital foundation for an MD/DNB dermatologist, countering misinformation around over-the-counter steroid creams.',
    isTopTen: true,
    topTenRank: 4,
    isTopFive: true,
    sources: [
      {
        label: 'Practo · Dr. Mohan Shendre Hubballi',
        url: 'https://www.practo.com',
      },
      {
        label: 'Apollo 24/7 · Mohan Skin Care Clinic',
        url: 'https://www.apollo247.com',
      },
      {
        label: 'Eka.care · Dr. Mohan Shendre Listing',
        url: 'https://www.eka.care',
      },
      {
        label: 'Justdial · Koppikar Road Hubballi',
        url: 'https://www.justdial.com',
      },
    ],
    healthcareEvaluation: {
      medicalRelevance:
        'Core clinical dermatology and venereology covering inflammatory, infectious, allergic, and follicular disorders prevalent in North Karnataka’s warm semi-arid climate.',
      patientEducationPotential:
        'Exceptional scope to educate patients against unsupervised topical steroid abuse (tinea incognito), proper sunscreen usage, and chronic eczema triggers.',
      accessibilityAndAffordability:
        'Centrally situated on Koppikar Road near Hubballi Junction, easily accessible to semi-urban and rural referral patients arriving by bus or rail.',
      publicHealthImportance:
        'Combats widespread fungal resistance and self-medication harms by directing patients to a qualified MD/DNB specialist.',
      proposedClinicalFeatures: [
        'Verified specialist credentials & consultation schedule',
        'Patient skin-condition library (Acne, Eczema, Contact Dermatitis, Scalp Care)',
        'Public health advisory on OTC steroid-cream safety',
        'First-visit preparation guide (bringing prior prescriptions/creams)',
        'Koppikar Road landmark map & appointment request form',
      ],
    },
  },
  {
    id: 'hubli-lions-blood-bank',
    name: 'Hubli Lions Blood Bank',
    group: 'Healthcare and Medical',
    category: 'Charitable 24/7 Blood Bank',
    address:
      'CTS No. 440, Ward No. 1, Ground Floor, Vivekananda General Hospital Compound, Deshpande Nagar, Hubballi, Karnataka 580029',
    locality: 'Deshpande Nagar',
    city: 'Hubballi',
    servicesOffered: [
      '24/7 Charitable Whole Blood Storage & Issue',
      'Voluntary Blood Donor Screening & Collection',
      'Emergency Hospital Transfusion Support',
    ],
    yearEstablished: 'Unavailable in public records',
    ownerOrFounder: 'Lions Club of Hubli (Charitable Trust)',
    phone: '0836-2258080 / +91 94480 07249',
    email: 'dwdhublilionbb@gmail.com',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Hubli+Lions+Blood+Bank+Vivekananda+General+Hospital+Deshpande+Nagar+Hubballi',
    socialMediaLinks: [],
    officialWebsiteUrl: null,
    websiteStatus: 'A',
    websiteAuditNotes:
      'No standalone official website exists. Public contact details are scattered across third-party blood directories (GetBlood.in) and Lions Club e-clubhouse references.',
    operatingEvidence:
      'Listed as an active 24/7 charitable blood service inside Vivekananda General Hospital Compound on GetBlood.in with verified landline, mobile, and email.',
    uniqueness:
      'Central Deshpande Nagar 24/7 charitable blood centre serving emergency surgical, obstetric, and trauma patients across Hubballi’s primary clinic belt.',
    websiteOpportunity: 'Very High',
    websiteOpportunitySummary:
      'Urgent civic utility site: interactive donor eligibility check, blood-group compatibility reference, college camp scheduling, and instant emergency helplines.',
    isTopTen: true,
    topTenRank: 5,
    isTopFive: true,
    sources: [
      {
        label: 'GetBlood.in · Hubli Lions Blood Bank Registry',
        url: 'https://getblood.in',
      },
      {
        label: 'Lions e-Clubhouse · Hubli District Reference',
        url: 'https://www.e-clubhouse.org',
      },
    ],
    healthcareEvaluation: {
      medicalRelevance:
        'Transfusion medicine, hematology, NACO voluntary donor eligibility protocols, and safe blood-banking awareness.',
      patientEducationPotential:
        'Clears widespread myths about blood donation weakness, clarifies hemoglobin and interval rules, and guides patient families on blood requisition procedures.',
      accessibilityAndAffordability:
        'Charitable Lions service operating 24/7 inside a central hospital compound in Deshpande Nagar.',
      publicHealthImportance:
        'Sustains voluntary non-remunerated blood donation among Hubballi’s large college student population (KIMS, KLE Tech, PC Jabin, BVB).',
      proposedClinicalFeatures: [
        'One-tap 24/7 emergency phone & exact Vivekananda Hospital gate directions',
        'Interactive voluntary donor eligibility self-checker (age, weight, interval)',
        'ABO/Rh compatibility reference chart & requisition checklist for attendants',
        'College & corporate blood camp booking request form',
        'Transparent scope note clarifying whole-blood vs. component availability',
      ],
    },
  },
  {
    id: 'eye-care-opticals-karwar-rd',
    name: 'Eye Care Opticals',
    group: 'Healthcare and Medical',
    category: 'Optometry & Optical Dispensing',
    address: 'No. 6, Near ESI Hospital, Karwar Road, Hubballi, Karnataka 580024',
    locality: 'Karwar Road (Near ESI Hospital)',
    city: 'Hubballi',
    servicesOffered: [
      'Vision Testing & Eye Examinations',
      'Prescription Eyewear Dispensing',
      'Contact Lens Fitting',
      'Optical Frames & Sunglasses Retail',
    ],
    yearEstablished: 'Unavailable in public records',
    ownerOrFounder: 'Unavailable in public records',
    phone: 'Listed via local directory (no fixed public portal line)',
    email: 'Unavailable in public records',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Eye+Care+Opticals+Near+ESI+Hospital+Karwar+Road+Hubballi',
    socialMediaLinks: [],
    officialWebsiteUrl: null,
    websiteStatus: 'A',
    websiteAuditNotes:
      'Verified no standalone official website. Present exclusively via local Justdial directory listings.',
    operatingEvidence:
      'Active local Justdial storefront listing at No. 6, Near ESI Hospital, Karwar Road, Hubballi 580024.',
    uniqueness:
      'Accessible neighborhood optometry and optical dispensing point directly beside ESI Hospital, serving insured industrial workers and Old Hubli–Karwar Road households.',
    websiteOpportunity: 'Moderate',
    websiteOpportunitySummary:
      'Clean local vision-care brochure site with eye-strain awareness, prescription reading guides, and walk-in timing visibility.',
    isTopTen: false,
    isTopFive: false,
    sources: [
      {
        label: 'Justdial · Eye Care Opticals Karwar Road Hubballi',
        url: 'https://www.justdial.com',
      },
    ],
    healthcareEvaluation: {
      medicalRelevance:
        'Refractive error screening (myopia, hypermetropia, presbyopia, astigmatism) and occupational eye-protection awareness.',
      patientEducationPotential:
        'Helps patients understand lens prescriptions (SPH/CYL/AXIS) and warns when red-flag ocular symptoms require an ophthalmologist rather than an optical store.',
      accessibilityAndAffordability:
        'Serves working-class and ESI-affiliated families along the Karwar Road corridor.',
      publicHealthImportance:
        'Supports early detection of uncorrected refractive errors among school children and industrial workers.',
      proposedClinicalFeatures: [
        'Plain-language guide to reading an eye prescription',
        'Digital eye strain & workplace safety tips',
        'Walk-in vision test hours and Karwar Road landmark directions',
      ],
    },
  },
  {
    id: 'nirmaya-ayurveda-vidyanagar',
    name: 'Nirmaya Multispeciality Ayurveda & Panchakarma Center',
    group: 'Healthcare and Medical',
    category: 'Ayurveda & Panchakarma Therapy',
    address:
      '1st Floor, Preeti Ashiyana Building, Near Shirur Park Circle, Vidyanagar, Hubballi, Karnataka 580021',
    locality: 'Shirur Park Circle, Vidyanagar',
    city: 'Hubballi',
    servicesOffered: [
      'Ayurvedic Physician Consultations',
      'Classical Panchakarma Detoxification Therapies',
      'Chronic Lifestyle & Joint Wellness Programs',
      'Customized Traditional Herbal Formulations',
    ],
    yearEstablished: 'Unavailable in public records',
    ownerOrFounder: 'Dr. Sharanprasad Kolliyavar',
    phone: 'Routed via Practo / Justdial aggregator listings',
    email: 'Unavailable in public records',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Nirmaya+Multispeciality+Ayurveda+Panchakarma+Center+Shirur+Park+Vidyanagar+Hubballi',
    socialMediaLinks: [],
    officialWebsiteUrl: null,
    websiteStatus: 'E',
    websiteAuditNotes:
      'Local Vidyanagar clinic relies on Practo, Justdial, and Lybrate. A similarly named domain (niramayaayurved.in) appears in search results, but attribution to Dr. Sharanprasad Kolliyavar’s Hubballi clinic could not be definitively confirmed—classified conservatively as Category E.',
    operatingEvidence:
      'Active doctor and clinic profiles on Practo, Lybrate, and Justdial with verified Preeti Ashiyana Building, Shirur Park Circle address.',
    uniqueness:
      'Doctor-led classical Panchakarma and chronic-care Ayurveda clinic positioned right in Vidyanagar’s residential and university neighborhood.',
    websiteOpportunity: 'High',
    websiteOpportunitySummary:
      'Needs an unambiguous, verified Hubballi clinic web presence explaining authentic physician-supervised Panchakarma preparation and realistic wellness timelines.',
    isTopTen: false,
    isTopFive: false,
    sources: [
      { label: 'Practo · Dr. Sharanprasad Kolliyavar', url: 'https://www.practo.com' },
      { label: 'Lybrate · Nirmaya Ayurveda Vidyanagar', url: 'https://www.lybrate.com' },
      { label: 'Justdial · Shirur Park Circle Hubballi', url: 'https://www.justdial.com' },
    ],
  },
  {
    id: 'patil-hearing-vertigo',
    name: 'Patil – Hearing, Vertigo & Speech Centre',
    group: 'Healthcare and Medical',
    category: 'Audiology, Vertigo & Speech Therapy',
    address:
      '2nd Floor, Eureka Junction, Travellers Bungalow Road, Deshpande Nagar, Hubballi, Karnataka 580029',
    locality: 'Deshpande Nagar',
    city: 'Hubballi',
    servicesOffered: [
      'Adult & Pediatric Hearing Assessments',
      'Digital Hearing Aid Fitting & Maintenance (Signia, Phonak, Oticon, ReSound)',
      'Vertigo & Balance Disorder Rehabilitation',
      'Speech Therapy & Stammering Correction',
      'Cochlear Implant Rehabilitation',
    ],
    yearEstablished: 'Unavailable in public records',
    ownerOrFounder: 'Dr. Prasanna Patil',
    phone: '+91 99804 19959',
    email: 'Unavailable in public records',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Patil+Hearing+Vertigo+Speech+Centre+Eureka+Junction+Deshpande+Nagar+Hubballi',
    socialMediaLinks: [],
    officialWebsiteUrl: 'https://patilhearingvertigo.com',
    websiteStatus: 'D',
    websiteAuditNotes:
      'Verified active official website at patilhearingvertigo.com. Audited as a regional clinical benchmark; deprioritized because a dedicated domain already exists.',
    operatingEvidence:
      'Active official website, verified appointment phone, and listings across Justdial, Magicpin, and Doctor Vision Magazine.',
    uniqueness:
      'Integrated vestibular (vertigo), audiological, and cochlear-implant speech rehabilitation practice in Deshpande Nagar.',
    websiteOpportunity: 'Low',
    websiteOpportunitySummary:
      'Already operates a dedicated official domain (Category D comparator).',
    isTopTen: false,
    isTopFive: false,
    sources: [
      { label: 'Official Website · patilhearingvertigo.com', url: 'https://patilhearingvertigo.com' },
      { label: 'Inspiring Pathways Directory', url: 'https://inspiringpathways.in' },
    ],
  },
  {
    id: 'eyesavers-opticals',
    name: 'Eyesavers Opticals',
    group: 'Healthcare and Medical',
    category: 'Clinical Optometry & Prosthetic Eyes',
    address:
      'Kalburgi Noolvi Avenue, New Cotton Market, Near Axis Bank, Deshpande Nagar, Hubballi, Karnataka 580028',
    locality: 'New Cotton Market, Deshpande Nagar',
    city: 'Hubballi',
    servicesOffered: [
      'Optometrist Clinical Eye Examinations',
      'Pediatric Myopia Management & Ortho-K Overnight Lenses',
      'Diabetic Retinopathy Screening',
      'Custom-Matched Prosthetic / Artificial Eyes',
      'ZEISS & Essilor Prescription Lenses and Contact Lens Trials',
    ],
    yearEstablished: 'Unavailable in public records',
    ownerOrFounder: 'Unavailable in public records',
    phone: '+91 87628 66899 / +91 94485 90494',
    email: 'Unavailable in public records',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Eyesavers+Opticals+Kalburgi+Noolvi+Avenue+Deshpande+Nagar+Hubballi',
    socialMediaLinks: [],
    officialWebsiteUrl: 'https://eyesavers.in',
    websiteStatus: 'D',
    websiteAuditNotes:
      'Verified active professional website at eyesavers.in with online appointment booking via Setmore. Included as a Category D clinical benchmark.',
    operatingEvidence:
      'Active website, Setmore booking portal, verified WhatsApp/call numbers, and Justdial reviews.',
    uniqueness:
      'Offers specialized clinical optometry rare in Tier-2 Karnataka—including Ortho-K myopia control, diabetic retinopathy screening, and custom prosthetic eyes.',
    websiteOpportunity: 'Low',
    websiteOpportunitySummary:
      'Already possesses a professional, active website and booking workflow (Category D comparator).',
    isTopTen: false,
    isTopFive: false,
    sources: [
      { label: 'Official Website · eyesavers.in', url: 'https://eyesavers.in' },
      { label: 'Setmore Booking Portal', url: 'https://www.setmore.com' },
    ],
  },
  {
    id: 'dhotrad-sunny-dental',
    name: "Dhotrad's Sunny Dental and Orthodontic Clinic",
    group: 'Healthcare and Medical',
    category: 'Orthodontics & Restorative Dentistry',
    address: 'Basaveshwar Nagar / Apoorva Nagar, Gokul Road (and Urban Oasis Mall), Hubballi, Karnataka',
    locality: 'Gokul Road',
    city: 'Hubballi',
    servicesOffered: [
      'Invisalign & Orthodontic Braces',
      'Full Oral Rehabilitation, Ceramic Crowns & Bridges',
      'Laser Gingivoplasty & Cast Partial Dentures',
      'Restorative Dentistry & Fillings',
    ],
    yearEstablished: 'Unavailable in public records',
    ownerOrFounder: 'Dr. Shivaleela Dhotrad & Dr. Ignatius Fernandes',
    phone: '+91 93431 09693',
    email: 'Unavailable in public records',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Dhotrad+Sunny+Dental+Orthodontic+Clinic+Gokul+Road+Hubballi',
    socialMediaLinks: [],
    officialWebsiteUrl: 'https://www.dhotraddental.com',
    websiteStatus: 'D',
    websiteAuditNotes:
      'Verified active official website at dhotraddental.com. Audited to verify Hubballi’s dental digital landscape; deprioritized due to existing professional site.',
    operatingEvidence:
      'Active website, Practo specialist profiles, Justdial and Magicpin branch listings.',
    uniqueness:
      'Specialist orthodontist-paired practice providing Invisalign aligners and laser gum procedures along Gokul Road.',
    websiteOpportunity: 'Low',
    websiteOpportunitySummary:
      'Already operates a dedicated official website (Category D comparator).',
    isTopTen: false,
    isTopFive: false,
    sources: [
      { label: 'Official Website · dhotraddental.com', url: 'https://www.dhotraddental.com' },
      { label: 'Practo · Clinic Doctors', url: 'https://www.practo.com' },
    ],
  },

  // =========================================================================
  // GROUP 2: HEALTH-TECH AND MEDICAL INNOVATION BUSINESSES (4)
  // =========================================================================
  {
    id: 'super-surgical-industry',
    name: 'Super Surgical Industry',
    group: 'Health-Tech and Medical Innovation',
    category: 'Hospital Furniture & Surgical Infrastructure Manufacturing',
    address: 'Industrial Estate, Gokul Road, Hubballi, Karnataka 580030',
    locality: 'Gokul Road Industrial Estate',
    city: 'Hubballi',
    servicesOffered: [
      'Hospital Beds & Semi-Fowler / ICU Beds',
      'Clinical Examination Tables & Stretchers',
      'Operation Theatre Trolleys & Surgical Furniture',
      'Regional Hospital Infrastructure Supply',
    ],
    yearEstablished: 'Unavailable in public records',
    ownerOrFounder: 'Private proprietary manufacturing setup (individual founder unlisted)',
    phone: '+91 72596 59422',
    email: 'Unavailable in public records',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Super+Surgical+Industry+Gokul+Road+Industrial+Estate+Hubballi',
    socialMediaLinks: [],
    officialWebsiteUrl: 'https://supersurgicalindustry.com',
    websiteStatus: 'C',
    websiteAuditNotes:
      'Domain supersurgicalindustry.com is indexed, yet B2B procurement relies predominantly on generic IndiaMART and Justdial catalog templates lacking modern hospital-spec sheets or ergonomic breakdowns.',
    operatingEvidence:
      'Active Gokul Road Industrial Estate listing on IndiaMART, Justdial, and eChai Ventures Hubballi ecosystem showcase.',
    uniqueness:
      'Indigenous Hubballi manufacturer producing physical hospital ward beds, examination tables, and OT trolleys for North Karnataka’s nursing homes and rural PHCs.',
    websiteOpportunity: 'Moderate',
    websiteOpportunitySummary:
      'Strong B2B modernization opportunity: structured clinical specification catalog, ward-planning calculators, and direct hospital RFQ workflows.',
    isTopTen: false,
    isTopFive: false,
    sources: [
      { label: 'Domain · supersurgicalindustry.com', url: 'https://supersurgicalindustry.com' },
      { label: 'IndiaMART · Super Surgical Industry Hubballi', url: 'https://www.indiamart.com' },
      { label: 'eChai Ventures · Hubballi Ecosystem', url: 'https://echai.ventures' },
    ],
  },
  {
    id: 'aarambha-educational-centre',
    name: 'Aarambha Educational Centre',
    group: 'Health-Tech and Medical Innovation',
    category: 'Pediatric Neurodevelopmental & Multidisciplinary Therapy Hub',
    address: 'No. 159, Near Apollo Medical, Ravi Nagar, Udyamnagar, Hubballi, Karnataka 580030',
    locality: 'Ravi Nagar, Udyamnagar',
    city: 'Hubballi',
    servicesOffered: [
      'Inclusive Special Education (Ages 1–14)',
      'Speech-Language Therapy & Occupational Therapy',
      'Mirror Therapy, Behavioral Therapy & Play Therapy',
      'Art, Physical, Music & Counseling Therapy for Autism & Developmental Needs',
    ],
    yearEstablished: 'Unavailable in public records',
    ownerOrFounder: 'Registered Hubballi specialized institution (individual founder unlisted)',
    phone: '+91 80952 75555',
    email: 'aarambhaec@gmail.com',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Aarambha+Educational+Centre+Ravi+Nagar+Udyamnagar+Hubballi',
    socialMediaLinks: [],
    officialWebsiteUrl: 'https://www.aarambhacentre.org',
    websiteStatus: 'C',
    websiteAuditNotes:
      'Official website aarambhacentre.org is live, but acts as a basic static overview without structured developmental milestone screeners, parent intake workflows, or detailed therapy-modality explainers.',
    operatingEvidence:
      'Active website, verified email and phone, and 4.4★ parent review average on Justdial.',
    uniqueness:
      'Combines nine distinct pediatric rehabilitation modalities—including rare Mirror Therapy and Occupational Therapy—with inclusive schooling under one roof in Hubballi.',
    websiteOpportunity: 'High',
    websiteOpportunitySummary:
      'Secondary Category C redesign candidate: parent-friendly developmental milestone resources, clear autism early-intervention explainers, and therapy consultation intake.',
    isTopTen: false,
    isTopFive: false,
    sources: [
      { label: 'Official Website · aarambhacentre.org', url: 'https://www.aarambhacentre.org' },
      { label: 'Justdial · Aarambha Educational Centre Hubballi', url: 'https://www.justdial.com' },
    ],
    healthcareEvaluation: {
      medicalRelevance:
        'Pediatric neurodevelopment, autism spectrum early intervention, sensory integration, and speech-language pathology.',
      patientEducationPotential:
        'Parents in North Karnataka often face stigma and delayed diagnosis; clear milestone checklists can accelerate early intervention.',
      accessibilityAndAffordability:
        'Provides multidisciplinary therapy locally in Hubballi so families need not travel to Bengaluru or Mysuru.',
      publicHealthImportance:
        'Directly addresses early childhood developmental screening and neuro-inclusive education.',
      proposedClinicalFeatures: [
        'Age-band developmental milestone awareness reference (1–6 years)',
        'Plain-language explainers of OT, Speech, and Mirror Therapy',
        'Parent consultation & school-readiness enquiry workflow',
      ],
    },
  },
  {
    id: 'visurg-hubballi',
    name: 'ViSurg (Hubballi)',
    group: 'Health-Tech and Medical Innovation',
    category: 'Surgical Visualization & Point-of-Care MedTech Distribution',
    address: 'Hubballi, Karnataka (Regional Authorized MedTech Distribution Branch)',
    locality: 'Hubballi',
    city: 'Hubballi',
    servicesOffered: [
      'Surgical Visualization & Operation Theatre Safety Systems',
      'Point-of-Care Diagnostics & Flexible Endoscopy',
      'Orthopaedic Implants & Surgical Power Tools',
      'Critical Care & Emergency Medical Equipment',
    ],
    yearEstablished: 'Unavailable in public records',
    ownerOrFounder: 'Corporate regional distributor (individual branch head unlisted)',
    phone: 'Available via official web inquiry',
    email: 'Available via official website',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=ViSurg+Hubballi+Karnataka',
    socialMediaLinks: [],
    officialWebsiteUrl: 'https://visurg.in',
    websiteStatus: 'D',
    websiteAuditNotes:
      'Verified active professional corporate website at visurg.in. Audited as a Category D medtech comparator.',
    operatingEvidence: 'Active corporate portal serving Hubballi hospitals and medical institutions.',
    uniqueness:
      'Supplies high-acuity OT safety, flexible endoscopy, and point-of-care surgical technologies directly to North Karnataka hospitals.',
    websiteOpportunity: 'Low',
    websiteOpportunitySummary: 'Already has a professional corporate website (Category D).',
    isTopTen: false,
    isTopFive: false,
    sources: [{ label: 'Official Website · visurg.in', url: 'https://visurg.in' }],
  },
  {
    id: 'future-biotech-dharwad',
    name: 'Future Biotech',
    group: 'Health-Tech and Medical Innovation',
    category: 'Agricultural Biotechnology & Bio-Solutions',
    address:
      'Lab No. #1, Institute of Agricultural Biotechnology, University of Agricultural Sciences (UAS), Krishinagar, Dharwad, Karnataka 580005',
    locality: 'UAS Krishinagar',
    city: 'Dharwad',
    servicesOffered: [
      'Certified Organic Manures & Bio-Fertilizers',
      'Chelated Micronutrient Sprays & Plant Growth Promoters',
      'Neem-Based Bio-Pesticides & Eco-Friendly Soil Solutions',
    ],
    yearEstablished: 'Incubated via KABI / KBITS at UAS Dharwad (exact year unlisted)',
    ownerOrFounder: 'Agricultural biotechnology technocrats (UAS Dharwad incubation)',
    phone: 'Listed via official portal',
    email: 'Listed via official portal',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Future+Biotech+UAS+Krishinagar+Dharwad',
    socialMediaLinks: [],
    officialWebsiteUrl: 'https://www.futurebiotech.in',
    websiteStatus: 'D',
    websiteAuditNotes:
      'Verified active official website at futurebiotech.in. Audited as a Category D biotech incubator comparator.',
    operatingEvidence:
      'Active website, YNOS startup registry entry, and ExportersIndia product listings.',
    uniqueness:
      'Research-driven university-incubated biotech firm reducing chemical pesticide exposure across North Karnataka farms (One-Health environmental link).',
    websiteOpportunity: 'Low',
    websiteOpportunitySummary: 'Already operates an active official website (Category D).',
    isTopTen: false,
    isTopFive: false,
    sources: [
      { label: 'Official Website · futurebiotech.in', url: 'https://www.futurebiotech.in' },
      { label: 'YNOS · Future Biotech Profile', url: 'https://www.ynos.in' },
    ],
  },

  // =========================================================================
  // GROUP 3: SOCIAL ENTERPRISES AND NGOS (5)
  // =========================================================================
  {
    id: 'ramila-prashanti-mandir-hospice',
    name: 'Ramila Prashanti Mandir Hospice Palliative Care Centre',
    group: 'Social Enterprises and NGOs',
    category: 'Charitable Hospice & Palliative Medicine',
    address:
      'Karnataka Cancer Therapy & Research Institute (KCTRI) Campus, Navanagar, Hubballi, Karnataka 580025',
    locality: 'Navanagar (KCTRI Campus)',
    city: 'Hubballi',
    servicesOffered: [
      '30-Bed Inpatient Hospice Care (10 Male Free, 10 Female Free, 10 Special Wards)',
      'Free Medical, Nursing, Pain-Management & Nutritional Care for Needy Cancer Patients',
      'Psychological & Family Bereavement Counseling',
      'Meditation Hall, Gazebo Garden & Holistic End-of-Life Comfort',
    ],
    yearEstablished: '2020 (COVID Care) / Inaugurated April 2023 as Hospice',
    ownerOrFounder: 'Majethia Foundation in association with KCTRI Hubballi',
    phone: '+91 836 2001316 / +91 87923 66374',
    email: 'majethiafoundationhospice@gmail.com',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Ramila+Prashanti+Mandir+Hospice+KCTRI+Navanagar+Hubballi',
    socialMediaLinks: [],
    officialWebsiteUrl: null,
    websiteStatus: 'A',
    websiteAuditNotes:
      'Verified across Google, Indian Association of Palliative Care (IAPC), The Hindu, and KCTRI references. ZERO standalone dedicated website exists for the hospice itself.',
    operatingEvidence:
      'Registered in the official IAPC national palliative care directory with verified Hubballi landline, mobile, and email, and covered in The Hindu as North Karnataka’s first dedicated hospice.',
    uniqueness:
      'North Karnataka’s first professionally managed, 30-bed dedicated hospice modelled on Bengaluru’s Karunashraya—offering free dignity-centered care, accommodation, and meals for terminally ill patients.',
    websiteOpportunity: 'Very High',
    websiteOpportunitySummary:
      'Extraordinary public-health & compassion impact: clear free-ward admission rules, palliative-care education for families, caregiver guides, and transparent donor/volunteer support.',
    isTopTen: true,
    topTenRank: 2,
    isTopFive: true,
    sources: [
      {
        label: 'IAPC · Indian Association of Palliative Care Directory',
        url: 'https://www.palliativecare.in',
      },
      {
        label: 'The Hindu · North Karnataka First Hospice Report',
        url: 'https://www.thehindu.com',
      },
      {
        label: 'KCTRI Hubballi · Institutional Campus Reference',
        url: 'https://kctrihubli.com',
      },
    ],
    healthcareEvaluation: {
      medicalRelevance:
        'Directly embodies palliative medicine, total-pain management (physical, emotional, social, spiritual), oncology support, and compassionate medical ethics.',
      patientEducationPotential:
        'Critical need to demystify palliative care in North Karnataka—clarifying that hospice is about active symptom relief and dignity, not abandonment.',
      accessibilityAndAffordability:
        'General male and female wards (20 of 30 beds) provide medical care, nursing, food, and stay completely free for economically weaker families.',
      publicHealthImportance:
        'Serves a multi-district catchment (Dharwad, Gadag, Haveri, Belagavi, Bagalkot, Koppal) where terminal cancer patients previously lacked organized hospice support.',
      proposedClinicalFeatures: [
        'Clear eligibility, referral & admission pathway for families and referring doctors',
        'Compassionate "What Is Palliative Care?" myth-busting guide (English & Kannada)',
        'Facility walkthrough (30-bed structure, counseling, garden, family stay rules)',
        'Direct helpline, email, and Navanagar KCTRI campus directions',
        'Verified volunteer & philanthropic support inquiry page',
      ],
    },
  },
  {
    id: 'sumadhwa-sandhya-kirana',
    name: 'Sumadhwa Seva Pratishthana ("Sandhya Kirana" Old Age Home)',
    group: 'Social Enterprises and NGOs',
    category: 'Geriatric Assisted Living & Senior Medical Camps',
    address:
      '#95/97, Silver Park, 5th Cross, Near Harsha Residency, Devangpeth Main Road, Bengeri, Hubballi, Karnataka 580023',
    locality: 'Devangpeth / Bengeri',
    city: 'Hubballi',
    servicesOffered: [
      'Non-Profit Residential Senior Citizen Assisted Living',
      'Regular Geriatric Medical Check-Up Camps',
      'Health Awareness & Daily Supportive Elder Care',
      'Welfare Support for Vulnerable Elderly & Women',
    ],
    yearEstablished: 'Unavailable in public records',
    ownerOrFounder: 'Sumadhwa Sevasthana Trust (individual trustees unlisted)',
    phone: '+91 94481 22733',
    email: 'Unavailable in public records',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Sandhya+Kirana+Old+Age+Home+Silver+Park+Bengeri+Hubballi',
    socialMediaLinks: [],
    officialWebsiteUrl: null,
    websiteStatus: 'A',
    websiteAuditNotes:
      'Verified no dedicated official website. Presence is limited strictly to 1ngo.in and Justdial directory listings.',
    operatingEvidence:
      'Active listing on 1ngo.in and Justdial with verified Bengeri residential address and active mobile contact (+91 94481 22733).',
    uniqueness:
      'Community-embedded senior living sanctuary in Bengeri pairing residential dignity with regular geriatric health camps and elder-wellness outreach.',
    websiteOpportunity: 'High',
    websiteOpportunitySummary:
      'Gives families transparent admission criteria, geriatric care routines, medical-camp volunteering sign-ups, and trust visibility.',
    isTopTen: true,
    topTenRank: 7,
    isTopFive: false,
    sources: [
      { label: '1ngo.in · Sumadhwa Seva Pratishthana Profile', url: 'https://1ngo.in' },
      { label: 'Justdial · Sandhya Kirana Bengeri Hubballi', url: 'https://www.justdial.com' },
    ],
    healthcareEvaluation: {
      medicalRelevance:
        'Geriatric medicine, fall prevention, chronic hypertension/diabetes monitoring, and cognitive/social engagement in aging populations.',
      patientEducationPotential:
        'Provides family caregivers practical checklists on geriatric nutrition, medication adherence, and safe assisted-living transitions.',
      accessibilityAndAffordability:
        'Non-profit charitable trust model serving urban and peri-urban elders in Hubballi.',
      publicHealthImportance:
        'Addresses growing nuclear-family elder-care gaps in Tier-2 Karnataka.',
      proposedClinicalFeatures: [
        'Resident daily care, nutrition & medical-camp schedule overview',
        'Admission criteria and family visiting hours',
        'Doctor/medical-student volunteer camp registration form',
        'Direct Bengeri address & phone inquiry page',
      ],
    },
  },
  {
    id: 'bhuvaneshwari-seva-samsthe',
    name: 'Bhuvaneshwari Seva Samsthe',
    group: 'Social Enterprises and NGOs',
    category: 'Grassroots Community Health & Nutrition NGO',
    address: 'Head Office: Arod Plaza, Patheh Nagar, Anand Nagar Road, Old Hubli, Hubballi, Karnataka 580024',
    locality: 'Anand Nagar Road, Old Hubli',
    city: 'Hubballi',
    servicesOffered: [
      'Free Community Medical Check-Up Camps',
      'Preventive Health Consultations for Underserved Neighborhoods',
      'Nutrition & Personal Hygiene Awareness Sessions',
      'Youth Motivation & Livelihood Training Programs',
    ],
    yearEstablished: 'Unavailable in public records',
    ownerOrFounder: 'Community welfare society (individual office-bearers unlisted)',
    phone: '+91 95352 90842',
    email: 'Unavailable in public records',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Bhuvaneshwari+Seva+Samsthe+Anand+Nagar+Road+Old+Hubli+Hubballi',
    socialMediaLinks: [],
    officialWebsiteUrl: null,
    websiteStatus: 'A',
    websiteAuditNotes:
      'No standalone official domain found. Currently visible only through third-party NGO listing directory 1ngo.in.',
    operatingEvidence:
      'Verified 1ngo.in listing with Old Hubli Anand Nagar Road head-office address and active contact phone (+91 95352 90842).',
    uniqueness:
      'Operates directly inside densely populated Old Hubli wards, bridging primary health-camp access with grassroots nutrition and hygiene education.',
    websiteOpportunity: 'High',
    websiteOpportunitySummary:
      'Establishes credibility for CSR partnerships, publishes upcoming Old Hubli health-camp calendars, and hosts multilingual hygiene/nutrition guides.',
    isTopTen: true,
    topTenRank: 10,
    isTopFive: false,
    sources: [
      { label: '1ngo.in · Bhuvaneshwari Seva Samsthe Old Hubli', url: 'https://1ngo.in' },
    ],
    healthcareEvaluation: {
      medicalRelevance:
        'Community Medicine / Preventive & Social Medicine (PSM): nutrition, sanitation, maternal-child hygiene, and outreach screening camps.',
      patientEducationPotential:
        'Direct alignment with MBBS Community Medicine curriculum—translating anemia, hand-hygiene, and vector-control awareness for local families.',
      accessibilityAndAffordability:
        'Delivers zero-cost check-up camps directly to underserved Old Hubli residents.',
      publicHealthImportance:
        'Strengthens grassroots preventive healthcare literacy where hospital-first care is often delayed.',
      proposedClinicalFeatures: [
        'Upcoming free health-camp calendar & ward locations',
        'Visual nutrition & hygiene awareness pamphlets',
        'Medical volunteer & CSR camp-sponsorship enquiry form',
      ],
    },
  },
  {
    id: 'rapid-vinyasa-handicrafts',
    name: 'RAPID (Rehabilitative Assistance for People in Distress)',
    group: 'Social Enterprises and NGOs',
    category: 'Women Rehabilitation NGO & Artisan Livelihoods (Vinyasa Handicrafts)',
    address:
      '1st Floor, Govind Niwasa, Opposite Karnataka Bank, Station Road, Malamaddi, Dharwad, Karnataka 580007 (Serving Hubballi–Dharwad)',
    locality: 'Malamaddi (Hubballi–Dharwad Catchment)',
    city: 'Dharwad',
    servicesOffered: [
      'Counseling & Emergency Aid for Single Mothers & Women in Distress',
      'Legal & Social Rehabilitation Support',
      'Artisan Livelihood & Skill Training (Vinyasa Handicrafts)',
    ],
    yearEstablished: 'June 2001 (Reg. No. 52/2001-02; 12A, 80G & FCRA certified)',
    ownerOrFounder: 'Mr. Vijay Kulkarni',
    phone: '+91 99801 25685 / +91 836 3566952',
    email: 'info@rapidind.org',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=RAPID+Rehabilitative+Assistance+Malamaddi+Dharwad',
    socialMediaLinks: [],
    officialWebsiteUrl: 'http://www.rapid.org.in/',
    websiteStatus: 'D',
    websiteAuditNotes:
      'Parent NGO operates an active official site at rapid.org.in (though its Vinyasa Handicrafts artisan arm lacks a modern standalone e-commerce storefront).',
    operatingEvidence:
      '25-year active track record, Give.do and HelpLocal verified clearances (12A, 80G, FCRA), active official domain and contact lines.',
    uniqueness:
      'Pioneering twin-city NGO pairing mental/social crisis rehabilitation for single mothers with dignified artisan entrepreneurship.',
    websiteOpportunity: 'Moderate',
    websiteOpportunitySummary:
      'Parent NGO already has a website (Category D), though an optional artisan showcase microsite for Vinyasa Handicrafts could add value.',
    isTopTen: false,
    isTopFive: false,
    sources: [
      { label: 'Official Website · rapid.org.in', url: 'http://www.rapid.org.in/' },
      { label: 'Give.do · RAPID Verification', url: 'https://give.do' },
    ],
  },
  {
    id: 'yuvajaya-foundation',
    name: 'Yuvajaya Foundation',
    group: 'Social Enterprises and NGOs',
    category: 'Rural Youth Digital Employability (Section 8 Non-Profit)',
    address: 'House No. 8, Vivekananda Colony, Keshwapur, Hubballi, Karnataka 580023',
    locality: 'Vivekananda Colony, Keshwapur',
    city: 'Hubballi',
    servicesOffered: [
      'Digital Literacy for Rural & Marginalized Graduates',
      'Career-Connect & Employability Bootcamps',
      'Youth Job-Readiness Mentoring in Hubballi–Sirsi',
    ],
    yearEstablished: 'May 17, 2021 (NGO Darpan ID: KA/2022/0309722)',
    ownerOrFounder: 'Naganur Vanishree (Director) & Ashwini K. Hegde (Additional Director)',
    phone: 'Unavailable publicly (coordinated via web/partner networks)',
    email: 'Available via official portal',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Yuvajaya+Foundation+Vivekananda+Colony+Keshwapur+Hubballi',
    socialMediaLinks: [],
    officialWebsiteUrl: 'https://yuvajaya.org',
    websiteStatus: 'D',
    websiteAuditNotes:
      'Verified active official website at yuvajaya.org alongside Section 8 MCA and NGO Darpan filings.',
    operatingEvidence:
      'Active MCA Section 8 company status, NGO Darpan ID KA/2022/0309722, Give.do profile, and active official website.',
    uniqueness:
      'Women-directed Hubballi Section 8 non-profit specifically bridging rural North Karnataka graduates into modern digital careers.',
    websiteOpportunity: 'Low',
    websiteOpportunitySummary: 'Already has an active official website (Category D comparator).',
    isTopTen: false,
    isTopFive: false,
    sources: [
      { label: 'Official Website · yuvajaya.org', url: 'https://yuvajaya.org' },
      { label: 'TheCompanyCheck · Yuvajaya Section 8 Filing', url: 'https://www.thecompanycheck.com' },
      { label: 'Give.do · Yuvajaya Profile', url: 'https://give.do' },
    ],
  },

  // =========================================================================
  // GROUP 4: UNIQUE CREATIVE AND MANUFACTURING BUSINESSES (5)
  // =========================================================================
  {
    id: 'kkgss-bengeri-khadi',
    name: 'Karnataka Khadi Gramodyoga Samyukta Sangha (KKGSS)',
    group: 'Unique Creative and Manufacturing',
    category: 'BIS-Authorized National Flag Unit & Village Industries',
    address: 'Karnataka Khadi Gramodyoga Samyukta Sangha, Bengeri, Hubballi, Karnataka 580023',
    locality: 'Bengeri',
    city: 'Hubballi',
    servicesOffered: [
      'BIS-Certified Official Indian National Flag Manufacturing (Handspun Cotton Khadi)',
      'Handwoven Cotton, Silk & Woolen Khadi Textiles and Apparel',
      'Handmade Paper Unit & Eco-Friendly Stationery',
      'Natural Processed Honey, Herbal Village Soaps & Khadi Carpets',
    ],
    yearEstablished: 'November 1, 1957',
    ownerOrFounder: 'Registered Khadi Federation (First Chairman: Late Shri V.T. Magadi)',
    phone: 'Institutional campus contact at Bengeri, Hubballi (public landlines vary)',
    email: 'Unavailable on active portal due to legacy site downtime',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Karnataka+Khadi+Gramodyoga+Samyukta+Sangha+Bengeri+Hubballi',
    socialMediaLinks: [],
    officialWebsiteUrl: 'https://khadifederation.in',
    websiteStatus: 'C',
    websiteAuditNotes:
      'Legacy domain khadifederation.in exists historically but exhibits severe outdated architecture and periodic downtime, falling far short of an institution of national heritage stature.',
    operatingEvidence:
      'Operating continuously on its 17-acre Bengeri campus since 1957 with nationwide press coverage, Wikipedia documentation, regional branches, and IndiaMART product listings.',
    uniqueness:
      'Holds the extraordinary distinction of being India’s flagship BIS-authorized manufacturing unit for the official Indian National Flag, alongside eco-friendly village industries.',
    websiteOpportunity: 'Very High',
    websiteOpportunitySummary:
      'Spectacular cultural-heritage redesign project: interactive Flag Code of India craftsmanship journey, 17-acre campus visitor guide, and direct village-industry catalog.',
    isTopTen: true,
    topTenRank: 3,
    isTopFive: true,
    sources: [
      { label: 'Wikipedia · KKGSS Bengeri Hubballi', url: 'https://en.wikipedia.org/wiki/Karnataka_Khadi_Gramodyoga_Samyukta_Sangha' },
      { label: 'Legacy Portal · khadifederation.in', url: 'https://khadifederation.in' },
      { label: 'IndiaMART · KKGSS Village Products', url: 'https://www.indiamart.com' },
    ],
  },
  {
    id: 'ganasiri-wood-cold-press-oil',
    name: 'Ganasiri Wood Cold Press Oil',
    group: 'Unique Creative and Manufacturing',
    category: 'Traditional Wood-Pressed (Ghani) Edible Oils',
    address: 'Near Shankarlinga Temple, Shanti Colony, Hubballi, Karnataka 580032',
    locality: 'Shanti Colony',
    city: 'Hubballi',
    servicesOffered: [
      'Wood-Pressed (Lakdi Ghani) Groundnut Oil',
      'Cold-Pressed Safflower (Kusube) Oil',
      'Unrefined Wood-Pressed Coconut & Sesame Oils',
      'Direct Hubballi–Dharwad Household Delivery',
    ],
    yearEstablished: 'Unavailable in public records',
    ownerOrFounder: 'Privately held local Hubballi enterprise (individual founder unlisted)',
    phone: '+91 80737 98760 / +91 77602 39811',
    email: 'Unavailable in public records',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Ganasiri+Wood+Cold+Press+Oil+Shanti+Colony+Hubballi',
    socialMediaLinks: [
      {
        platform: 'YouTube',
        label: 'Ganasiri Wood Cold Press Videos',
        url: 'https://www.youtube.com',
      },
      {
        platform: 'Order Link',
        label: 'ganasiritail.link (Short Order Page)',
        url: 'https://www.ganasiritail.link',
      },
    ],
    officialWebsiteUrl: null,
    websiteStatus: 'B',
    websiteAuditNotes:
      'No dedicated official website. Relies on YouTube product videos, a basic short order link (ganasiritail.link), IndiaMART, ExportersIndia, and Justdial.',
    operatingEvidence:
      'Active YouTube demonstrations, two verified phone numbers, Justdial Shanti Colony listing, and active IndiaMART / ExportersIndia catalog.',
    uniqueness:
      'Produces unrefined, low-heat wooden-ghani North Karnataka cooking oils (including regional safflower and groundnut oils) tied closely to preventive cardiovascular nutrition.',
    websiteOpportunity: 'Very High',
    websiteOpportunitySummary:
      'Ideal nutrition-meets-commerce prototype: MBBS-informed lipid profile / smoke-point comparisons (cold-pressed vs. refined oils), batch-transparency stories, and WhatsApp ordering.',
    isTopTen: true,
    topTenRank: 6,
    isTopFive: false,
    sources: [
      { label: 'Justdial · Ganasiri Shanti Colony Hubballi', url: 'https://www.justdial.com' },
      { label: 'IndiaMART · Ganasiri Cold Pressed Oils', url: 'https://www.indiamart.com' },
      { label: 'ExportersIndia · Ganasiri Hubballi', url: 'https://www.exportersindia.com' },
    ],
    healthcareEvaluation: {
      medicalRelevance:
        'Preventive cardiology and clinical nutrition: MUFA/PUFA ratios, trans-fat avoidance, oxidative stability, and traditional Indian cooking fats.',
      patientEducationPotential:
        'Allows an MBBS student to present evidence-based dietary fat literacy (without making unverified disease-cure claims).',
      accessibilityAndAffordability:
        'Local Hubballi production cuts out metropolitan D2C brand markups for everyday families.',
      publicHealthImportance:
        'Supports informed household dietary choices amid rising urban dyslipidemia and metabolic syndrome.',
      proposedClinicalFeatures: [
        'Objective smoke-point & fatty-acid profile comparison guide',
        'Wooden-ghani extraction transparency walkthrough',
        'Portion-awareness & balanced-diet educational notes',
        'Direct WhatsApp & refill subscription enquiry',
      ],
    },
  },
  {
    id: 'sadguni-cold-press-oil-mill',
    name: 'Sadguni Cold Press Oil Mill',
    group: 'Unique Creative and Manufacturing',
    category: 'Neighborhood Cold-Pressed Oil Mill',
    address: 'Jaya Shree Building, Near Vidyanagar, Shanthi Colony, Vidyanagar, Hubballi, Karnataka 580021',
    locality: 'Shanthi Colony, Vidyanagar',
    city: 'Hubballi',
    servicesOffered: [
      'Cold-Pressed Groundnut (Peanut) Oil',
      'Pure Cold-Pressed Coconut Oil',
      'Cold-Pressed Sesame & Safflower Oils',
    ],
    yearEstablished: 'Unavailable in public records',
    ownerOrFounder: 'Unavailable in public records',
    phone: 'Managed via Justdial local listing',
    email: 'Unavailable in public records',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Sadguni+Cold+Press+Oil+Mill+Shanthi+Colony+Vidyanagar+Hubballi',
    socialMediaLinks: [],
    officialWebsiteUrl: null,
    websiteStatus: 'A',
    websiteAuditNotes:
      'Verified no official website or standalone social media storefront. Listed solely on Justdial.',
    operatingEvidence:
      'Active Justdial storefront listing at Jaya Shree Building, Shanthi Colony, Vidyanagar, Hubballi 580021.',
    uniqueness:
      'Small neighborhood mechanical cold-press extraction unit conveniently positioned in Vidyanagar for residents seeking freshly pressed cooking oils.',
    websiteOpportunity: 'Moderate',
    websiteOpportunitySummary:
      'Clean neighborhood oil-mill storefront explaining pressing schedules, fresh-batch timings, and transparent sourcing.',
    isTopTen: false,
    isTopFive: false,
    sources: [{ label: 'Justdial · Sadguni Cold Press Oil Mill', url: 'https://www.justdial.com' }],
  },
  {
    id: 'oscillo-machines',
    name: 'Oscillo Machines Private Limited',
    group: 'Unique Creative and Manufacturing',
    category: 'Agri-Tech Electric Farm Machinery Startup',
    address:
      'Sandbox Startups, Beside Hubli International Airport, Opposite Gokul Village, Gokul Road, Hubballi, Karnataka 580030',
    locality: 'Sandbox Startups, Gokul Road',
    city: 'Hubballi',
    servicesOffered: [
      'Feed King Poultry Litter Raking Machines',
      'Electric Power Weeders & Paddy Weeders',
      'Compact Brush Cutters for Small & Marginal Farmers',
    ],
    yearEstablished: 'Incubated at Deshpande Sandbox Startups (exact incorporation year unlisted)',
    ownerOrFounder: 'Muniswamy Prajwal & Shivanand Suresh',
    phone: 'Available via official website & IndiaMART',
    email: 'Available via official website',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Oscillo+Machines+Sandbox+Startups+Hubballi',
    socialMediaLinks: [],
    officialWebsiteUrl: 'https://oscillomachines.com',
    websiteStatus: 'D',
    websiteAuditNotes:
      'Verified active official website at oscillomachines.com plus IndiaMART B2B listings. Audited as a Category D Hubballi hardware startup comparator.',
    operatingEvidence:
      'Active website, YNOS startup database entry, Give.do Sandbox showcase, and IndiaMART product catalog.',
    uniqueness:
      'Deshpande Sandbox hardware startup engineering low-cost electric mechanization tools tailored specifically for Indian smallholder farms.',
    websiteOpportunity: 'Low',
    websiteOpportunitySummary: 'Already operates an official website (Category D comparator).',
    isTopTen: false,
    isTopFive: false,
    sources: [
      { label: 'Official Website · oscillomachines.com', url: 'https://oscillomachines.com' },
      { label: 'YNOS · Oscillo Machines Founders', url: 'https://www.ynos.in' },
    ],
  },
  {
    id: 'nanopix-iss',
    name: 'Nanopix Integrated Software Solutions (Nanopix ISS)',
    group: 'Unique Creative and Manufacturing',
    category: 'Computer-Vision & AI Industrial Grading Systems',
    address: 'Plot No. 34, R.S. No. 87/2B, Tarihal Industrial Area, Tarihal Village, Hubballi, Karnataka 580026',
    locality: 'Tarihal Industrial Area',
    city: 'Hubballi',
    servicesOffered: [
      'nanoSorter Automated Optical Cashew Grading Machines',
      'Hamsa Nut Grading & Defect Detection Systems',
      'AI Image & Video Processing Industrial Automation',
    ],
    yearEstablished: 'Unavailable in public records',
    ownerOrFounder:
      'Venkataraman Krishnamoorthy, Sasisekar Krishnamoorthy & Suchithra Balasubramanian',
    phone: 'Available via official website & IndiaMART',
    email: 'Available via official website',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Nanopix+ISS+Tarihal+Industrial+Area+Hubballi',
    socialMediaLinks: [],
    officialWebsiteUrl: 'https://www.nanopix-iss.com',
    websiteStatus: 'D',
    websiteAuditNotes:
      'Verified active official corporate website at nanopix-iss.com. Audited as a deep-tech Hubballi comparator.',
    operatingEvidence:
      'Active MCA corporate registration (ZaubaCorp), official website, and active IndiaMART industrial machinery listings.',
    uniqueness:
      'Builds proprietary computer-vision optical sorting hardware right in Hubballi’s Tarihal Industrial Area for agricultural exports.',
    websiteOpportunity: 'Low',
    websiteOpportunitySummary: 'Already operates a dedicated official website (Category D comparator).',
    isTopTen: false,
    isTopFive: false,
    sources: [
      { label: 'Official Website · nanopix-iss.com', url: 'https://www.nanopix-iss.com' },
      { label: 'ZaubaCorp · Corporate Registration', url: 'https://www.zaubacorp.com' },
    ],
  },

  // =========================================================================
  // GROUP 5: OTHER INNOVATIVE LOCAL BUSINESSES (4)
  // =========================================================================
  {
    id: 'neo-cafe-books-coffee',
    name: 'Neo Cafe (Neo Books and Coffee)',
    group: 'Other Innovative Local Businesses',
    category: 'Independent Book Café & Board-Game Community Hub',
    address: 'Opposite Ganesha Temple, New Cotton Market, Hubballi, Karnataka 580029',
    locality: 'New Cotton Market',
    city: 'Hubballi',
    servicesOffered: [
      'Curated Reading Nook & Book-Café Seating',
      'Hosted International Board-Game Club Meet-Ups',
      'Specialty Espresso, Brewed Coffee & Cafe Bites',
    ],
    yearEstablished: 'Unavailable in public records',
    ownerOrFounder: 'Unavailable in public records',
    phone: 'Listed via local Justdial & community channels',
    email: 'Unavailable in public records',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Neo+Cafe+New+Cotton+Market+Hubballi',
    socialMediaLinks: [
      {
        platform: 'Community',
        label: 'Hubballi Board-Game & Café Community Mentions',
        url: 'https://www.reddit.com',
      },
    ],
    officialWebsiteUrl: null,
    websiteStatus: 'B',
    websiteAuditNotes:
      'No standalone official domain found. Discovered via Justdial, YouTube local reviews, and Reddit Hubballi community meet-up threads.',
    operatingEvidence:
      'Active New Cotton Market café frequently cited in Hubballi local communities as the regular venue for international board-game nights and quiet reading.',
    uniqueness:
      'Unusual third-place cultural concept in Hubballi combining an intellectual book-reading café with an active tabletop board-gaming community.',
    websiteOpportunity: 'High',
    websiteOpportunitySummary:
      'Superb creative/experiential prototype: interactive board-game library catalog, weekend meet-up RSVP calendar, book-swap shelf, and espresso menu.',
    isTopTen: true,
    topTenRank: 8,
    isTopFive: false,
    sources: [
      { label: 'Justdial · Neo Cafe New Cotton Market', url: 'https://www.justdial.com' },
      { label: 'Reddit r/Hubli_Dharwad · Board Game Meet-Up Thread', url: 'https://www.reddit.com' },
      { label: 'YouTube · Local Book-Café Review', url: 'https://www.youtube.com' },
    ],
  },
  {
    id: 'fable-cafe-doughpaze',
    name: 'Fable Cafe (Fable by Doughpaze)',
    group: 'Other Innovative Local Businesses',
    category: 'Artisanal Bakery & Pure-Vegetarian Specialty Café',
    address: 'Bailappanavar Nagar, Vidya Nagar (Near Shirur Park / Opposite Neo Cafe), Hubballi, Karnataka 580029',
    locality: 'Bailappanavar Nagar, Vidyanagar',
    city: 'Hubballi',
    servicesOffered: [
      'Artisanal Croissants & Small-Batch Baked Goods',
      'Bespoke Celebration & Custom Designer Cakes (Doughpaze)',
      'Pure-Vegetarian Comfort Food & Wood-Fired Style Pizzas',
      'Specialty Coffee, Fresh Juices & Private Celebration Seating',
    ],
    yearEstablished: 'Unavailable in public records',
    ownerOrFounder: 'Doughpaze local hospitality founders (individual names unlisted)',
    phone: 'Listed via Magicpin & Instagram inquiry',
    email: 'Unavailable in public records',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Fable+by+Doughpaze+Bailappanavar+Nagar+Vidyanagar+Hubballi',
    socialMediaLinks: [
      {
        platform: 'Instagram',
        label: '@doughpaze / @fable.hubballi',
        url: 'https://www.instagram.com',
      },
    ],
    officialWebsiteUrl: null,
    websiteStatus: 'B',
    websiteAuditNotes:
      'No standalone official corporate website found. Digital presence relies on Instagram handles and third-party listings like Magicpin.',
    operatingEvidence:
      'Active Vidyanagar storefront frequently praised in Hubballi food communities and Magicpin reviews for custom cakes and pure-veg cafe ambiance.',
    uniqueness:
      'Home-grown Hubballi artisanal bakery café (evolved from Doughpaze) blending European-style patisserie and custom celebration cakes with a 100% vegetarian comfort menu.',
    websiteOpportunity: 'High',
    websiteOpportunitySummary:
      'Visually rich hospitality prototype: custom cake flavor/tier configurator, private table booking, seasonal pastry drops, and allergy/eggless filtering.',
    isTopTen: true,
    topTenRank: 9,
    isTopFive: false,
    sources: [
      { label: 'Magicpin · Fable by Doughpaze Hubballi', url: 'https://magicpin.in' },
      { label: 'Reddit r/Hubli_Dharwad · Specialty Cafe Discussion', url: 'https://www.reddit.com' },
    ],
  },
  {
    id: 'rukmini-millets-organics',
    name: 'Rukmini Millets And Organics',
    group: 'Other Innovative Local Businesses',
    category: 'Indigenous Millets & Organic Health-Food Store',
    address: 'Opposite Kala Bhavan, Saptapur, Dharwad, Karnataka 580001',
    locality: 'Saptapur (Twin-City Secondary)',
    city: 'Dharwad',
    servicesOffered: [
      'Native Organic Millets (Ragi, Bajra, Foxtail / Navane)',
      'Stone-Ground Millet Flours & Traditional Grains',
      'Chemical-Free Organic Staples & Health Foods',
    ],
    yearEstablished: 'Unavailable in public records',
    ownerOrFounder: 'Local independent organic retail proprietor (unlisted)',
    phone: 'Listed via Justdial Dharwad directory',
    email: 'Unavailable in public records',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Rukmini+Millets+And+Organics+Saptapur+Dharwad',
    socialMediaLinks: [],
    officialWebsiteUrl: null,
    websiteStatus: 'A',
    websiteAuditNotes:
      'Verified no dedicated official e-commerce or informational website. Brick-and-mortar store listed via Justdial only.',
    operatingEvidence: 'Active Saptapur storefront opposite Kala Bhavan listed on Justdial.',
    uniqueness:
      'Dedicated whole-millet and organic-grain retail hub supporting glycemic-friendly North Karnataka diets (secondary Dharwad candidate).',
    websiteOpportunity: 'High',
    websiteOpportunitySummary:
      'Glycemic-index millet comparison guide, traditional North Karnataka millet recipes, and WhatsApp pantry ordering.',
    isTopTen: false,
    isTopFive: false,
    sources: [{ label: 'Justdial · Rukmini Millets Saptapur Dharwad', url: 'https://www.justdial.com' }],
  },
  {
    id: 'physics-motors',
    name: 'Physics Motors',
    group: 'Other Innovative Local Businesses',
    category: 'Deep-Tech EV Powertrain & Robotics Actuators',
    address:
      'D-192, First Gate, Industrial Estate, Gokul Road & C-12, 7th Cross, KSSIDC Gamangatti Industrial Area, Tarihal, Hubballi, Karnataka 580030',
    locality: 'Gokul Road / Gamangatti Industrial Area',
    city: 'Hubballi',
    servicesOffered: [
      'BLDC, PMSM & Axial Flux Electric Traction Motors',
      'Switched Reluctance Motors (SRM) & Motor Controllers',
      'Quasi-Direct Drive (QDD) Actuators for Robotics',
    ],
    yearEstablished: 'KLE-CTIE rooted deep-tech venture (exact incorporation year unlisted)',
    ownerOrFounder:
      'Deepak Jadhav Ganapatrao (MD), Sundeep Jadhav, Srivatsa Madananth & Vijay Shankar Subramanian',
    phone: 'Available via official website',
    email: 'Available via official website',
    googleBusinessSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Physics+Motors+Gokul+Road+Hubballi',
    socialMediaLinks: [],
    officialWebsiteUrl: 'https://physicsmotors.com',
    websiteStatus: 'D',
    websiteAuditNotes:
      'Verified active official website at physicsmotors.com. Audited as a Category D Hubballi deep-tech comparator.',
    operatingEvidence:
      'Active website, Tracxn & TheCompanyCheck filings, KLE-CTIE alumni recognition, and Gamangatti factory address.',
    uniqueness:
      'Home-grown Hubballi deep-tech hardware startup designing high-efficiency EV motors and robotics actuators locally.',
    websiteOpportunity: 'Low',
    websiteOpportunitySummary: 'Already operates a dedicated official website (Category D comparator).',
    isTopTen: false,
    isTopFive: false,
    sources: [
      { label: 'Official Website · physicsmotors.com', url: 'https://physicsmotors.com' },
      { label: 'Tracxn · Physics Motors Profile', url: 'https://tracxn.com' },
      { label: 'KLE-CTIE · Incubated Ventures', url: 'https://klectie.com' },
    ],
  },
];

// =========================================================================
// TOP 10 SHORTLISTED CANDIDATES — FULL EDITORIAL DOSSIERS
// =========================================================================
export const TOP_TEN_DOSSIERS: TopTenDossier[] = [
  {
    businessId: 'sanmati-physiotherapy',
    rank: 1,
    introduction:
      'Sanmati Physiotherapy Clinic is a decade-old independent musculoskeletal and neurological rehabilitation practice in Shanti Nagar, Keshwapur, Hubballi, led by Dr. Harsha Bharatraj Yalgi (BPT, MHM). Beyond standard clinic electrotherapy, it operates an indoor aqua-therapy / hydrotherapy pool alongside chiropractic adjustments, acupuncture, spine rehabilitation, and therapeutic diet planning.',
    whyInteresting:
      'Indoor hydrotherapy is genuinely rare in Tier-2 Karnataka outside premier metro rehabilitation institutes. Sanmati already commands strong local patient trust (4.7–4.8★ across 200+ reviews) and creates educational video demonstrations on YouTube—yet lacks a structured clinical website to anchor that trust.',
    differentiator:
      'While most neighborhood physiotherapy clinics in Hubballi offer only traction tables, TENS, and ultrasound, Sanmati integrates buoyancy-assisted aquatic rehabilitation (crucial for severe knee osteoarthritis, post-arthroplasty recovery, and obese spine patients) with manual chiropractic and holistic exercise programming.',
    verifiedWebsiteAudit:
      'Category B (Social Media Only): Cross-checked across Google, Justdial, Apollo 24/7, Facebook (`facebook.com/sanmati.physiotherapy`), and YouTube (`@SanmatiPhysiotherapyClinic`). No standalone clinic domain exists.',
    whyItDeservesWebsite:
      'Patients searching for post-operative rehab, slipped disc relief, or hydrotherapy in Hubballi currently bounce between fragmented Justdial numbers and scattered YouTube clips. A dedicated website organizes clinician credentials, anatomical condition pathways, hydrotherapy safety guidance, and direct appointment inquiries into a cohesive medical-grade experience.',
    verifiedFactsSummary: [
      'Address: Plot No. 9, Shanti Nagar, Keshwapur, Hubballi 580023',
      'Lead Clinician: Dr. Harsha Bharatraj Yalgi (BPT, MHM)',
      'Verified Contact: +91 98447 64551',
      'Verified Services: Physiotherapy, indoor aqua/hydrotherapy, chiropractic, acupuncture, electrotherapy, spine/knee/shoulder rehab, diet planning',
      'Existing Channels: Active YouTube (@SanmatiPhysiotherapyClinic) & Facebook page; 200+ reviews (4.7–4.8★)',
    ],
    proposedPagesAndFeatures: [
      {
        page: 'Home & Quick Triage Strip',
        purpose:
          'Immediate clarity on Keshwapur location, clinic phone, hydrotherapy differentiator, and direct appointment request without marketing clutter.',
      },
      {
        page: 'Interactive Condition Explorer',
        purpose:
          'MBBS-informed anatomical guide covering Cervical/Lumbar Disc Bulge, Knee Osteoarthritis, Frozen Shoulder, and Post-Op Rehab—explaining red-flag symptoms that require orthopedic review first.',
      },
      {
        page: 'Indoor Hydrotherapy & Rehab Suite',
        purpose:
          'Explains hydrostatic buoyancy benefits, pool hygiene/safety, who qualifies, and what attire/medical clearance patients should bring.',
      },
      {
        page: 'Clinician Profile & Evidence Ethics',
        purpose:
          'Verified qualifications of Dr. Harsha Bharatraj Yalgi (BPT, MHM) with space for any additional clinic therapists confirmed in person.',
      },
      {
        page: 'Curated Exercise Video Library',
        purpose:
          'Embeds categorized demonstrations from the clinic’s existing YouTube channel paired with safe-practice disclaimers.',
      },
      {
        page: 'Appointment Enquiry & Pre-Visit Checklist',
        purpose:
          'Captures preferred slot, primary joint/symptom area, and reminds patients to bring MRI/X-ray films and orthopedic prescriptions.',
      },
    ],
    developmentChallenges: [
      'Must obtain Dr. Harsha Yalgi’s verification of exact consultation hours, hydrotherapy pool session protocol, and fee/package transparency before publishing live.',
      'Requires ethical medical copywriting that accurately distinguishes evidence-based physiotherapy from adjunctive modalities without making unsubstantiated cure claims.',
      'Clinic photography of the indoor hydrotherapy pool must exclude identifiable patients to protect medical privacy.',
    ],
  },
  {
    businessId: 'ramila-prashanti-mandir-hospice',
    rank: 2,
    introduction:
      'Ramila Prashanti Mandir Hospice Palliative Care Centre—located on the KCTRI campus in Navanagar, Hubballi—is North Karnataka’s first dedicated, 30-bed professionally managed hospice. Built by the Majethia Foundation in partnership with the Karnataka Cancer Therapy and Research Institute and modelled on Bengaluru’s Karunashraya, it opened in April 2023 after serving as a 60-bed COVID care centre in 2020.',
    whyInteresting:
      'It solves one of the most overlooked public-health gaps in North Karnataka: dignified, pain-free end-of-life care for advanced cancer and terminally ill patients whose families cannot manage complex nursing at home. Twenty of its 30 beds (male and female general wards) provide medical care, nursing, food, and stay completely free of cost.',
    differentiator:
      'Unlike acute oncology hospitals focused on curative chemotherapy or surgery, Ramila Prashanti Mandir focuses exclusively on total-pain relief, family counseling, spiritual comfort, a sunlit garden/gazebo lawn, and compassionate dignity—serving a multi-district catchment with no local peer.',
    verifiedWebsiteAudit:
      'Category A (No Official Website): Verified across the Indian Association of Palliative Care (IAPC) directory, The Hindu news archives, KCTRI references, and Justdial. No standalone hospice website exists.',
    whyItDeservesWebsite:
      'Distressed families across Dharwad, Gadag, Haveri, and Belagavi currently have no single authoritative webpage explaining whether care is free, what medical documents are required for admission, how physicians can refer patients, or how local citizens can volunteer or donate ethically.',
    verifiedFactsSummary: [
      'Address: KCTRI Campus, Navanagar, Hubballi 580025',
      'Founding Partnership: Majethia Foundation & Karnataka Cancer Therapy and Research Institute (KCTRI)',
      'Capacity: 30 beds (10 Male Free Ward, 10 Female Free Ward, 10 Special Wards)',
      'Verified Contact: +91 836 2001316 / +91 87923 66374 · majethiafoundationhospice@gmail.com',
      'Facilities: Free general-ward medical/nursing/food care, counseling, meditation hall, hygienic kitchen, garden gazebo',
    ],
    proposedPagesAndFeatures: [
      {
        page: 'Compassionate Overview & Helpline',
        purpose:
          'Calm, dignified landing screen with immediate admission helpline, free-care assurance, and Navanagar KCTRI directions.',
      },
      {
        page: 'Admission & Doctor Referral Guide',
        purpose:
          'Step-by-step admission eligibility, required oncology discharge summaries, ward types (Free vs. Special), and attending-family rules.',
      },
      {
        page: 'Understanding Palliative Care (Bilingual EN/KN)',
        purpose:
          'MBBS-authored myth-busting guide explaining pain relief, comfort care, and emotional support in accessible non-jargon language.',
      },
      {
        page: 'Life at Prashanti Mandir',
        purpose:
          'Showcases nursing ethos, counseling, spiritual neutrality, nutritious kitchen, and sunlit garden/gazebo environment.',
      },
      {
        page: 'Support, Volunteer & Transparency Portal',
        purpose:
          'Allows Hubballi medical students, nurses, and local philanthropists to inquire about volunteering or trust-verified donations.',
      },
    ],
    developmentChallenges: [
      'Requires formal institutional approval from both Majethia Foundation trustees and KCTRI leadership, which can take longer than an independent clinic owner.',
      'Extreme patient-privacy sensitivity: zero clinical/patient photography should be taken without strict ethics review—relying on architectural, garden, and staff-approved imagery.',
      'Requires deeply empathetic, restrained tone and Kannada translation review so grieving families feel welcomed, never overwhelmed.',
    ],
  },
  {
    businessId: 'kkgss-bengeri-khadi',
    rank: 3,
    introduction:
      'Founded on November 1, 1957 in Bengeri, Hubballi, the Karnataka Khadi Gramodyoga Samyukta Sangha (KKGSS) is a 17-acre model Khadi federation and India’s iconic Bureau of Indian Standards (BIS)-authorized manufacturing unit for the official Indian National Flag.',
    whyInteresting:
      'Few people outside Karnataka realize that the authentic handspun, handwoven Khadi Tiranga hoisted at national monuments originates from Bengeri in Hubballi. Beyond flags, the campus produces handmade paper, natural honey, herbal village soaps, and Khadi fabrics supporting rural artisan livelihoods.',
    differentiator:
      'Unrivaled national historical stature and BIS certification paired with authentic Gandhian village-industry sustainability—an institution no commercial textile brand can replicate.',
    verifiedWebsiteAudit:
      'Category C (Outdated / Downtime): Legacy domain `khadifederation.in` exists historically but suffers from outdated architecture and periodic downtime, leaving buyers reliant on scattered IndiaMART listings and Wikipedia articles.',
    whyItDeservesWebsite:
      'An institution of national pride deserves an archival-grade digital flagship that tells the story of its women spinners and weavers, educates citizens on the Flag Code of India, and enables transparent institutional flag and village-product inquiries.',
    verifiedFactsSummary: [
      'Address: Bengeri, Hubballi, Karnataka 580023 (17-acre campus)',
      'Established: November 1, 1957 (First Chairman: Late Shri V.T. Magadi)',
      'Distinction: BIS-authorized Indian National Flag Khadi manufacturing unit',
      'Products: National Flags, Khadi cotton/silk/wool garments, handmade paper, natural honey, organic village soaps, carpets',
    ],
    proposedPagesAndFeatures: [
      {
        page: 'Heritage & National Flag Craftsmanship',
        purpose:
          'Visual timeline of the 1957 founding and the exact BIS quality checks required to weave an official Khadi National Flag.',
      },
      {
        page: 'Interactive Flag Code & Care Guide',
        purpose:
          'Public educational reference on official flag dimensions, respectful hoisting, and folding protocols.',
      },
      {
        page: 'Village Industries Catalog',
        purpose:
          'Showcases Bengeri’s handmade paper, chemical-free soaps, honey, and handloom textiles with institutional/retail enquiry.',
      },
      {
        page: 'Bengeri Campus Visit & Regional Branches',
        purpose:
          'Visitor directions, showroom hours, and Karnataka branch directory (Bengaluru, Bilgi, Siddapur, Gaddanakeri, Kerur).',
      },
    ],
    developmentChallenges: [
      'Large federation governance structure makes official adoption/handover slower for a solo student project.',
      'Minimal direct overlap with MBBS clinical expertise compared to healthcare candidates.',
      'Requires strict adherence to the Flag Code of India in all visual graphics and product imagery.',
    ],
  },
  {
    businessId: 'mohan-skin-care',
    rank: 4,
    introduction:
      'Mohan Skin Care Clinic is a specialist clinical dermatology practice located at Kataria Trade Centre on Koppikar Road in central New Hubli, led by Dr. Mohan Shendre (MBBS, MD Dermatology, DNB).',
    whyInteresting:
      'Despite holding prestigious MD and DNB specialist qualifications in dermatology, the clinic has a completely blank independent digital footprint—no website and no social media pages—while glossy cosmetic chains dominate local search results.',
    differentiator:
      'Focuses on authentic medical dermatology (acne, eczema, contact dermatitis, skin allergies, pigmentation, dandruff, and scalp pathology) rather than high-margin cosmetic upsells, centrally located near Hubballi Junction.',
    verifiedWebsiteAudit:
      'Category A (No Official Website & No Social Media): Verified across Practo, Apollo 24/7, Eka.care, and Justdial. Zero independent web domain or clinic social handles exist.',
    whyItDeservesWebsite:
      'Patients searching for a trustworthy skin specialist in Hubballi often fall prey to unverified cosmetic salons or OTC steroid creams. A clean clinical website surfaces Dr. Shendre’s verified MD/DNB credentials and empowers patients with evidence-based skin education.',
    verifiedFactsSummary: [
      'Address: No. 22, 2nd Floor, Kataria Trade Centre, Above Airtel Office, Koppikar Road, Hubballi 580020',
      'Doctor: Dr. Mohan Shendre (MBBS, MD Dermatology, DNB)',
      'Verified Phone: +91 99645 19764',
      'Verified Services: General dermatology, acne, eczema, contact dermatitis, skin allergies, pigmentation, hair & scalp care',
    ],
    proposedPagesAndFeatures: [
      {
        page: 'Specialist Credentials & Clinic Overview',
        purpose:
          'Clear presentation of Dr. Mohan Shendre’s verified MBBS, MD, DNB background and Koppikar Road consultation location.',
      },
      {
        page: 'Evidence-Based Skin & Scalp Library',
        purpose:
          'MBBS-grounded patient articles on acne care, eczema barrier repair, fungal infection recurrence, and safe sun protection.',
      },
      {
        page: 'Public Health Warning: OTC Steroid Creams',
        purpose:
          'Dedicated awareness module warning against fairness/combination steroid creams that cause skin thinning and steroid-modified ringworm.',
      },
      {
        page: 'Appointment Request & First-Visit Checklist',
        purpose:
          'Reminds patients to bring previous tubes/prescriptions and avoid applying heavy makeup before dermatological examination.',
      },
    ],
    developmentChallenges: [
      'Zero existing photography or brand visual identity online—requires an in-person clinic visit and permission to capture exterior/waiting-area visuals.',
      'Busy clinical dermatology OPD schedule requires concise, respectful coordination with Dr. Shendre.',
      'Must avoid before/after cosmetic photo clichés to preserve serious clinical dermatology credibility.',
    ],
  },
  {
    businessId: 'hubli-lions-blood-bank',
    rank: 5,
    introduction:
      'Hubli Lions Blood Bank is a 24/7 charitable whole-blood centre situated inside the Vivekananda General Hospital Compound in Deshpande Nagar, Hubballi, operated under the Lions Club of Hubli.',
    whyInteresting:
      'In medical emergencies across Hubballi’s dense Deshpande Nagar hospital belt, families desperately search Google for verified 24/7 blood bank phone numbers and exact campus entry gates—yet this critical charitable bank has no standalone website.',
    differentiator:
      'Combines round-the-clock charitable reliability with a prime central Deshpande Nagar location inside a major hospital compound, backed by a trusted service organization.',
    verifiedWebsiteAudit:
      'Category A (No Official Website): Verified via GetBlood.in registry and Lions Club e-clubhouse listings. No dedicated blood bank domain exists.',
    whyItDeservesWebsite:
      'A fast, mobile-first website saves critical minutes during emergencies while mobilizing Hubballi’s massive college student community (KIMS, KLE Tech, PC Jabin) to organize regular voluntary blood donation camps.',
    verifiedFactsSummary: [
      'Address: CTS No. 440, Ward No. 1, Ground Floor, Vivekananda General Hospital Compound, Deshpande Nagar, Hubballi 580029',
      'Verified Contacts: Landline 0836-2258080 · Mobile +91 94480 07249 · Email dwdhublilionbb@gmail.com',
      'Operations: 24/7 charitable whole-blood service (registry notes whole-blood scope without on-site apheresis)',
    ],
    proposedPagesAndFeatures: [
      {
        page: 'Emergency Quick-Action Header & Directions',
        purpose:
          'One-tap call buttons (landline & mobile), 24/7 hours, and exact Vivekananda Hospital gate map.',
      },
      {
        page: 'Interactive Donor Eligibility Checker',
        purpose:
          'Simple 6-question MBBS/NACO-aligned self-check (age, weight, hemoglobin, last donation interval, recent illness/tattoos).',
      },
      {
        page: 'Blood Requisition & Compatibility Guide',
        purpose:
          'Explains what hospital requisition slip and cross-match sample patient attendants must bring, plus ABO/Rh compatibility basics.',
      },
      {
        page: 'Organize a College / Community Camp',
        purpose:
          'Structured booking form for Hubballi college NSS units and corporate clubs to schedule voluntary drives.',
      },
    ],
    developmentChallenges: [
      'Live blood-stock inventory requires real-time staff updates or e-RaktKosh API integration—so a college prototype must clearly avoid displaying fake live unit counts.',
      'Requires Lions Club committee approval for official logo use and verifying current component-separation status on-site.',
    ],
  },
  {
    businessId: 'ganasiri-wood-cold-press-oil',
    rank: 6,
    introduction:
      'Ganasiri Wood Cold Press Oil is a local Shanti Colony, Hubballi producer extracting pure, unrefined edible oils—groundnut, safflower, coconut, and sesame—using traditional wooden ghani (cold-press) mills.',
    whyInteresting:
      'Connects North Karnataka’s agricultural heritage (especially Dharwad-belt groundnut and safflower/kusube) with urban families’ surging interest in chemical-free preventive nutrition.',
    differentiator:
      'Operates transparently inside Hubballi with active YouTube extraction videos and direct local delivery, offering fresh-pressed local oils without metro D2C markups.',
    verifiedWebsiteAudit:
      'Category B (Social Media & Short-Link Only): Uses YouTube videos and a short order link (`ganasiritail.link`) plus IndiaMART/Justdial, with no dedicated branded website.',
    whyItDeservesWebsite:
      'Consumers frequently struggle to distinguish genuine wood-pressed oils from commercial refined blends. A clean editorial storefront with transparent extraction explanations, nutritional lipid literacy, and refill ordering builds immediate household trust.',
    verifiedFactsSummary: [
      'Address: Near Shankarlinga Temple, Shanti Colony, Hubballi 580032',
      'Verified Phones: +91 80737 98760 / +91 77602 39811',
      'Verified Products: Wood cold-pressed groundnut, safflower, coconut, and sesame oils',
      'Existing Channels: YouTube demonstrations, ganasiritail.link, Justdial, IndiaMART',
    ],
    proposedPagesAndFeatures: [
      {
        page: 'Oil Catalog & Cooking-Method Matcher',
        purpose:
          'Matches each oil (Groundnut, Safflower, Coconut, Sesame) to Indian cooking temperatures and flavor profiles.',
      },
      {
        page: 'Preventive Nutrition & Lipid Facts',
        purpose:
          'Objective MBBS-reviewed primer on fatty-acid balance, smoke points, and avoiding reheated/trans-fat oils (without exaggerated medical claims).',
      },
      {
        page: 'Inside the Shanti Colony Wooden Ghani',
        purpose:
          'Visual storytelling of seed selection, cold extraction temperature, and natural sedimentation.',
      },
      {
        page: 'Direct Refill & WhatsApp Order Form',
        purpose:
          'Bottle-size calculator and zero-friction WhatsApp order summary for Hubballi–Dharwad delivery.',
      },
    ],
    developmentChallenges: [
      'Must carefully keep nutritional information strictly educational and FSSAI-compliant without making therapeutic cure claims.',
      'Individual founder story and FSSAI license number must be verified directly with the owner before any commercial launch.',
    ],
  },
  {
    businessId: 'sumadhwa-sandhya-kirana',
    rank: 7,
    introduction:
      'Sumadhwa Seva Pratishthana operates "Sandhya Kirana," a non-profit senior citizen assisted-living home and social welfare trust located in Silver Park, Devangpeth Main Road, Bengeri, Hubballi.',
    whyInteresting:
      'Combines dignified elder housing with proactive geriatric health camps and wellness support for senior citizens and vulnerable women—filling a fast-growing demographic need in Hubballi.',
    differentiator:
      'Community-rooted charitable trust model in residential Bengeri rather than an expensive corporate retirement villa, prioritizing medical check-up camps and personal companionship.',
    verifiedWebsiteAudit:
      'Category A (No Official Website): Verified across 1ngo.in and Justdial. No standalone website or official social media presence exists.',
    whyItDeservesWebsite:
      'NRI or out-of-station Hubballi families searching for trustworthy senior care need clear visibility into resident routines, medical oversight, visiting hours, and genuine trust credentials.',
    verifiedFactsSummary: [
      'Address: #95/97, Silver Park, 5th Cross, Near Harsha Residency, Devangpeth Main Road, Bengeri, Hubballi 580023',
      'Verified Phone: +91 94481 22733',
      'Activities: Senior citizen assisted living, regular geriatric medical check-up camps, health awareness, elder & women welfare',
    ],
    proposedPagesAndFeatures: [
      {
        page: 'Life & Care Standards at Sandhya Kirana',
        purpose:
          'Daily schedule, nutritious meals, safety measures, and compassionate caregiving ethos.',
      },
      {
        page: 'Geriatric Health & Medical Camp Calendar',
        purpose:
          'Highlights periodic doctor visits, chronic-care monitoring, and opportunities for Hubballi MBBS/nursing volunteers.',
      },
      {
        page: 'Admission Process & Family Visits',
        purpose:
          'Transparent intake checklist, documentation requirements, and Bengeri directions.',
      },
      {
        page: 'Sponsor a Meal or Medical Camp',
        purpose:
          'Clear inquiry flow for local Hubballi residents wishing to celebrate family occasions by supporting elder meals or check-ups.',
      },
    ],
    developmentChallenges: [
      'Resident dignity and privacy must be strictly respected in all photography and storytelling.',
      'Detailed fee/charitable subsidy rules and trustee details must be gathered via an in-person Bengeri visit.',
    ],
  },
  {
    businessId: 'neo-cafe-books-coffee',
    rank: 8,
    introduction:
      'Neo Cafe (Neo Books and Coffee), situated opposite Ganesha Temple in New Cotton Market, Hubballi, is an independent book-café and social hub renowned for hosting Hubballi’s international tabletop board-game meet-ups.',
    whyInteresting:
      'Represents a refreshing cultural third-place in Hubballi—offering screen-free community connection, quiet reading corners, curated coffee, and structured board-gaming nights for students and young professionals.',
    differentiator:
      'While most cafés in Hubballi compete purely on Instagram aesthetics or fast food, Neo Cafe owns a unique intellectual and community-club identity centered on books and tabletop games.',
    verifiedWebsiteAudit:
      'Category B (Social / Community Mentions Only): Listed on Justdial and featured in YouTube vlogs and Reddit Hubballi board-game meet-up posts, with no official website.',
    whyItDeservesWebsite:
      'A dedicated website turns word-of-mouth board-game nights and book clubs into a discoverable city-wide calendar, boosting weekday reading traffic and weekend event bookings.',
    verifiedFactsSummary: [
      'Address: Opposite Ganesha Temple, New Cotton Market, Hubballi 580029',
      'Core Offerings: Book-café reading space, espresso & specialty coffee, international board-game club hosting',
      'Community Evidence: Active Reddit Hubballi meet-up venue, YouTube local reviews, Justdial listing',
    ],
    proposedPagesAndFeatures: [
      {
        page: 'Board-Game Library Explorer',
        purpose:
          'Filterable catalog of tabletop games by player count, difficulty, and play duration.',
      },
      {
        page: 'Weekend Meet-Up & Book-Club Calendar',
        purpose:
          'Simple RSVP flow for Hubballi board-game nights, open-mic readings, and silent reading hours.',
      },
      {
        page: 'Coffee & Café Menu',
        purpose:
          'Clean, scannable espresso, cold-brew, and snack menu verified directly with the café.',
      },
      {
        page: 'New Cotton Market Visit Guide',
        purpose:
          'Opening hours, quiet-study Wi-Fi etiquette, and landmark directions opposite Ganesha Temple.',
      },
    ],
    developmentChallenges: [
      'Low direct overlap with MBBS clinical education (tangential mental-wellness / screen-free community angle only).',
      'Owner contact and exact game/menu inventory require an in-person visit to New Cotton Market.',
    ],
  },
  {
    businessId: 'fable-cafe-doughpaze',
    rank: 9,
    introduction:
      'Fable Cafe (Fable by Doughpaze) in Bailappanavar Nagar, Vidyanagar, Hubballi is a pure-vegetarian artisanal bakery café born out of the beloved local Doughpaze baking brand, known for custom celebration cakes, croissants, specialty coffee, and cozy private seating.',
    whyInteresting:
      'Showcases modern Tier-2 culinary entrepreneurship—turning a local Hubballi artisanal baking brand into an elevated hospitality space right near Vidyanagar’s university and residential belt.',
    differentiator:
      'Combines bespoke patisserie and celebration cake craftsmanship with a 100% pure-vegetarian specialty café menu and intimate celebration nooks.',
    verifiedWebsiteAudit:
      'Category B (Instagram & Aggregators Only): Relies on Instagram (@doughpaze / @fable.hubballi) and Magicpin; no standalone website exists.',
    whyItDeservesWebsite:
      'Ordering a custom tiered cake via Instagram DMs creates endless back-and-forth on flavors, weights, eggless options, and lead times. A sleek website streamlines bespoke cake inquiries and private celebration table bookings.',
    verifiedFactsSummary: [
      'Address: Bailappanavar Nagar, Vidya Nagar (Near Shirur Park / Opp. Neo Cafe), Hubballi 580029',
      'Core Offerings: Artisanal croissants, custom celebration cakes (Doughpaze), pure-veg pizzas/comfort food, specialty coffee',
      'Existing Channels: Instagram & Magicpin profiles',
    ],
    proposedPagesAndFeatures: [
      {
        page: 'Custom Celebration Cake Builder',
        purpose:
          'Structured inquiry wizard for cake weight, flavor, dietary preference (100% eggless), inscription, and pickup date.',
      },
      {
        page: 'Artisanal Bakery & Pure-Veg Café Menu',
        purpose:
          'Editorial menu showcasing croissants, wood-fired style pizzas, and specialty brews.',
      },
      {
        page: 'Private Celebration Nook Booking',
        purpose:
          'Allows families and college groups to reserve cozy celebration seating in advance.',
      },
    ],
    developmentChallenges: [
      'Hospitality/food domain offers limited opportunity to showcase MBBS clinical knowledge.',
      'Requires fresh, high-resolution pastry and interior photography approved by the founders.',
    ],
  },
  {
    businessId: 'bhuvaneshwari-seva-samsthe',
    rank: 10,
    introduction:
      'Bhuvaneshwari Seva Samsthe is a grassroots social and public-health NGO headquartered at Arod Plaza, Patheh Nagar, Anand Nagar Road in Old Hubli, delivering free community medical check-up camps, nutrition and hygiene awareness, and youth livelihood programs.',
    whyInteresting:
      'Directly mirrors the core mission of MBBS Community Medicine (PSM): taking preventive screening, nutrition education, and hygiene literacy into underserved urban wards in Old Hubli.',
    differentiator:
      'Hyper-local presence in Old Hubli combining preventive health camps with sustainable youth livelihood and community mobilization.',
    verifiedWebsiteAudit:
      'Category A (No Official Website): Verified via 1ngo.in directory only. No dedicated domain or active public social media website exists.',
    whyItDeservesWebsite:
      'Grassroots NGOs frequently struggle to secure CSR grants or attract volunteer doctors without an official, transparent digital footprint documenting their camps and registration status.',
    verifiedFactsSummary: [
      'Address: Arod Plaza, Patheh Nagar, Anand Nagar Road, Old Hubli, Hubballi 580024',
      'Verified Phone: +91 95352 90842',
      'Activities: Free medical check-up camps, preventive consultations, nutrition & personal hygiene sessions, youth livelihood training',
    ],
    proposedPagesAndFeatures: [
      {
        page: 'Mission & Old Hubli Impact Overview',
        purpose:
          'Establishes organizational credibility for local citizens, doctors, and corporate CSR partners.',
      },
      {
        page: 'Upcoming Health Camp Schedule',
        purpose:
          'Publishes ward-level dates, services offered, and eligibility for free check-ups.',
      },
      {
        page: 'Preventive Nutrition & Hygiene Guides',
        purpose:
          'Downloadable visual awareness guides written in clear English and Kannada.',
      },
      {
        page: 'Volunteer Doctor & Partner Registration',
        purpose:
          'Connects Hubballi medical/nursing students and clinicians to weekend Old Hubli outreach camps.',
      },
    ],
    developmentChallenges: [
      'Minimal public documentation or photographs online—requires direct field visits in Old Hubli to gather verified camp records and registration details.',
    ],
  },
];

// =========================================================================
// TOP 5 WEIGHTED SCORING EVALUATIONS
// =========================================================================
export const TOP_FIVE_EVALUATIONS: TopFiveEvaluation[] = [
  {
    businessId: 'sanmati-physiotherapy',
    scores: {
      digitalGap: 9.5,
      uniqueness: 9.0,
      webPotential: 9.5,
      businessBenefit: 9.0,
      mbbsRelevance: 9.5,
      infoAvailability: 8.5,
    },
    rationale: {
      digitalGap:
        'Category B (Facebook & YouTube only): Zero dedicated website despite 10+ years of local reputation and 200+ patient reviews.',
      uniqueness:
        'Rare indoor hydrotherapy / aqua-therapy pool in Hubballi integrated with musculoskeletal rehab, chiropractic, and acupuncture.',
      webPotential:
        'Exceptional multi-page scope: anatomical condition explorer, hydrotherapy suitability guide, embedded exercise library, and appointment intake.',
      businessBenefit:
        'Unifies fragmented directory/YouTube traffic into a trustworthy referral destination for orthopedic surgeons and chronic-pain patients.',
      mbbsRelevance:
        'Direct synergy with orthopedics, neurology, physical medicine & rehabilitation (PMR), biomechanics, and post-operative recovery.',
      infoAvailability:
        'High: Verified clinician credentials, Keshwapur address, phone, and active YouTube video channel offering abundant authentic visual reference.',
    },
  },
  {
    businessId: 'ramila-prashanti-mandir-hospice',
    scores: {
      digitalGap: 10.0,
      uniqueness: 9.5,
      webPotential: 8.5,
      businessBenefit: 9.5,
      mbbsRelevance: 10.0,
      infoAvailability: 6.5,
    },
    rationale: {
      digitalGap:
        'Category A: Complete absence of any standalone official website despite being North Karnataka’s first dedicated 30-bed hospice.',
      uniqueness:
        'Pioneering Karunashraya-model charitable hospice offering completely free general-ward care, food, counseling, and dignity across North Karnataka.',
      webPotential:
        'Deeply meaningful compassionate UX: admission pathway, bilingual palliative myth-busting, doctor referral guide, and donor transparency.',
      businessBenefit:
        'High public-health leverage—helps distressed families find free end-of-life care quickly and strengthens institutional donor trust.',
      mbbsRelevance:
        'Maximum clinical & ethical resonance: palliative medicine, total-pain management, oncology care, and empathetic patient-family communication.',
      infoAvailability:
        'Moderate: Verified via IAPC and The Hindu with phone/email, but clinical privacy rules and dual-trust approvals restrict candid photography.',
    },
  },
  {
    businessId: 'kkgss-bengeri-khadi',
    scores: {
      digitalGap: 7.5,
      uniqueness: 10.0,
      webPotential: 9.5,
      businessBenefit: 8.5,
      mbbsRelevance: 3.5,
      infoAvailability: 9.0,
    },
    rationale: {
      digitalGap:
        'Category C: Legacy domain khadifederation.in exists historically but suffers from outdated structure and downtime rather than total absence.',
      uniqueness:
        'Unmatched national distinction as India’s BIS-authorized Khadi National Flag manufacturing campus since 1957 plus eco village industries.',
      webPotential:
        'Museum-grade editorial storytelling, interactive Flag Code guide, artisan profiles, and village-industry product showcase.',
      businessBenefit:
        'Modernizes institutional flag ordering and opens nationwide visibility for handmade paper, organic soaps, and natural honey.',
      mbbsRelevance:
        'Low direct clinical relevance; limited to broad environmental sustainability and rural livelihood well-being.',
      infoAvailability:
        'Very high: Extensively documented in Wikipedia, national press, historical records, and a publicly visitable Bengeri campus.',
    },
  },
  {
    businessId: 'hubli-lions-blood-bank',
    scores: {
      digitalGap: 9.5,
      uniqueness: 7.0,
      webPotential: 8.0,
      businessBenefit: 9.0,
      mbbsRelevance: 9.5,
      infoAvailability: 5.5,
    },
    rationale: {
      digitalGap:
        'Category A: No standalone official website; contact information is fragmented across third-party blood portals.',
      uniqueness:
        'High civic necessity as a 24/7 charitable Deshpande Nagar blood centre, though the operating model itself is conventional.',
      webPotential:
        'Practical interactive tools: voluntary donor eligibility checker, ABO/Rh compatibility reference, camp scheduler, and emergency helpline.',
      businessBenefit:
        'Direct life-saving utility during emergencies and stronger voluntary donation mobilization across Hubballi colleges.',
      mbbsRelevance:
        'Strong hematology, transfusion medicine, NACO screening guidelines, and public-health donor-education alignment.',
      infoAvailability:
        'Limited online visuals: Verified address, landline, mobile, and email, but requires on-site coordination for photographs and lab scope.',
    },
  },
  {
    businessId: 'mohan-skin-care',
    scores: {
      digitalGap: 10.0,
      uniqueness: 6.5,
      webPotential: 8.0,
      businessBenefit: 8.0,
      mbbsRelevance: 9.0,
      infoAvailability: 5.5,
    },
    rationale: {
      digitalGap:
        'Category A: Zero official website and zero official social media pages despite strong MD, DNB specialist qualifications.',
      uniqueness:
        'Trustworthy specialist clinical dermatology practice, though less structurally rare than an indoor hydrotherapy clinic or regional hospice.',
      webPotential:
        'Strong clinical content hub: skin/scalp condition guides, OTC steroid-abuse public awareness, and appointment request workflow.',
      businessBenefit:
        'Captures local search demand directly for a qualified dermatologist instead of losing patients to commercial salons or aggregators.',
      mbbsRelevance:
        'High clinical dermatology, topical pharmacology, and tropical infectious-skin-disease relevance.',
      infoAvailability:
        'Verified credentials, Koppikar Road address, and phone, but zero existing clinic photographs or digital assets online.',
    },
  },
];

export const FINAL_RECOMMENDATION_NARRATIVE = {
  primaryId: 'sanmati-physiotherapy',
  runnerUpId: 'ramila-prashanti-mandir-hospice',
  headline: 'Sanmati Physiotherapy Clinic — Keshwapur, Hubballi',
  subheadline:
    'The optimal intersection of a verified zero-website gap, rare clinical infrastructure (indoor hydrotherapy pool), deep MBBS musculoskeletal relevance, and immediate single-owner accessibility.',
  whySelected:
    'Sanmati Physiotherapy Clinic achieves the highest weighted score (92.25 / 100) because it satisfies every practical and academic requirement simultaneously. It is a real, thriving, 4.7–4.8★ Hubballi medical practice with a genuinely rare clinical differentiator—an indoor aqua-therapy / hydrotherapy pool—yet operates without an official website. Because it is led directly by a single verifiable clinician (Dr. Harsha Bharatraj Yalgi, BPT, MHM) who already creates educational YouTube videos, an MBBS student can realistically visit Shanti Nagar, obtain permission, verify clinical protocols directly, and build an extraordinary patient-centred prototype within a college semester.',
  whyBetterThanOthers: [
    {
      comparedTo: '#2 Ramila Prashanti Mandir Hospice (91.75 / 100)',
      reason:
        'Ramila Prashanti Mandir is an extraordinary #1 pro-bono social-impact runner-up (trailing by just 0.50 points), but involves dual institutional governance (Majethia Foundation + KCTRI) and sensitive terminal-care privacy constraints that can slow down a time-boxed college project. Sanmati gives you direct clinician access, abundant existing exercise media, and rich interactive clinical UI possibilities.',
    },
    {
      comparedTo: '#3 KKGSS Bengeri Khadi (83.00 / 100)',
      reason:
        'KKGSS has unmatched cultural prestige, but already holds a legacy domain (Category C) and provides minimal opportunity to showcase your MBBS medical communication and clinical reasoning skills.',
    },
    {
      comparedTo: '#4 Hubli Lions Blood Bank (82.25 / 100) & #5 Mohan Skin Care (80.50 / 100)',
      reason:
        'Both have genuine Category A gaps and high medical relevance, but lack existing visual/video media and offer narrower visual storytelling than an indoor hydrotherapy and multidisciplinary rehabilitation centre.',
    },
  ],
  problemSolved:
    'Patients in Hubballi dealing with lumbar disc prolapse, knee osteoarthritis, frozen shoulder, or post-surgery recovery currently encounter Sanmati Physiotherapy Clinic only as a phone number on Justdial or isolated exercise clips on YouTube. They cannot see how hydrotherapy works, whether it is safe for their condition, what qualifications the clinician holds, or what imaging reports to bring. The proposed website transforms scattered social fragments into a structured clinical trust and patient-education platform.',
  standoutPrototypeFeatures: [
    'Interactive Anatomical Condition Explorer: Patients select Cervical Spine, Lumbar Spine, Knee, Shoulder, or Post-Op Rehab to read clear MBBS-reviewed pathophysiology, conservative rehab goals, and orthopedic red-flag warnings.',
    'Indoor Hydrotherapy Readiness Guide: Explains buoyancy-assisted joint offloading, water safety, and a simple self-screening checklist (open wounds, uncontrolled hypertension, fear of water) before booking.',
    'Verified vs. Educational Content Separation: Clearly displays Dr. Harsha Yalgi’s verified BPT, MHM credentials and Keshwapur timings alongside structured exercise videos embedded from the clinic’s existing YouTube channel.',
    'Bilingual English / Kannada Clinical Glossary Toggle: Makes joint and spine care genuinely accessible to older Hubballi–Dharwad patients and rural referrals.',
    'Pre-Visit Preparation & Appointment Request: Captures patient timing preferences and reminds them to bring X-ray/MRI films and orthopedic prescriptions.',
  ],
  approachSteps: [
    'Step 1 — Prepare a 2-Page Mobile Wireframe First: Sketch a clean Home + Hydrotherapy Guide prototype on your laptop/tablet using ONLY verified public facts so Dr. Yalgi can immediately see the quality and respectfulness of your academic work.',
    'Step 2 — Visit During Off-Peak Hours: Call +91 98447 64551 beforehand or visit Plot No. 9, Shanti Nagar, Keshwapur during a mid-morning or early-afternoon lull—introduce yourself clearly as a local MBBS student working on a zero-cost college project.',
    'Step 3 — Emphasize Clinical Accuracy & Consent: Assure Dr. Yalgi that zero clinical claims, timings, or fees will be invented, no patient photos will be used, and nothing will be published publicly without his explicit review.',
    'Step 4 — Gather 4 Verified Inputs in 15 Minutes: Confirm exact OPD/hydrotherapy hours, verified team qualifications, 3–5 approved facility photos (empty pool & rehab room), and his top 5 patient FAQs.',
  ],
};
