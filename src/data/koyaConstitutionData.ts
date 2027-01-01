export interface ConstitutionPart {
  id: string
  partNum: string
  title: string
  pages: string
  referenceTitle: string
  referenceSource: string
  summary: string
}

export interface CouncilDepartment {
  id: string
  number: string
  title: string
  mandate: string
  articleFocus: string
}

export interface DocumentaryScene {
  sceneNum: number
  timestamp: string
  title: string
  focusPoints: string[]
  narrationHi?: string
  note?: string
  aiVisualCue: string
}

export interface LegalReviewItem {
  id: string
  provision: string
  consideration: string
  severity: 'critical' | 'statutory' | 'governance'
}

export interface GraphicDesignSpec {
  id: string
  title: string
  reference: string
  palette: string
  description: string
}

export const DOCUMENTARY_META = {
  title: 'THE VILLAGE PARLIAMENT',
  subtitle: 'A Constitution for a New Generation',
  conceptHeadline: 'FROM A TRADITIONAL VILLAGE TO A MODERN DEMOCRATIC VILLAGE PARLIAMENT',
  sourceDocument: 'Constitution of Moden Koya Adivasi Society – A Scientific System for a Smart Future (2025)',
  creatorCredit: 'Saish Solankar – Lotha Entanglements',
  duration: '18–22 minutes',
  narrationLanguage: 'Hindi (Deep, mature documentary narrator)',
  subtitles: 'English throughout · Authentic Koya & Odia terminology',
  visualIdentity: 'Scientific documentary — Dark Green (#14452F), Ivory (#F5EFE0) & Antique Gold (#B8964F)',
  motto: 'NITI • NYAYA • NIRMAAN',
  slogan: 'Apna Jal, Jangal, Jameen — Apna Adhikar',
  closingQuote:
    'A village becomes developed not merely when it builds roads and houses, but when its people become educated, its women become empowered, its children become protected, its resources become sustainable and its government becomes accountable.',
}

export const GRADUATE_CHECKLIST_ITEMS = [
  {
    id: 'parts-analysis',
    label: 'Complete 11-Part Constitutional Analysis (Pages 2–13)',
    tag: 'Undergraduate Civics Track',
  },
  {
    id: 'article-12',
    label: 'Article 12 Gram Sabha & 8-Department Council Simulation',
    tag: 'Parliamentary Procedure',
  },
  {
    id: 'video-prompt',
    label: '12-Scene Hindi Documentary Blueprint & Master 4K AI Prompt',
    tag: 'Production Studio',
  },
  {
    id: 'legal-pesa',
    label: 'Indian Constitution, PESA Act 1996 & FRA 2006 Legal Review',
    tag: 'Statutory Safeguard',
  },
] as const

export const CONSTITUTION_PARTS: ConstitutionPart[] = [
  {
    id: 'part-1',
    partNum: 'Part I',
    title: 'Establishment and Identity',
    pages: 'Pages 2–3',
    referenceTitle: 'Plantations over people: India’s recovery plan for indigenous groups',
    referenceSource: 'Dialogue Earth',
    summary:
      'Establishes the Modern Koya Adivasi Society, its cultural identity, geographic territory, founding declaration, and multilingual constitutional framework.',
  },
  {
    id: 'part-2',
    partNum: 'Part II',
    title: 'Fundamental Rights',
    pages: 'Pages 4–5',
    referenceTitle: 'Women rising: Women’s activism that has shaped the world',
    referenceSource: 'UN Women – Headquarters',
    summary:
      'Guarantees equality, freedom of speech, right to education, healthcare, fair wages, environmental rights, and protection against exploitation.',
  },
  {
    id: 'part-3',
    partNum: 'Part III',
    title: 'Village Government',
    pages: 'Page 6',
    referenceTitle: "India's Local Governance Structures Need Serious Reform",
    referenceSource: 'The Wire',
    summary:
      'Defines eight elected leadership positions, departmental responsibilities, candidate qualifications, three-year terms, and democratic accountability.',
  },
  {
    id: 'part-4',
    partNum: 'Part IV',
    title: 'Village Parliament',
    pages: 'Pages 6–7',
    referenceTitle: 'The forest of Mendha-Lekha – ICCA in Maharashtra, India',
    referenceSource: 'ICCA Consortium',
    summary:
      'Establishes Gram Sabha assemblies, public citizen participation, open decision-making, majority voting, and constitutional amendment thresholds.',
  },
  {
    id: 'part-5',
    partNum: 'Part V',
    title: 'Society and Culture',
    pages: 'Pages 7–8',
    referenceTitle: 'Virtual Tour to State Tribal Museum: Dance and Songs of the Koya Tribe',
    referenceSource: 'Odisha Diary',
    summary:
      'Protects freedom of belief, marriage dignity, women’s rights, gender equality, and preservation of Koya cultural traditions, songs, and heritage.',
  },
  {
    id: 'part-6',
    partNum: 'Part VI',
    title: 'Justice System',
    pages: 'Pages 8–9',
    referenceTitle: 'Gram Kachahari: Judiciary at the Grassroots',
    referenceSource: 'Azim Premji University',
    summary:
      'Outlines due process, evidence-based community mediation, offence classifications, rehabilitation, and accountability while requiring legal safeguards.',
  },
  {
    id: 'part-7',
    partNum: 'Part VII',
    title: 'Village Economy',
    pages: 'Page 10',
    referenceTitle: 'Bonda Tribe Cultivation: Unique Mix of Settled and Shifting Farming in Odisha',
    referenceSource: 'Regional Ethnography',
    summary:
      'Proposes a local minimum wage framework, cooperatives, Village Development Fund management, local GDP tracking, and open financial transparency.',
  },
  {
    id: 'part-8',
    partNum: 'Part VIII',
    title: 'Education',
    pages: 'Pages 10–11',
    referenceTitle: '138 tribal schools affected by disaster & resilience in Odisha',
    referenceSource: 'India Today',
    summary:
      'Strengthens Anganwadi early learning, school education, adult literacy, scientific temper, digital skills, and ethical character development.',
  },
  {
    id: 'part-9',
    partNum: 'Part IX',
    title: 'Infrastructure',
    pages: 'Page 11',
    referenceTitle: 'PMSM Solar Water Pumps 1HP to 10HP',
    referenceSource: 'SIA Solar',
    summary:
      'Covers resilient housing, clean drinking water systems, electrification, solar micro-energy, youth playgrounds, and shared civic facilities.',
  },
  {
    id: 'part-10',
    partNum: 'Part X',
    title: 'Environment',
    pages: 'Pages 11–12',
    referenceTitle: 'Medaram villagers celebrate Mokka Modupu festival & forest conservation',
    referenceSource: 'Civic Ecology',
    summary:
      'Mandates forest protection, native tree plantation, biodiversity care, river and water conservation, and periodic village environmental audits.',
  },
  {
    id: 'part-11',
    partNum: 'Part XI',
    title: 'Health and Welfare',
    pages: 'Pages 12–13',
    referenceTitle: 'Eliminating kala-azar across rural sub-districts in India',
    referenceSource: 'World Health Organization (WHO)',
    summary:
      'Establishes a village medical trust, maternal healthcare, child immunization drives, nutrition security, and community mental health support.',
  },
]

export const COUNCIL_DEPARTMENTS: CouncilDepartment[] = [
  {
    id: 'head',
    number: '01',
    title: 'Village Head',
    mandate: 'Convenes the Gram Sabha, coordinates council departments, signs written minutes & represents the village assembly.',
    articleFocus: 'Part III & Art. 12',
  },
  {
    id: 'env',
    number: '02',
    title: 'Environment Head',
    mandate: 'Oversees forest protection, Mokka Modupu plantation drives, clean rivers, biodiversity & ecological audits.',
    articleFocus: 'Part X',
  },
  {
    id: 'income',
    number: '03',
    title: 'Income & GDP Head',
    mandate: 'Maintains Village Development Fund accounts, minimum wage tracking, cooperatives & quarterly financial reports.',
    articleFocus: 'Part VII',
  },
  {
    id: 'judicial',
    number: '04',
    title: 'Judicial Head',
    mandate: 'Facilitates peaceful dispute mediation & legal-awareness; refers serious criminal offences to statutory police & courts.',
    articleFocus: 'Part VI (Subject to Law)',
  },
  {
    id: 'dev',
    number: '05',
    title: 'Development Head',
    mandate: 'Executes clean drinking water, solar energy, housing, roads & playground infrastructure approved by the assembly.',
    articleFocus: 'Part IX',
  },
  {
    id: 'edu',
    number: '06',
    title: 'Education Head',
    mandate: 'Monitors Anganwadis, primary schools, adult literacy circles, scientific temper & youth digital labs.',
    articleFocus: 'Part VIII',
  },
  {
    id: 'agri',
    number: '07',
    title: 'Agriculture Head',
    mandate: 'Supports sustainable mixed farming, seed banks, soil health, fair crop pricing & climate-resilient irrigation.',
    articleFocus: 'Part VII & X',
  },
  {
    id: 'health',
    number: '08',
    title: 'Health Head',
    mandate: 'Leads maternal care, immunization schedules, nutrition monitoring, medical trust aid & mental wellness support.',
    articleFocus: 'Part XI',
  },
]

export const ARTICLE_12_RULES = [
  'Village Assembly (Gram Sabha) convenes regularly on the 10th and 25th of every month.',
  'All adult village members aged 18 and above have equal participation and voting voice.',
  'All eight Elected Governance Heads are required to attend and answer public questions.',
  'Public agenda items must be submitted at least 3 days before each scheduled session.',
  'Ordinary civic & development decisions pass by a simple majority of present members.',
  'Constitutional amendments require a strict two-thirds (2/3) supermajority approval.',
  'Transparent written meeting minutes must be maintained and archived for public inspection.',
]

export const DOCUMENTARY_SCENES: DocumentaryScene[] = [
  {
    sceneNum: 1,
    timestamp: '00:00 – 01:30',
    title: 'Scene 1 – The Question',
    focusPoints: [
      'Koya Adivasi village in Odisha at golden sunrise: mud-brick and modern homes, Sal forests, flowing rivers, farmers, school children and elders.',
      'Central inquiry: Can a village draft a systematic democratic framework for justice, education and development?',
    ],
    narrationHi:
      'क्या एक गाँव अपनी समस्याओं का समाधान करने के लिए अपना संविधान बना सकता है? क्या एक गाँव में लोकतंत्र, न्याय, शिक्षा और विकास की एक व्यवस्थित व्यवस्था स्थापित हो सकती है?',
    aiVisualCue: 'Drone sunrise sweep over misty Odisha hills, golden rim-light, observational portraits.',
  },
  {
    sceneNum: 2,
    timestamp: '01:30 – 03:00',
    title: 'Scene 2 – Why a Village Constitution?',
    focusPoints: [
      'Realistic rural challenges: educational inequality, youth unemployment, healthcare distance, water/sanitation gaps and forest conservation.',
      'Compares informal verbal decisions vs documented community rules, transparency and public accountability.',
    ],
    aiVisualCue: 'Split historical/contemporary comparison visuals, documentary interviews with villagers.',
  },
  {
    sceneNum: 3,
    timestamp: '03:00 – 04:30',
    title: 'Scene 3 – The Constitutional Foundation',
    focusPoints: [
      'Introduces the 2025 document: Constitution of Moden Koya Adivasi Society, cover, Preamble and core articles.',
      'Explains four constitutional pillars: Justice, Liberty, Equality and Fraternity.',
    ],
    note: 'Animated dark-green, ivory & gold typography: "Niti, Nyaya, Nirmaan."',
    aiVisualCue: 'Macro page turn animation turning into glowing 3D constitutional pillar diagram.',
  },
  {
    sceneNum: 4,
    timestamp: '04:30 – 06:00',
    title: 'Scene 4 – Fundamental Rights',
    focusPoints: [
      'Equality, freedom of expression, quality education, primary healthcare, fair wages, environmental rights and freedom from exploitation.',
      'Natural observational scenes of women self-help collectives, classrooms, and farmers.',
    ],
    aiVisualCue: 'Clean gold callout cards naming Part II Articles beside real village moments.',
  },
  {
    sceneNum: 5,
    timestamp: '06:00 – 08:30',
    title: 'Scene 5 – The Village Parliament',
    focusPoints: [
      'Realistic Village Assembly hall/courtyard showing the 8-department Elected Village Council structure.',
      'Explains elections, 3-year terms, public accountability and community voting.',
    ],
    note: 'On-screen disclaimer: Proposed community model, not a replacement for statutory Panchayati Raj institutions.',
    aiVisualCue: '8-node organizational hierarchy connected with glowing ivory-gold lines.',
  },
  {
    sceneNum: 6,
    timestamp: '08:30 – 10:00',
    title: 'Scene 6 – How Parliamentary Meetings Work',
    focusPoints: [
      'Calendar graphic highlighting the 10th and 25th of every month (Article 12).',
      '3-day agenda notice, evidence-based debate, simple majority vs 2/3 amendment vote, written minutes.',
    ],
    aiVisualCue: 'Animated voting counter bar rising smoothly to simple majority and 66.7% threshold.',
  },
  {
    sceneNum: 7,
    timestamp: '10:00 – 12:00',
    title: 'Scene 7 – Justice and Social Equality',
    focusPoints: [
      'Due process, impartial hearings, evidence verification, right of appeal, rehabilitation and protection of vulnerable citizens.',
      'Explicitly states serious criminal offences must be referred to statutory police and magistrate courts; never mob justice.',
    ],
    aiVisualCue: 'Calm legal-awareness workshop under a banyan tree with scale-of-justice overlay.',
  },
  {
    sceneNum: 8,
    timestamp: '12:00 – 13:30',
    title: 'Scene 8 – Economic Development',
    focusPoints: [
      'Proposed minimum wage framework, village cooperatives, Village Development Fund and quarterly economic audit reporting.',
    ],
    aiVisualCue: 'Animated ledger flowchart showing transparent village fund inflows, approvals & audits.',
  },
  {
    sceneNum: 9,
    timestamp: '13:30 – 15:00',
    title: 'Scene 9 – Education and Human Intelligence',
    focusPoints: [
      'Anganwadi centers, primary schools, adult literacy, science experiments and youth digital literacy.',
      'Core values: scientific thinking, honesty, empathy, courage, responsibility and cooperation.',
    ],
    aiVisualCue: 'Children doing hands-on water-testing & tablet learning with solar panels visible outside.',
  },
  {
    sceneNum: 10,
    timestamp: '15:00 – 16:30',
    title: 'Scene 10 – Environment and Health',
    focusPoints: [
      'Forest protection, clean rivers, sustainable farming, tree plantation, solar water pumps and maternal healthcare clinics.',
    ],
    aiVisualCue: 'Aerial pan over green watershed check-dams, solar micro-grid & mother-child clinic.',
  },
  {
    sceneNum: 11,
    timestamp: '16:30 – 18:30',
    title: 'Scene 11 – Democracy in Action (Hypothetical Session)',
    focusPoints: [
      'Problem raised: Lack of clean drinking water in one ward.',
      'Education & Health Heads present impact; Development & Environment Heads propose solar bore/filtration budget; public vote & monitoring.',
    ],
    note: 'Mandatory banner: "Hypothetical Demonstration — Not a real statutory proceeding."',
    aiVisualCue: 'Cross-table dialogue between villagers and council heads + live budget allocation overlay.',
  },
  {
    sceneNum: 12,
    timestamp: '18:30 – 20:00',
    title: 'Scene 12 – The Future Generation',
    focusPoints: [
      'Educated children, empowered women leaders, tech-enabled Koya farmers and thriving green commons.',
    ],
    narrationHi:
      'एक गाँव की वास्तविक शक्ति केवल उसकी जमीन, जंगल या प्राकृतिक संसाधनों में नहीं होती। उसकी वास्तविक शक्ति उसके शिक्षित नागरिकों, जागरूक युवाओं, समान अधिकारों और जिम्मेदार नेतृत्व में होती है। संविधान केवल एक दस्तावेज नहीं है। यह समाज के सामूहिक संकल्प, जिम्मेदारी और बेहतर भविष्य की दिशा निर्धारित करने का माध्यम है। जब गाँव का प्रत्येक नागरिक अपनी आवाज उठाता है, जब प्रत्येक निर्णय पारदर्शिता से लिया जाता है, और जब विकास का लाभ हर व्यक्ति तक पहुँचता है, तभी लोकतंत्र अपनी वास्तविक शक्ति दिखाता है। नया विचार। नई व्यवस्था। नई पीढ़ी। THE VILLAGE PARLIAMENT.',
    aiVisualCue: 'Sunset horizon pullback transitioning cleanly into final ivory-gold seal card.',
  },
]

export const GRAPHIC_SPECS: GraphicDesignSpec[] = [
  {
    id: 'const-design',
    title: 'Constitution Page & Article Animation',
    reference: 'Civic Charter Design System',
    palette: 'Dark Green (#14452F) · Ivory (#F5EFE0) · Gold (#B8964F)',
    description:
      'Clean archival document spreads with animated article numbers, crisp gold hairlines, and typographic callouts ("Niti, Nyaya, Nirmaan").',
  },
  {
    id: 'gov-structure',
    title: '8-Department Governance Hierarchy',
    reference: 'Local Self-Governance Diagram',
    palette: 'Forest Slate · Gold Connectors · Ivory Cards',
    description:
      'Connected organizational tree linking the Gram Sabha assembly above the eight elected heads and public audit accountability below.',
  },
  {
    id: 'voting-gfx',
    title: 'Democratic Assembly Voting Bars',
    reference: 'Public Engagement & Quorum UI',
    palette: 'Emerald Yes · Burgundy Abstain · Gold Threshold',
    description:
      'Live animated seat counters distinguishing 50%+1 ordinary resolution threshold from the 66.7% (2/3) constitutional amendment lock.',
  },
  {
    id: 'future-village',
    title: 'Future Sustainable Village Elevation',
    reference: 'Smart Rural Infrastructure Blueprint',
    palette: 'Daylight Green · Warm Solar Amber · Terracotta',
    description:
      'Architectural overlays highlighting solar water pumps, Anganwadi digital rooms, pucca housing, watershed check-dams and green commons.',
  },
]

export const LEGAL_REVIEW_MATRIX: LegalReviewItem[] = [
  {
    id: 'supreme-law',
    provision: 'Village supreme law declaration',
    consideration:
      'A community charter cannot override the Constitution of India, central statutes, or state laws; it functions strictly as a voluntary internal guideline.',
    severity: 'critical',
  },
  {
    id: 'judicial-head',
    provision: 'Judicial Head & village dispute hearings',
    consideration:
      'May facilitate voluntary mediation only; cannot replace statutory police, executive magistrates, or criminal/civil courts.',
    severity: 'critical',
  },
  {
    id: 'expulsion-register',
    provision: 'Punishment table, expulsion & public crime register',
    consideration:
      'Requires major revision to protect due process, constitutional privacy (DPDP/Article 21), and legal rights; cannot impose criminal penalties independently.',
    severity: 'critical',
  },
  {
    id: 'marriage-rules',
    provision: 'Customary marriage rules',
    consideration:
      'Must comply with applicable statutory marriage age laws, consent protections, and anti-coercion statutes.',
    severity: 'statutory',
  },
  {
    id: 'govt-job-restriction',
    provision: 'Government employment restriction for council roles',
    consideration:
      'Review eligibility criteria carefully so voluntary office-bearer rules remain equitable, transparent, and legally sound.',
    severity: 'governance',
  },
  {
    id: 'min-wage',
    provision: 'Village minimum wage framework',
    consideration:
      'Must match or exceed official state/central statutory minimum wage notifications (never set below legal floors).',
    severity: 'statutory',
  },
  {
    id: 'women-reservation',
    provision: "Women's 40% representation provision",
    consideration:
      'Align clearly alongside statutory Panchayati Raj 33%–50% women reservation seats so civic and statutory bodies complement each other.',
    severity: 'governance',
  },
  {
    id: 'dev-fund',
    provision: 'Village Development Fund & accounts',
    consideration:
      'Requires lawful Society/Trust/Cooperative registration, PAN/bank dual signatories, and annual Chartered Accountant audit before pooling funds.',
    severity: 'statutory',
  },
]

export const MASTER_VIDEO_PROMPT = `DOCUMENTARY TITLE: THE VILLAGE PARLIAMENT — A Constitution for a New Generation
CREDIT: Saish Solankar – Lotha Entanglements | DURATION: 18–22 minutes | FORMAT: 16:9 Landscape, 4K Scientific Documentary
LANGUAGE: Deep, mature Hindi documentary narration with accurate English subtitles + authentic Koya & Odia cultural expressions.

PROJECT OBJECTIVE:
Create a highly realistic, cinematic, intellectually engaging 20-minute documentary explaining the proposed "Constitution of Moden Koya Adivasi Society – A Scientific System for a Smart Future" (2025) and its proposed Village Parliament model. Contrast traditional informal verbal decision-making with a documented, transparent, education-oriented and scientifically informed community governance system.

VISUAL STYLE & CONSTRAINTS:
- Photorealistic rural Odisha Koya Adivasi village environments: morning sunlight, realistic shadows, drone sweeps over forests and rivers, observational interviews.
- Aesthetic identity: Dark Green (#14452F), Warm Ivory (#F5EFE0), Antique Gold (#B8964F) clean architectural typography ("Niti, Nyaya, Nirmaan" & "Apna Jal, Jangal, Jameen — Apna Adhikar").
- Strict accuracy: Avoid artificial-looking people, exaggerated stereotypes, fictional historical claims, or misleading government insignia. Explicitly label the model as a proposed community framework—not a replacement for India's Constitution, statutory Gram Panchayat, police, or courts.

12-SCENE STRUCTURE:
- Scene 1 (00:00–01:30) The Question: Village at sunrise + Hindi opening question on whether a village can organize democracy, justice, education and development.
- Scene 2 (01:30–03:00) Why a Village Constitution?: Challenges in schooling, youth jobs, health access, clean water & forest stewardship.
- Scene 3 (03:00–04:30) Constitutional Foundation: 2025 document cover, Preamble (Justice, Liberty, Equality, Fraternity), animated "Niti, Nyaya, Nirmaan".
- Scene 4 (04:30–06:00) Fundamental Rights (Part II): Equality, speech, education, health, fair wages & anti-exploitation scenes.
- Scene 5 (06:00–08:30) Village Parliament (Part III–IV): Gram Sabha & 8 Governance Heads (Village, Environment, Income & GDP, Judicial, Development, Education, Agriculture, Health).
- Scene 6 (08:30–10:00) Article 12 Procedure: 10th & 25th monthly meetings, 18+ voters, 3-day agenda, simple majority vs 2/3 amendment vote, written minutes.
- Scene 7 (10:00–12:00) Justice & Equality (Part VI): Due process, mediation, legal awareness; clear rule that serious criminal matters go to police & courts.
- Scene 8 (12:00–13:30) Economic Development (Part VII): Minimum wage standards, cooperatives, Village Development Fund flowchart & quarterly reporting.
- Scene 9 (13:30–15:00) Education & Human Intelligence (Part VIII): Anganwadis, schools, adult literacy, science activities & digital learning.
- Scene 10 (15:00–16:30) Environment & Health (Part X–XI): Forests, rivers, solar pumps, maternal health, immunization & mental wellbeing.
- Scene 11 (16:30–18:30) Democracy in Action [HYPOTHETICAL DEMONSTRATION]: Resolving drinking-water scarcity across council heads, budget voting & public audit.
- Scene 12 (18:30–20:00) The Future Generation: Educated youth, empowered women & closing Hindi monologue ending on "THE VILLAGE PARLIAMENT — NITI • NYAYA • NIRMAAN".`
