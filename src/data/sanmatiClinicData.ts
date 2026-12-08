import heroClinicImg from '../assets/images/sanmati_hero_clinic_1796725924423.jpg';
import aquaPoolImg from '../assets/images/sanmati_aqua_pool_1796725925087.jpg';
import spineCareImg from '../assets/images/sanmati_spine_care_1796725924771.jpg';
import doctorPortraitImg from '../assets/images/sanmati_doctor_portrait_1796725926892.jpg';
import clinicInteriorImg from '../assets/images/sanmati_clinic_interior_1796725927431.jpg';

export const CLINIC_IMAGES = {
  hero: heroClinicImg,
  aquaPool: aquaPoolImg,
  spineCare: spineCareImg,
  doctorPortrait: doctorPortraitImg,
  clinicInterior: clinicInteriorImg,
};

export const SANMATI_CLINIC_INFO = {
  name: 'Sanmati Physiotherapy Clinic',
  shortName: 'Sanmati',
  tagline: 'Evidence-Led Physiotherapy, Spine Care & Indoor Aqua Therapy in Hubballi',
  leadClinician: 'Dr. Harsha Bharatraj Yalgi',
  credentials: 'BPT, MHM',
  role: 'Founder & Lead Physiotherapist',
  established: '2015',
  yearsActive: '10+ Years',
  rating: '4.8',
  reviewCount: '200+',
  reviewSource: 'Justdial Verified Reviews',
  phoneDisplay: '+91 98447 64551',
  phoneHref: 'tel:+919844764551',
  whatsappNumber: '919844764551',
  addressLine1: 'Plot No. 9, Shanti Nagar, Keshwapur',
  addressLine2: 'Hubballi, Karnataka 580023',
  fullAddress: 'Plot No. 9, Shanti Nagar, Keshwapur, Hubballi, Karnataka 580023',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Sanmati+Physiotherapy+Clinic+Shanti+Nagar+Keshwapur+Hubballi+580023',
  youtubeUrl: 'https://www.youtube.com/@SanmatiPhysiotherapyClinic',
  youtubeHandle: '@SanmatiPhysiotherapyClinic',
  facebookUrl: 'https://www.facebook.com/sanmati.physiotherapy',
  hours: [
    { days: 'Monday – Saturday (Morning)', time: '9:30 AM – 1:30 PM' },
    { days: 'Monday – Saturday (Evening)', time: '4:30 PM – 8:00 PM' },
    { days: 'Sunday', time: 'By Prior Appointment Only' },
  ],
};

export interface ClinicService {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Signature Specialty' | 'Core Clinical Care' | 'Integrative Rehab';
  summary: string;
  heroImage: string;
  imageAlt: string;
  idealFor: string[];
  sessionSteps: { step: string; title: string; detail: string }[];
  clinicalBenefits: string[];
  durationNote: string;
  faqs: { q: string; a: string }[];
}

export const SANMATI_SERVICES: ClinicService[] = [
  {
    slug: 'aqua-therapy',
    title: 'Indoor Aqua Therapy & Hydrotherapy',
    shortTitle: 'Indoor Aqua Therapy',
    category: 'Signature Specialty',
    summary:
      'Supervised warm-water rehabilitation inside our dedicated Keshwapur indoor pool—using natural buoyancy to offload painful joints and restore confident movement.',
    heroImage: CLINIC_IMAGES.aquaPool,
    imageAlt: 'Supervised indoor hydrotherapy pool session with buoyant mobility support',
    idealFor: [
      'Knee & Hip Osteoarthritis where land walking causes sharp pain',
      'Post-Total Knee Replacement (TKR) & Post-ACL surgical recovery',
      'Lumbar Disc Bulge, Chronic Lower Back Pain & Sciatica',
      'Balance, Stroke & Neurological Gait Rehabilitation',
      'Senior Mobility & Weight-Offloaded Exercise',
    ],
    sessionSteps: [
      {
        step: '01',
        title: 'Land Clinical Screening',
        detail:
          'Dr. Harsha Yalgi evaluates joint range, surgical clearances, skin/wound readiness, and pain baseline before entering the pool.',
      },
      {
        step: '02',
        title: '1-on-1 Guided Pool Session',
        detail:
          'Perform controlled gait, buoyancy-assisted flexion, and gentle resistance movements in shallow-to-chest depth with full handrail support.',
      },
      {
        step: '03',
        title: 'Land-Transition Progression',
        detail:
          'As joint inflammation calms and muscles strengthen in water, protocols gradually transition to confident stair climbing and daily land activity.',
      },
    ],
    clinicalBenefits: [
      'Buoyancy reduces effective joint weight-bearing by 50% at waist depth and up to 70% at chest depth.',
      'Gentle hydrostatic pressure helps calm post-operative and arthritic joint swelling.',
      'No swimming ability required—all exercises are performed standing in controlled clinical depth with handrails and direct supervision.',
    ],
    durationNote: 'Typical session: 30–45 mins · Dedicated indoor Keshwapur facility',
    faqs: [
      {
        q: 'Do I need to know how to swim for Aqua Therapy?',
        a: 'No. You never need to swim or put your head underwater. Sessions take place at safe standing depth with stainless steel support rails and direct physiotherapist supervision.',
      },
      {
        q: 'What should I bring to my indoor hydrotherapy session?',
        a: 'Bring comfortable nylon/synthetic swimwear or light athletic shorts and T-shirt, a dry towel, non-slip slippers, and any recent orthopaedic prescriptions or X-rays.',
      },
    ],
  },
  {
    slug: 'physiotherapy',
    title: 'Musculoskeletal Physiotherapy & Rehab',
    shortTitle: 'Physiotherapy & MSK',
    category: 'Core Clinical Care',
    summary:
      'Hands-on manual mobilization, therapeutic exercise prescription, and biomechanical correction designed to treat the root cause of acute and chronic pain.',
    heroImage: CLINIC_IMAGES.hero,
    imageAlt: 'Physiotherapist guiding active shoulder and upper spine mobility stretch',
    idealFor: [
      'Frozen Shoulder, Rotator Cuff Tears & Shoulder Impingement',
      'Ligament Sprains, Tendinitis & Sports Injuries',
      'Post-Fracture Stiffness & Post-Surgical Orthopaedic Recovery',
      'Ergonomic Neck, Upper Back & Desk-Posture Strain',
    ],
    sessionSteps: [
      {
        step: '01',
        title: 'Detailed Functional Diagnosis',
        detail:
          'Orthopaedic movement testing, posture mapping, and review of MRI/X-ray reports to pinpoint mechanical pain drivers.',
      },
      {
        step: '02',
        title: 'Manual Therapy & Pain Relief',
        detail:
          'Targeted joint mobilization, myofascial release, and neuromuscular activation tailored to your comfort threshold.',
      },
      {
        step: '03',
        title: 'Personalized Home Exercise Plan',
        detail:
          'Practical daily mobility routines reinforced by Dr. Harsha Yalgi’s educational exercise videos so recovery holds long-term.',
      },
    ],
    clinicalBenefits: [
      'Addresses underlying joint stiffness and muscle imbalance rather than masking symptoms temporarily.',
      'Structured recovery milestones tracked session by session.',
      'Seamless coordination with Hubballi orthopaedic surgeons for post-operative care.',
    ],
    durationNote: 'Typical session: 40–50 mins · Hands-on 1-on-1 supervision',
    faqs: [
      {
        q: 'Do I need a doctor’s referral to visit Sanmati Physiotherapy Clinic?',
        a: 'No referral is mandatory for musculoskeletal physiotherapy. However, if you have recent X-rays, MRI scans, or post-surgery discharge notes, please bring them along.',
      },
    ],
  },
  {
    slug: 'chiropractic',
    title: 'Chiropractic Adjustments & Spinal Mobilization',
    shortTitle: 'Chiropractic & Spine',
    category: 'Core Clinical Care',
    summary:
      'Precise, controlled spinal alignment and segmental mobilization aimed at relieving nerve compression, mechanical stiffness, and recurring back or neck episodes.',
    heroImage: CLINIC_IMAGES.spineCare,
    imageAlt: 'Clinical cervical and thoracic spinal alignment assessment',
    idealFor: [
      'Mechanical Lower Back Pain & Facet Joint Locking',
      'Cervical Spondylosis, Stiff Neck & Tension Headaches',
      'Lumbar Disc Bulge & Radiating Sciatica Relief (Non-Surgical)',
      'Sacroiliac (SI) Joint Dysfunction & Postural Imbalance',
    ],
    sessionSteps: [
      {
        step: '01',
        title: 'Spinal & Neurological Screening',
        detail:
          'Careful red-flag exclusion, segmental palpation, and nerve-tension testing before any manual adjustment.',
      },
      {
        step: '02',
        title: 'Controlled Mobilization / Adjustment',
        detail:
          'Gentle graded spinal mobilization or targeted chiropractic adjustment adapted to patient age and bone health.',
      },
      {
        step: '03',
        title: 'Core Stabilization & Posture Training',
        detail:
          'Deep stabilizing exercises that keep newly mobilized segments supported during sitting, driving, and daily lifting.',
      },
    ],
    clinicalBenefits: [
      'Non-surgical, drug-free mechanical decompression for stubborn spinal stiffness.',
      'Always paired with physiotherapy strengthening—never quick stand-alone cracks without stabilization.',
      'Gentle low-force mobilization alternatives available for senior patients.',
    ],
    durationNote: 'Typical session: 35–45 mins · Assessment-led safety first',
    faqs: [
      {
        q: 'Are chiropractic adjustments painful or risky for older adults?',
        a: 'No. Every patient undergoes thorough screening first. For seniors or patients with osteoporosis, we strictly use gentle graded mobilization and aqua/manual decompression instead of high-velocity thrusts.',
      },
    ],
  },
  {
    slug: 'acupuncture-electrotherapy',
    title: 'Acupuncture & Clinical Electrotherapy',
    shortTitle: 'Acupuncture & Electro',
    category: 'Integrative Rehab',
    summary:
      'Evidence-informed neuromodulation combining sterile acupuncture and clinical electrotherapy (IFT, TENS, Ultrasound) to calm acute nerve pain and deep muscle spasm.',
    heroImage: CLINIC_IMAGES.clinicInterior,
    imageAlt: 'Spotless private clinical rehabilitation bays at Sanmati Physiotherapy Clinic',
    idealFor: [
      'Acute Sciatic Nerve Pain & Cervical Radiculopathy',
      'Deep Myofascial Trigger Points & Chronic Shoulder Spasm',
      'Plantar Fasciitis, Tennis Elbow & Localized Tendon Inflammation',
      'Patients seeking non-pharmacological pain modulation alongside rehab',
    ],
    sessionSteps: [
      {
        step: '01',
        title: 'Trigger-Point & Pain Mapping',
        detail:
          'Locate irritated neuromuscular junctions and inflamed soft tissues causing protective guarding.',
      },
      {
        step: '02',
        title: 'Targeted Modality Application',
        detail:
          'Single-use sterile needles or calibrated electrotherapy parameters administered comfortably in private treatment bays.',
      },
      {
        step: '03',
        title: 'Immediate Active Movement Window',
        detail:
          'Capitalize on the post-session pain reduction window to perform gentle mobility exercises that lock in gains.',
      },
    ],
    clinicalBenefits: [
      'Interrupts stubborn pain-spasm cycles so hands-on therapy and exercise become comfortable.',
      'Strict hygiene protocols using sterile, single-use disposables.',
      'Integrated into a comprehensive active rehabilitation plan.',
    ],
    durationNote: 'Typical session: 30–40 mins · Often combined with manual rehab',
    faqs: [
      {
        q: 'Is acupuncture used on its own or with physiotherapy?',
        a: 'At Sanmati, acupuncture and electrotherapy are primarily used to calm acute pain and spasm so you can progress smoothly into active strengthening and lasting recovery.',
      },
    ],
  },
  {
    slug: 'spine-joint-rehab',
    title: 'Non-Surgical Spine & Joint Rehabilitation',
    shortTitle: 'Spine & Joint Rehab',
    category: 'Core Clinical Care',
    summary:
      'Structured multi-week rehabilitation programs for chronic disc bulge, knee osteoarthritis, frozen shoulder, and post-operative recovery—blending land and aquatic care.',
    heroImage: CLINIC_IMAGES.spineCare,
    imageAlt: 'Structured spinal and joint rehabilitation assessment',
    idealFor: [
      'Slip Disc (L4-L5 / L5-S1) & Chronic Sciatica',
      'Grade I–III Knee Osteoarthritis aiming to delay or avoid surgery',
      'Adhesive Capsulitis (Frozen Shoulder) & Diabetic Shoulder Stiffness',
      'Post-TKR, Post-Spine Surgery & Post-Fracture Mobility Restoration',
    ],
    sessionSteps: [
      {
        step: '01',
        title: 'Baseline Mobility & Pain Scoring',
        detail:
          'Document measurable joint angles, walking tolerance, and daily functional goals (stairs, sitting, prayer/floor posture).',
      },
      {
        step: '02',
        title: 'Phased Hybrid Protocol',
        detail:
          'Combine Indoor Aqua Therapy during painful flare phases with progressive land strengthening and manual joint care.',
      },
      {
        step: '03',
        title: 'Relapse-Prevention Blueprint',
        detail:
          'Ergonomic coaching, workplace setup advice, and maintenance exercises tailored to Hubballi lifestyles.',
      },
    ],
    clinicalBenefits: [
      'Clear 3-phase progression from pain relief -> range restoration -> load resilience.',
      'Hybrid land + indoor pool options unavailable at standard neighborhood clinics.',
      'Honest clinical guidance when orthopaedic surgical consultation is genuinely warranted.',
    ],
    durationNote: 'Phased 2–6 week structured rehabilitation pathways',
    faqs: [
      {
        q: 'How many sessions will I need for back pain or knee arthritis?',
        a: 'After your initial assessment, Dr. Harsha Yalgi provides a transparent estimate—many acute sprains improve in 5–7 visits, while chronic disc or arthritis programs run over 2–4 structured weeks.',
      },
    ],
  },
  {
    slug: 'therapeutic-diet',
    title: 'Therapeutic Diet & Recovery Nutrition',
    shortTitle: 'Therapeutic Diet',
    category: 'Integrative Rehab',
    summary:
      'Practical, South-Indian-friendly nutritional guidance designed to reduce systemic joint inflammation, support tissue healing, and sustainably offload knee and spine stress.',
    heroImage: CLINIC_IMAGES.clinicInterior,
    imageAlt: 'Welcoming modern consultation environment for holistic rehabilitation',
    idealFor: [
      'Knee Osteoarthritis & Lower Back Pain aggravated by excess joint load',
      'Post-Surgical Protein & Micronutrient Tissue Healing Support',
      'Diabetic Joint Stiffness (Frozen Shoulder) & Metabolic Inflammation',
      'Bone Health & Sarcopenia Prevention in Older Adults',
    ],
    sessionSteps: [
      {
        step: '01',
        title: 'Lifestyle & Dietary Review',
        detail:
          'Understand current North Karnataka / home meal patterns, hydration, protein intake, and activity limits.',
      },
      {
        step: '02',
        title: 'Anti-Inflammatory Meal Blueprint',
        detail:
          'Realistic swaps using familiar local foods—jowar, pulses, greens, dairy/protein balance—without extreme crash diets.',
      },
      {
        step: '03',
        title: 'Paired Mobility & Weight Offloading',
        detail:
          'Sync nutrition milestones with low-impact Indoor Aqua Therapy so joints get lighter from both inside and out.',
      },
    ],
    clinicalBenefits: [
      'Every 1 kg of healthy weight reduction removes roughly 4 kg of compressive force across the knee joint.',
      'Sustainable home-cooked Indian nutrition plans rather than restrictive fads.',
      'Supports faster collagen and muscle repair during physiotherapy.',
    ],
    durationNote: 'Integrated consultation alongside physiotherapy & aqua rehab',
    faqs: [
      {
        q: 'Will the diet plan require expensive imported supplements?',
        a: 'No. Plans focus on practical, affordable home-cooked North Karnataka meals optimized for protein, anti-inflammatory balance, and joint health.',
      },
    ],
  },
];

export interface AquaScrollChapter {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  clinicalMetric: string;
  metricLabel: string;
  waterDepthPercent: number;
  jointLoadPercent: number;
  offloadPercent: number;
}

export const AQUA_SCROLL_CHAPTERS: AquaScrollChapter[] = [
  {
    id: 'chapter-1',
    stepNumber: '01',
    title: 'Step In, Leave Joint Impact Behind',
    subtitle: 'Knee-to-Hip Immersion · Gentle Entry with Handrails',
    description:
      'For patients with knee osteoarthritis or post-surgical sensitivity, even standing on clinic floors triggers protective guarding. Controlled entry into our Keshwapur indoor pool immediately softens ground-reaction impact by over 30%.',
    clinicalMetric: '32%',
    metricLabel: 'Immediate Weight Offload',
    waterDepthPercent: 34,
    jointLoadPercent: 68,
    offloadPercent: 32,
  },
  {
    id: 'chapter-2',
    stepNumber: '02',
    title: 'Waist-Deep Buoyancy Unlocks Stiff Movement',
    subtitle: '50% Compressive Load Reduction · Calm Warm Water',
    description:
      'At waist depth, natural buoyancy supports half your body weight while gentle hydrostatic pressure wraps swollen joints. Knees, hips, and lumbar discs begin bending smoothly without sharp gravitational pinching.',
    clinicalMetric: '50%',
    metricLabel: 'Joint Stress Offloaded',
    waterDepthPercent: 56,
    jointLoadPercent: 50,
    offloadPercent: 50,
  },
  {
    id: 'chapter-3',
    stepNumber: '03',
    title: 'Chest-Deep Freedom for Active Re-Education',
    subtitle: 'Up to 70% Weightless Support · 1-on-1 Guided Gait',
    description:
      'Immersed to chest depth under direct physiotherapist guidance, patients safely retrain walking mechanics, lumbar decompression, and multi-directional muscle resistance—achieving mobility milestones weeks earlier than land therapy alone.',
    clinicalMetric: '70%',
    metricLabel: 'Peak Buoyant Relief',
    waterDepthPercent: 76,
    jointLoadPercent: 30,
    offloadPercent: 70,
  },
  {
    id: 'chapter-4',
    stepNumber: '04',
    title: 'Progressive Transition Back to Everyday Life',
    subtitle: 'From Water Confidence to Hubballi Stairs & Walks',
    description:
      'Hydrotherapy is never an endless dependency. As range and muscular endurance consolidate in water, Dr. Harsha Yalgi systematically transitions your plan onto land—restoring independent stair climbing, travel, and daily comfort.',
    clinicalMetric: '3-Phase',
    metricLabel: 'Pool-to-Land Progression',
    waterDepthPercent: 46,
    jointLoadPercent: 60,
    offloadPercent: 40,
  },
];

export interface BodyZonePathway {
  id: string;
  label: string;
  shortLabel: string;
  // Coordinates on 240x440 architectural SVG silhouette
  cx: number;
  cy: number;
  commonSymptoms: string[];
  recommendedModalities: { name: string; slug: string }[];
  assessmentFocus: string;
  aquaBenefitNote: string;
  bookingConcernValue: string;
}

export const BODY_ZONE_PATHWAYS: BodyZonePathway[] = [
  {
    id: 'cervical',
    label: 'Neck & Cervical Spine',
    shortLabel: 'Neck & Cervical',
    cx: 120,
    cy: 92,
    commonSymptoms: [
      'Cervical disc bulge or spondylosis stiffness',
      'Pain radiating into shoulder blade or tingling down the arm',
      'Morning neck locking & desk-posture tension headaches',
    ],
    recommendedModalities: [
      { name: 'Chiropractic & Spinal Mobilization', slug: 'chiropractic' },
      { name: 'Musculoskeletal Physiotherapy', slug: 'physiotherapy' },
      { name: 'Acupuncture & Electrotherapy', slug: 'acupuncture-electrotherapy' },
    ],
    assessmentFocus:
      'Cervical range screening, nerve-root tension checks, ergonomic desk audit, and deep neck-flexor endurance testing.',
    aquaBenefitNote:
      'Gentle warm-water postural unloading calms chronic upper-trapezius guarding when dry stretching feels too irritable.',
    bookingConcernValue: 'Neck Pain / Cervical Disc Bulge',
  },
  {
    id: 'shoulder',
    label: 'Shoulder & Rotator Cuff',
    shortLabel: 'Shoulder',
    cx: 158,
    cy: 124,
    commonSymptoms: [
      'Frozen shoulder (difficulty reaching overhead or behind back)',
      'Night-time ache when lying on the affected side',
      'Rotator cuff tendinitis or post-injury stiffness',
    ],
    recommendedModalities: [
      { name: 'Musculoskeletal Physiotherapy', slug: 'physiotherapy' },
      { name: 'Indoor Aqua Therapy', slug: 'aqua-therapy' },
      { name: 'Acupuncture & Electrotherapy', slug: 'acupuncture-electrotherapy' },
    ],
    assessmentFocus:
      'Capsular tightness mapping, scapular rhythm analysis, and pain-free mobilization arcs tailored for diabetic and frozen shoulders.',
    aquaBenefitNote:
      'Water buoyancy assists arm elevation gently, helping frozen-shoulder patients reclaim overhead reach with far less guarding.',
    bookingConcernValue: 'Frozen Shoulder / Rotator Cuff Pain',
  },
  {
    id: 'lumbar',
    label: 'Lower Back & Sciatica',
    shortLabel: 'Lower Back',
    cx: 120,
    cy: 192,
    commonSymptoms: [
      'L4-L5 / L5-S1 disc bulge & sharp shooting leg pain (sciatica)',
      'Stiffness rising from a chair or after two-wheeler riding',
      'Recurring lower-back spasms interfering with sleep and work',
    ],
    recommendedModalities: [
      { name: 'Non-Surgical Spine & Joint Rehab', slug: 'spine-joint-rehab' },
      { name: 'Chiropractic & Spinal Mobilization', slug: 'chiropractic' },
      { name: 'Indoor Aqua Therapy', slug: 'aqua-therapy' },
    ],
    assessmentFocus:
      'Directional preference testing, sciatic nerve mobility screening, core bracing assessment, and non-surgical decompression.',
    aquaBenefitNote:
      'Chest-deep immersion decompresses lumbar discs vertically so acute back-pain patients can walk and mobilize safely.',
    bookingConcernValue: 'Lower Back Pain / Slip Disc / Sciatica',
  },
  {
    id: 'knee',
    label: 'Knee & Osteoarthritis',
    shortLabel: 'Knee & Joint',
    cx: 102,
    cy: 310,
    commonSymptoms: [
      'Grinding or sharp knee pain climbing stairs or squatting',
      'Post-Total Knee Replacement (TKR) stiffness and swelling',
      'ACL / meniscus recovery or early arthritic walking limitation',
    ],
    recommendedModalities: [
      { name: 'Indoor Aqua Therapy', slug: 'aqua-therapy' },
      { name: 'Non-Surgical Spine & Joint Rehab', slug: 'spine-joint-rehab' },
      { name: 'Therapeutic Diet Planning', slug: 'therapeutic-diet' },
    ],
    assessmentFocus:
      'Joint flexion-extension measurement, quadriceps load tolerance, gait alignment, and paired dietary weight-offloading.',
    aquaBenefitNote:
      'Our #1 recommended modality for knee OA: offloads up to 70% of compressive knee force while strengthening stabilizing muscles.',
    bookingConcernValue: 'Knee Osteoarthritis / Post-Knee Surgery',
  },
  {
    id: 'postop',
    label: 'Post-Surgical & Full-Body Mobility',
    shortLabel: 'Post-Op & Gait',
    cx: 140,
    cy: 382,
    commonSymptoms: [
      'Post-fracture or joint-replacement walking hesitation',
      'Balance loss, stroke recovery, or age-related deconditioning',
      'Fear of falling during independent home mobility',
    ],
    recommendedModalities: [
      { name: 'Indoor Aqua Therapy', slug: 'aqua-therapy' },
      { name: 'Musculoskeletal Physiotherapy', slug: 'physiotherapy' },
      { name: 'Therapeutic Diet Planning', slug: 'therapeutic-diet' },
    ],
    assessmentFocus:
      'Surgeon-protocol review, fall-risk balance scoring, safe assistive-device weaning, and progressive stamina rebuilding.',
    aquaBenefitNote:
      'Water viscosity slows sudden slips and gives recovering patients a fearless 360-degree supportive cushion to walk again.',
    bookingConcernValue: 'Post-Surgical / Balance & Gait Rehab',
  },
];

export const PATIENT_STORIES = [
  {
    condition: 'Knee Osteoarthritis · Indoor Aqua Therapy',
    quote:
      'Stairs at home had become daunting after years of bilateral knee pain. Four weeks of supervised indoor aqua therapy and gentle strengthening with Dr. Harsha Yalgi brought back my morning walks without constant painkillers.',
    attribution: 'Senior Patient, Keshwapur, Hubballi',
    outcome: 'Returned to 25-minute daily walks',
  },
  {
    condition: 'L4–L5 Disc Bulge & Sciatica · Spine Rehab',
    quote:
      'I was worried surgery was my only option when leg pain stopped me from riding to work. The thorough assessment, spinal mobilization, and clear home routine relieved the nerve pain steadily over three weeks.',
    attribution: 'Working Professional, Vidyanagar, Hubballi',
    outcome: 'Pain-free sitting & commute restored',
  },
  {
    condition: 'Frozen Shoulder · Manual Physio & Mobility',
    quote:
      'Every session felt calm, unhurried, and explained in plain language. Being able to follow Dr. Yalgi’s exercise guidance at home between visits made my shoulder recovery much faster than I expected.',
    attribution: 'Homemaker, Dharwad–Hubballi',
    outcome: 'Full overhead reach recovered',
  },
];

export const YOUTUBE_EDUCATION_TRACKS = [
  {
    category: 'Spine & Back Care',
    title: 'Safe Morning Mobility for Lower Back Stiffness & Sciatica',
    duration: 'Clinic Education Series',
    summary:
      'Gentle decompression and posture habits demonstrated by Dr. Harsha Yalgi to protect lumbar discs during daily routines.',
  },
  {
    category: 'Neck & Desk Posture',
    title: '5-Minute Cervical Reset for Computer & Phone Strain',
    duration: 'Clinic Education Series',
    summary:
      'Scapular retraction and chin-tuck alignment drills to ease upper-neck tension and recurring headaches.',
  },
  {
    category: 'Indoor Aqua Therapy',
    title: 'Inside Hydrotherapy: How Water Supports Arthritic Knees',
    duration: 'Facility Explainer',
    summary:
      'Walkthrough of buoyant standing mobility exercises designed for seniors and post-knee-replacement patients.',
  },
  {
    category: 'Shoulder & Joint Rehab',
    title: 'Progressive Pendulum & Wall-Climb Routine for Frozen Shoulder',
    duration: 'Home Rehab Guide',
    summary:
      'Step-by-step range-of-motion exercises paired with breathing cues to restore pain-free overhead lift.',
  },
];

export const GENERAL_FAQS = [
  {
    q: 'Where exactly is Sanmati Physiotherapy Clinic located in Hubballi?',
    a: 'We are located at Plot No. 9, Shanti Nagar, Keshwapur, Hubballi, Karnataka 580023—easily reachable from Keshwapur Circle, Kusugal Road, and Vidyanagar.',
  },
  {
    q: 'What makes Sanmati’s Indoor Aqua Therapy Pool unique in Hubballi?',
    a: 'Very few independent physiotherapy clinics in North Karnataka have a dedicated indoor hydrotherapy pool supervised directly by a qualified physiotherapist (Dr. Harsha Bharatraj Yalgi, BPT, MHM). It enables safe, weight-offloaded rehabilitation year-round regardless of weather.',
  },
  {
    q: 'Do I need to bring my X-rays, MRI reports, or doctor’s prescription?',
    a: 'Yes, if you already have imaging reports, surgical discharge summaries, or prescriptions, please bring them to your first consultation. If you do not have scans yet, you can still book directly for a clinical physiotherapy evaluation.',
  },
  {
    q: 'How do I book an appointment or enquire about session fees?',
    a: 'You can call +91 98447 64551 directly, send a pre-filled WhatsApp message from this website, or submit the appointment request form on the Contact page for a prompt callback from our Keshwapur clinic desk.',
  },
  {
    q: 'Are non-swimmers and elderly patients safe in Aqua Therapy?',
    a: 'Completely safe. Sessions are conducted at standing depth with sturdy stainless handrails and 1-on-1 physiotherapist supervision—swimming skills are never required.',
  },
];

export const DOSSIER_DOCUMENTATION = {
  referenceAnalysis: {
    siteName: 'Bodyset (United Kingdom)',
    url: 'https://www.bodyset.co.uk',
    inspectedFindings: [
      {
        area: '1. Layout & Structural Rhythm',
        details:
          '96px fixed desktop header (64px mobile) with 4 uncluttered dropdowns, telephone pill, and teal CTA. Homepage alternates crisp #FFFFFF narrative splits (50/50) with #E3EEEC calm sage grids (64px–80px vertical padding), finishing with a full-bleed accent conversion strip and dark multi-column footer.',
      },
      {
        area: '2. Typography Hierarchy',
        details:
          'Pairs expressive italic-serif emphasis words (<em>Your body.</em> / <em>Explore</em>) with crisp Inter grotesque display (80px H1, -3.2px tracking; 64px H2; 18px body at 1.44 line-height; 48px mobile H1). We evolved this into Fraunces Italic + Plus Jakarta Sans + IBM Plex Mono.',
      },
      {
        area: '3. Extracted Colour Architecture',
        details:
          'Deep slate-evergreen (#273439 / #0C0F10), serene sage (#E3EEEC), bright clinical teal (#01A5A4), warm peach accent (#EF9B7A), and crisp white surfaces. Reimagined for Sanmati into Warm Paper (#FBF9F5), Deep Forest Slate (#122B24), Clinical Forest (#14532D), Hydrotherapy Aqua (#0D7490), and Calm Sage (#E7F0EC).',
      },
      {
        area: '4. Imagery & Visual Language',
        details:
          'Candid, natural-light clinical and active lifestyle photography featuring therapists in dark tailored polos—zero cold hospital clipart. Generous breathing room and clean rectangular/soft-rounded framing.',
      },
      {
        area: '5. Animation & Transition Language',
        details:
          'Restrained 200ms ease-in button and nav transitions, smooth carousel pacing, zero distracting bounce/parallax gimmicks. We elevated this disciplined motion language with 3 purposeful clinical Signature Animations.',
      },
      {
        area: '6. Responsive Strategy',
        details:
          'Fluid collapse from 3-column desktop service cards to single-column mobile stack with 64px mobile header, 48px mobile display scaling, and zero horizontal overflow (verified 390px === 390px).',
      },
    ],
  },
  fiveAnimationConcepts: [
    {
      name: 'Concept 01 (SELECTED — Signature Hero): Waterline & Kinetic Spine Alignment',
      where: 'Homepage Above-the-Fold Hero',
      trigger: 'Initial page load (0.85s crisp choreography, zero blocking splash)',
      behavior:
        'Editorial split-mask photo reveal synchronized with a precision-drawn SVG spine alignment curve and gentle bottom waterline shimmer.',
      relevance:
        'Immediately communicates Sanmati’s dual specialty—spinal/musculoskeletal alignment and Hubballi’s rare indoor aqua therapy pool.',
    },
    {
      name: 'Concept 02 (SELECTED — Signature Scroll Storytelling): Hydrotherapy Buoyancy & Depth Progression',
      where: 'Homepage Dedicated Indoor Aqua Therapy Showcase',
      trigger: 'Continuous scroll progress (Desktop sticky stage) / Interactive chapter tabs (Mobile)',
      behavior:
        'Scroll smoothly elevates the SVG water level across 4 clinical chapters (32% -> 50% -> 70% joint offload) while decompressing joint-load rings and syncing photography.',
      relevance:
        'Educates arthritic and post-operative patients visually on why warm water relieves up to 70% of painful joint stress.',
    },
    {
      name: 'Concept 03 (SELECTED — Signature Interactive): Body-Zone Mobility & Care Pathway Explorer',
      where: 'Homepage Interactive Clinical Orientation Section',
      trigger: 'Click / tap / keyboard selection on 5 anatomical landmarks',
      behavior:
        'Concentric focus beacon and pathway connector glide smoothly to Neck, Shoulder, Lower Back, Knee, or Post-Op zones, revealing tailored Sanmati protocols and 1-click pre-filled booking.',
      relevance:
        'Translates patient symptoms directly into verified Sanmati therapies without confusing medical jargon.',
    },
    {
      name: 'Concept 04 (Supporting Micro-Interaction): Scroll-Aware Forest Slate Header & Card Elevation',
      where: 'Global Sticky Navigation & 6 Service Cards',
      trigger: 'Scroll past 40px & hover/focus events',
      behavior:
        'Header transitions cleanly from transparent daylight/dark contrast to elevated frosted #122B24 slate; cards shift hairline borders and translate directional arrows 3px.',
      relevance:
        'Preserves Bodyset’s crisp 200ms tactile confidence while keeping telephone and appointment actions reachable.',
    },
    {
      name: 'Concept 05 (Evaluated & Deferred for Simplicity): Automated Infinite Testimonial Marquee',
      where: 'Patient Stories Band',
      trigger: 'Continuous CSS horizontal scroll',
      behavior:
        'Deferred in favour of a calm static 3-column editorial quote grid so senior Hubballi patients can read patient recovery stories at their own comfortable reading pace without motion fatigue.',
      relevance:
        'Demonstrates intentional clinical restraint—prioritizing readability and vestibular comfort over decorative motion.',
    },
  ],
  photoCollectionChecklist: [
    '1. Wide sunlit shot of Dr. Harsha Bharatraj Yalgi guiding a patient in the Keshwapur manual therapy room (replaces Hero visual).',
    '2. Authentic daytime photograph of Sanmati’s Indoor Aqua Therapy Pool with stainless handrails and supervised exercise (replaces Aqua Pool visual).',
    '3. Close-medium hands-on spinal mobilization / cervical assessment photograph (replaces Spine Care visual).',
    '4. Natural-light portrait of Dr. Harsha Bharatraj Yalgi (BPT, MHM) in clinic attire (replaces Clinician Portrait).',
    '5. Clean interior photograph of Keshwapur reception, treatment bays, and electrotherapy bay (replaces Clinic Interior visual).',
    '6. Permission-cleared patient consent note before displaying any identifiable patient faces or full names.',
  ],
  qaChecklist: [
    'Desktop (1440px), Tablet (768px), and Mobile (390px) layouts verified with zero horizontal overflow.',
    'All 7 routes (#/, #/services, #/services/:slug, #/aqua-therapy, #/about, #/resources, #/contact, #/dossier) load cleanly and preserve browser Back/Forward history.',
    'Three Signature Animations verified smooth on desktop and gracefully simplified on mobile + prefers-reduced-motion.',
    'Appointment request form validates Indian 10-digit mobile numbers (+91), required fields, and pre-fills from the Body-Zone Explorer and Service pages.',
    'Click-to-call (+91 98447 64551) and URL-encoded WhatsApp enquiry links verified.',
    'Relative asset bundling (base: "./") configured for zero-config GitHub Pages and Vercel static deployment.',
  ],
};
