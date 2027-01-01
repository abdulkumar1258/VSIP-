export interface MarketInstrumentProfile {
  id: string
  name: string
  ticker: string
  category: 'india' | 'international'
  kind: string
  marketCountry: string
  status: 'Publicly Listed' | 'SEBI-Regulated Fund' | 'Government Security' | 'Privately Held Company'
  route: string
  historicalPerf: string
  riskClass: 'Low' | 'Moderate' | 'Moderate-High' | 'High' | 'Very High (Illiquid)'
  fees: string
  regulator: string
  officialUrl: string
  updatedDate: string
  description: string
}

export const MARKET_PROFILES: MarketInstrumentProfile[] = [
  {
    id: 'nifty-50-index',
    name: 'Nifty 50 Index Funds & ETFs',
    ticker: 'NIFTY50',
    category: 'india',
    kind: 'Index Mutual Fund / ETF',
    marketCountry: 'India (NSE)',
    status: 'SEBI-Regulated Fund',
    route: 'SEBI-registered Mutual Fund AMC / Demat ETF via SEBI-registered broker',
    historicalPerf: '~11%–13% annualized historical long-term CAGR (10Y illustrative range; variable)',
    riskClass: 'High',
    fees: 'Expense Ratio ~0.10% – 0.35% p.a. (Direct Plan) + applicable STT/stamp duty',
    regulator: 'SEBI (Securities and Exchange Board of India) & AMFI',
    officialUrl: 'https://www.amfiindia.com',
    updatedDate: '2027-01-01',
    description:
      'Passively tracks India’s top 50 large-cap listed companies across banking, IT, energy, and consumer sectors with low management cost.',
  },
  {
    id: 'sebi-active-equity',
    name: 'SEBI-Regulated Flexi-Cap / Large-Cap Mutual Funds',
    ticker: 'MF-EQUITY',
    category: 'india',
    kind: 'Diversified Mutual Fund',
    marketCountry: 'India (AMFI / SEBI)',
    status: 'SEBI-Regulated Fund',
    route: 'Direct or Regular plan via registered AMCs, MFCentral, or SEBI RIA/MFD',
    historicalPerf: 'Varies by scheme & market cycle (past returns do not predict future outcomes)',
    riskClass: 'High',
    fees: 'TER typically 0.50% – 1.80% + exit load if redeemed early + LTCG/STCG tax',
    regulator: 'SEBI Mutual Funds Regulations, 1996',
    officialUrl: 'https://www.sebi.gov.in',
    updatedDate: '2027-01-01',
    description:
      'Professionally managed pooled funds investing across listed Indian equities using systematic SIP discipline.',
  },
  {
    id: 'indian-listed-corps',
    name: 'Listed Indian Blue-Chip Equities (e.g., TCS / HDFC Bank)',
    ticker: 'NSE / BSE',
    category: 'india',
    kind: 'Listed Equity Shares',
    marketCountry: 'India (NSE / BSE)',
    status: 'Publicly Listed',
    route: 'SEBI-registered Demat & Trading account with CDSL / NSDL depository',
    historicalPerf: 'Company-specific earnings & share volatility; single-stock concentration risk',
    riskClass: 'High',
    fees: 'Brokerage, GST, STT, SEBI turnover fee, DP AMC charges',
    regulator: 'SEBI, NSE India, BSE India',
    officialUrl: 'https://www.nseindia.com',
    updatedDate: '2027-01-01',
    description:
      'Direct ownership shares in regulated public Indian corporations subject to quarterly disclosure and corporate governance rules.',
  },
  {
    id: 'rbi-gsec',
    name: 'Indian Government Securities (G-Secs & Treasury Bills)',
    ticker: 'RBI-GSEC',
    category: 'india',
    kind: 'Sovereign Fixed Income',
    marketCountry: 'India (RBI Retail Direct)',
    status: 'Government Security',
    route: 'RBI Retail Direct Gilt Account (free direct access) or Gilt Mutual Funds',
    historicalPerf: '~6.5% – 7.4% indicative coupon yield depending on tenure (interest-rate sensitive if sold early)',
    riskClass: 'Low',
    fees: 'Zero account fee on RBI Retail Direct; interest taxed per slab',
    regulator: 'Reserve Bank of India (RBI)',
    officialUrl: 'https://rbiretaildirect.org.in',
    updatedDate: '2027-01-01',
    description:
      'Sovereign debt instruments issued by the Government of India with minimal credit default risk, suited for capital preservation.',
  },
  {
    id: 'alphabet-inc',
    name: 'Alphabet Inc. (Google)',
    ticker: 'NASDAQ: GOOGL',
    category: 'international',
    kind: 'Global Technology Public Equity',
    marketCountry: 'United States (NASDAQ)',
    status: 'Publicly Listed',
    route: 'US Brokerage via RBI LRS route or NSE IFSC / International Global Feeder Fund',
    historicalPerf: 'Strong multi-year historical growth alongside significant tech-sector volatility',
    riskClass: 'High',
    fees: 'FX conversion spread, LRS TCS rules, overseas brokerage/custody or ~0.6%–1.2% Feeder Fund TER',
    regulator: 'US SEC & RBI Liberalised Remittance Scheme (for Indian residents)',
    officialUrl: 'https://abc.xyz/investor/',
    updatedDate: '2027-01-01',
    description:
      'Publicly traded parent company of Google, YouTube, Android, and Google Cloud; subject to USD/INR currency & US market risks.',
  },
  {
    id: 'us-sp500-etf',
    name: 'US & Global Broad Index ETFs (S&P 500 / Nasdaq-100)',
    ticker: 'SPY / VOO / QQQ',
    category: 'international',
    kind: 'International Index ETF / FoF',
    marketCountry: 'United States & Global Exchanges',
    status: 'Publicly Listed',
    route: 'Regulated Indian International Fund-of-Funds or SEBI/IFSCA-compliant global brokers',
    historicalPerf: '~9%–12% long-term historical USD CAGR + INR depreciation factor (variable)',
    riskClass: 'Moderate-High',
    fees: 'ETF Expense ~0.03% – 0.20% (US) plus Indian FoF TER & foreign dividend withholding tax',
    regulator: 'US SEC / SEBI / IFSCA (GIFT City)',
    officialUrl: 'https://www.sec.gov',
    updatedDate: '2027-01-01',
    description:
      'Diversified basket of major global enterprises across healthcare, cloud computing, semiconductors, and consumer goods.',
  },
  {
    id: 'spacex-private',
    name: 'SpaceX (Space Exploration Technologies Corp.)',
    ticker: 'PRIVATE — NOT LISTED',
    category: 'international',
    kind: 'Private Aerospace Corporation',
    marketCountry: 'United States',
    status: 'Privately Held Company',
    route: 'Not available on public retail stock exchanges. Accessible only to accredited institutional/private tender participants under strict securities laws.',
    historicalPerf: 'Private secondary tender valuations only; no continuous public share price',
    riskClass: 'Very High (Illiquid)',
    fees: 'Private SPV / institutional placement carry & custody charges where legally permitted',
    regulator: 'US SEC Private Placement Exemptions (Reg D) — Not retail-listed',
    officialUrl: 'https://www.spacex.com',
    updatedDate: '2027-01-01',
    description:
      'Privately held aerospace manufacturer and Starlink operator. Educational warning: never trust unverified retail apps claiming direct public SpaceX shares.',
  },
  {
    id: 'anthropic-private',
    name: 'Anthropic PBC',
    ticker: 'PRIVATE — NOT LISTED',
    category: 'international',
    kind: 'Private AI Safety & Research Company',
    marketCountry: 'United States',
    status: 'Privately Held Company',
    route: 'Not publicly purchasable as retail stock. Indirect institutional exposure exists only through listed strategic investors (e.g., Alphabet / Amazon) or regulated private funds.',
    historicalPerf: 'Private venture rounds only; no public stock history',
    riskClass: 'Very High (Illiquid)',
    fees: 'Venture/SPV structure fees if accredited; avoid unregulated pre-IPO solicitations',
    regulator: 'US SEC Private Securities Framework — Public Benefit Corporation',
    officialUrl: 'https://www.anthropic.com',
    updatedDate: '2027-01-01',
    description:
      'Privately held AI safety research corporation. Shown clearly as a private entity to educate citizens on distinguishing private startups from public equities.',
  },
]

export interface DevSectionItem {
  num: string
  title: string
  tag: string
  summary: string
  before: string
  after: string
  keyMetrics: string[]
}

export const DEVELOPMENT_16_SECTIONS: DevSectionItem[] = [
  {
    num: '01',
    title: 'Introduction & Project Vision',
    tag: 'Vision',
    summary: 'Demonstrate how an Indian village can unite architectural planning, clean energy, education, health, and transparent community participation.',
    before: 'Scattered ad-hoc works without unified spatial plan or long-term master vision.',
    after: 'Coordinated 80-home eco-village masterplan governed transparently by residents.',
    keyMetrics: ['80 Model Homes', '10+ Civic Facilities', '100% Open Public Ledger'],
  },
  {
    num: '02',
    title: 'Why Rural Development Is Necessary',
    tag: 'Urgency',
    summary: 'Reduce distress migration by bringing quality schools, primary healthcare, digital connectivity, and modern agri-value chains into the village itself.',
    before: 'Youth leave for low-wage urban labour due to missing local skills and amenities.',
    after: 'Local rural jobs, SHG enterprises, and digital workspaces retain educated youth.',
    keyMetrics: ['Lower Distress Migration', 'Local Value Addition', 'Inclusive Growth'],
  },
  {
    num: '03',
    title: 'Existing Village Challenges',
    tag: 'Baseline',
    summary: 'Addresses open drainage, seasonal drinking-water stress, post-harvest spoilage, digital divide, and fragmented maintenance.',
    before: 'Muddy lanes in monsoon, contaminated greywater, and long clinic travel.',
    after: 'Paved stormwater-drained streets, treated piped water, and on-site sub-centre.',
    keyMetrics: ['Waterborne Disease Risk ↓', 'Post-Harvest Loss ↓', 'Digital Access ↑'],
  },
  {
    num: '04',
    title: 'Proposed Development Model',
    tag: 'Blueprint',
    summary: 'Integrates vernacular Italian-villa-inspired Indian homes with Panchayati Raj convergence, SHGs, and community-monitored milestones.',
    before: 'Unplanned plots lacking ventilation, setbacks, or shared civic nodes.',
    after: 'Structured avenues linking homes to school, clinic, auditorium, market, and farms.',
    keyMetrics: ['11 GIS Masterplan Layers', 'Phased Execution', 'Citizen Audit'],
  },
  {
    num: '05',
    title: 'Environmental Sustainability',
    tag: 'Ecology',
    summary: 'Protects native tree canopy, restores village ponds, harvests monsoon runoff, and converts organic waste into biogas & compost.',
    before: 'Seasonal pond siltation, groundwater depletion, and single-use plastic litter.',
    after: 'Year-round aquifer recharge pits, 80% green canopy corridor, zero-waste target.',
    keyMetrics: ['Solar + Biogas Grid', 'Rainwater Recharge', 'Native Tree Audit'],
  },
  {
    num: '06',
    title: 'Agriculture & Rural Employment',
    tag: 'Livelihood',
    summary: 'Shared solar micro-irrigation, cold-storage shed, equipment booking library, organic farming plots, and direct e-NAM / market stalls.',
    before: 'Rain-fed single cropping and distressed farmgate sales to intermediaries.',
    after: 'Multiple irrigated harvests, cold-chain preservation, and direct market stall revenue.',
    keyMetrics: ['Solar Drip Irrigation', 'Cold Storage Hub', 'Farmer Training Hall'],
  },
  {
    num: '07',
    title: 'Education & Digital Transformation',
    tag: 'Education',
    summary: 'Smart School with AI & Computer Lab, Science Lab, Smart Boards, Public Library, and youth coding/entrepreneurship mentorship.',
    before: 'Outdated classrooms without computers, labs, or internet learning tools.',
    after: 'Connected Smart School serving children by day and adult digital literacy by evening.',
    keyMetrics: ['AI & Computer Lab', 'Science Lab & Library', 'Evening Adult Literacy'],
  },
  {
    num: '08',
    title: 'Healthcare & Nutrition',
    tag: 'Wellness',
    summary: 'Primary Healthcare Complex housing doctor consultation, nursing station, ASHA support, Anganwadi child nutrition, and maternal antenatal care.',
    before: '15–30 km travel for routine maternal checkups or first aid.',
    after: 'Walkable village health complex integrated with ASHA & Anganwadi outreach.',
    keyMetrics: ['Maternal & Antenatal Wing', 'Anganwadi Nutrition', 'Essential Pharmacy'],
  },
  {
    num: '09',
    title: 'Housing & Infrastructure',
    tag: 'Architecture',
    summary: '80 climate-adapted Italian-villa-inspired Indian residences with cross-ventilation, daylighting, courtyard veranda, solar roof ready & utility hookups.',
    before: 'Heat-trapping roofs, damp floors, and missing individual sanitation.',
    after: '80 durable ventilated homes on paved roads with underground power & drains.',
    keyMetrics: ['80 Planned Homes', 'Ventilated Courtyard', 'All-Weather Roads'],
  },
  {
    num: '10',
    title: 'Water & Sanitation',
    tag: 'Sanitation',
    summary: 'Overhead treated water storage, metered supply lines, rooftop rainwater harvesting, underground greywater piping, and decentralized sewage treatment.',
    before: 'Open drains causing mosquito breeding and polluted wells.',
    after: 'Closed drainage feeding greywater reed-bed treatment and agricultural reuse.',
    keyMetrics: ['Treated Drinking Supply', 'Covered Underground Drains', 'Biogas & Compost'],
  },
  {
    num: '11',
    title: 'Community Governance',
    tag: 'Democracy',
    summary: 'Village Auditorium for Gram Sabha assemblies alongside statutory Gram Panchayat coordination, development committees, and social audits.',
    before: 'Low meeting turnout and inaccessible paper budget registers.',
    after: 'Visual 3D auditorium progress briefings, open social audits & digital minutes.',
    keyMetrics: ['Gram Sabha Alignment', 'Social Audits', '10-Role RBAC Transparency'],
  },
  {
    num: '12',
    title: 'Estimated Project Budget',
    tag: 'Costing',
    summary: 'Transparent, adjustable Odisha-benchmark preliminary capital cost estimates broken down across all 13 housing and civic infrastructure heads.',
    before: 'Opaque lump-sum guesses with hidden maintenance shortfalls.',
    after: 'Parametric budget engine adjusting dynamically by house count, area & materials.',
    keyMetrics: ['13 Budget Heads', '10% Contingency', 'Annual O&M Reserve'],
  },
  {
    num: '13',
    title: 'Funding & Implementation',
    tag: 'Finance',
    summary: 'Blends Central/State convergence (PMAY-G, JJM, MGNREGA, PM-KUSUM) with CSR grants, donor trusts, and voluntary community contributions under Black Matrix rules.',
    before: 'Over-reliance on fragmented grants with uncoordinated timing.',
    after: 'Structured convergence matrix strictly separating public grants, CSR & voluntary pools.',
    keyMetrics: ['Public Scheme Convergence', 'CSR Partnerships', 'Legal Review Gate'],
  },
  {
    num: '14',
    title: 'Development Timeline',
    tag: 'Roadmap',
    summary: 'Four-phase 36-month sequence: Survey & Legal Setup -> Water, Roads & Sanitation -> Housing & Solar -> Smart School, Health, Auditorium & Audit.',
    before: 'Delayed starts caused by missing site surveys or statutory NOCs.',
    after: 'Milestone-gated delivery with quarterly Gram Sabha inspection gates.',
    keyMetrics: ['Phase 1: 0–6 Mo Survey', 'Phase 2: 6–18 Mo Infra', 'Phase 3–4: 18–36 Mo Social'],
  },
  {
    num: '15',
    title: 'Expected Social & Economic Impact',
    tag: 'Impact',
    summary: 'Projects higher household disposable savings, stronger school STEM readiness, lower healthcare travel costs, and clean local energy resilience.',
    before: 'High out-of-pocket clinic & crop-loss expenses draining family income.',
    after: 'Empowered SHGs, lower utility bills via solar/biogas, and thriving village commerce.',
    keyMetrics: ['Energy Cost Savings', 'Women SHG Income ↑', 'Youth Tech Readiness'],
  },
  {
    num: '16',
    title: 'Risks & Solutions',
    tag: 'Safeguards',
    summary: 'Addresses cost inflation, legal compliance, groundwater overuse, and maintenance fatigue via contingency reserves, CA audits, and SHG user committees.',
    before: 'Assets fall into disrepair 2 years after inauguration without O&M funds.',
    after: 'Dedicated O&M reserve, clear operator ownership, and quarterly social audit sign-offs.',
    keyMetrics: ['Legal Registration First', 'Dual-Signatory Controls', 'O&M Endowment'],
  },
]

export interface BudgetLineConfig {
  id: string
  category: string
  unitLabel: string
  baseCostPerUnitINR: number
  defaultEnabled: boolean
  isHouseDependent?: boolean
  notes: string
}

export const BUDGET_LINE_ITEMS: BudgetLineConfig[] = [
  { id: 'houses', category: '80 Residential Villa Homes (Vernacular Indian-Italian)', unitLabel: 'per house (850 sq.ft base)', baseCostPerUnitINR: 480000, defaultEnabled: true, isHouseDependent: true, notes: 'Preliminary Odisha rural construction assumption (masonry, cool roof, toilet, wiring).' },
  { id: 'roads', category: 'Internal Paved Roads & Pedestrian Walkways', unitLabel: 'full village network (~3.2 km)', baseCostPerUnitINR: 3800000, defaultEnabled: true, notes: 'Main avenue + ward lanes + solar LED poles + paver footpaths.' },
  { id: 'drainage', category: 'Underground Drainage & Reed-Bed STP', unitLabel: 'complete sanitation grid', baseCostPerUnitINR: 2450000, defaultEnabled: true, notes: 'Covered stormwater + household greywater pipes + composting shed.' },
  { id: 'water', category: 'Clean Water Tank, Treatment & Rainwater Recharge', unitLabel: 'overhead tank + pipelines', baseCostPerUnitINR: 2150000, defaultEnabled: true, notes: '50 KL overhead reservoir, metered house taps & aquifer recharge pits.' },
  { id: 'energy', category: 'Community Solar Microgrid & Biogas Plant', unitLabel: '45 kWp solar + 25 m³ biogas', baseCostPerUnitINR: 3200000, defaultEnabled: true, notes: 'Powers streetlights, water pumps, school lab & biogas organic digester.' },
  { id: 'school', category: 'Smart School, AI Computer Lab & Library', unitLabel: 'complete 6-room campus', baseCostPerUnitINR: 4400000, defaultEnabled: true, notes: 'Smart boards, science kits, digital PCs, sanitation & playground edge.' },
  { id: 'health', category: 'Primary Healthcare Complex & Anganwadi Wing', unitLabel: 'clinic + ASHA/maternal bay', baseCostPerUnitINR: 3100000, defaultEnabled: true, notes: 'Consultation, nursing, cold-chain vaccine fridge & maternal care.' },
  { id: 'auditorium', category: 'Village Auditorium & Gram Sabha Hall', unitLabel: '220-seat civic hall + AV', baseCostPerUnitINR: 3600000, defaultEnabled: true, notes: 'Stage, officials’ dais, projection screen & public deliberation floor.' },
  { id: 'sports', category: 'Sports Complex (Football, Cricket, Volleyball, Track)', unitLabel: 'multi-sport recreation ground', baseCostPerUnitINR: 1650000, defaultEnabled: true, notes: 'Levelled field, running oval, volleyball court & outdoor gym.' },
  { id: 'market', category: 'Retail Stalls & Agri Cold-Storage Marketplace', unitLabel: '12-stall Haat + micro cold room', baseCostPerUnitINR: 2250000, defaultEnabled: true, notes: 'Farmer produce grading, cold storage & SHG retail kiosks.' },
  { id: 'agriculture', category: 'Solar Drip Irrigation & Farmer Training Centre', unitLabel: 'community demonstration farm', baseCostPerUnitINR: 1850000, defaultEnabled: true, notes: 'Solar water pumps, organic demo plots & shared tool bank.' },
  { id: 'landscaping', category: 'Pond Restoration, Avenue Parks & Native Canopy', unitLabel: 'pond bunds + 500 native trees', baseCostPerUnitINR: 950000, defaultEnabled: true, notes: 'Masonry pond ghats, children’s park & tree guards.' },
  { id: 'digital', category: 'Village Digital Infrastructure & Holographic Command Desk', unitLabel: 'fiber node + IoT/telemetry', baseCostPerUnitINR: 880000, defaultEnabled: true, notes: 'Community Wi-Fi hotspot, water/solar sensors & public audit kiosks.' },
]

export interface CommunityRoleCard {
  id: string
  role: string
  group: string
  responsibilities: string[]
}

export const COMMUNITY_11_ROLES: CommunityRoleCard[] = [
  { id: 'youth', role: 'Educated Village Youth', group: 'Digital & Operations', responsibilities: ['Run computer/AI literacy lab', 'Update transparent project dashboards', 'Lead sports & youth clubs'] },
  { id: 'women', role: 'Women Leaders & SHG Heads', group: 'Enterprise & Governance', responsibilities: ['Manage waste/compost SHGs & market stalls', 'Champion financial literacy circles', 'Lead Gram Sabha quorum participation'] },
  { id: 'teachers', role: 'School Teachers', group: 'Education', responsibilities: ['Operate Smart Boards & science lab kits', 'Mentor scholarship applicants', 'Coordinate adult evening literacy'] },
  { id: 'farmers', role: 'Farmers & Agri Collectives', group: 'Livelihood & Water', responsibilities: ['Operate solar drip irrigation rosters', 'Use cold-storage & organic plots', 'Feed seasonal crop water budgets'] },
  { id: 'healthcare', role: 'Healthcare Workers & Doctors', group: 'Health', responsibilities: ['Conduct OPD consultations & screenings', 'Maintain emergency referral protocols', 'Oversee safe pharmacy inventory'] },
  { id: 'asha', role: 'ASHA Workers', group: 'Maternal Outreach', responsibilities: ['Track antenatal visits & immunization', 'Guide nutrition & clean-water hygiene', 'Bridge households to PHC/ambulance'] },
  { id: 'anganwadi', role: 'Anganwadi Workers', group: 'Early Childhood', responsibilities: ['Deliver supplementary child nutrition', 'Conduct early-childhood preschool readiness', 'Monitor maternal growth charts'] },
  { id: 'engineers', role: 'Civil & Solar Engineers', group: 'Technical Verification', responsibilities: ['Inspect house structural quality & roads', 'Maintain biogas & solar microgrids', 'Certify measurement books before bills'] },
  { id: 'env', role: 'Environmental Volunteers', group: 'Ecology & Audit', responsibilities: ['Audit 1-year sapling survival counts', 'Log pond water pH & recharge pits', 'Enforce zero plastic burning norms'] },
  { id: 'reps', role: 'Community Representatives (Panchayat/Committees)', group: 'Statutory Link', responsibilities: ['Convene Gram Sabha & public consultations', 'Align works with Panchayat Annual Plan (GPDP)', 'Publish social audit responses'] },
  { id: 'officials', role: 'Government Officials', group: 'Block & District Convergence', responsibilities: ['Verify technical sanctions & scheme eligibility', 'Release statutory grants to registered accounts', 'Inspect statutory quality compliance'] },
]

export interface VillageProgramItem {
  id: string
  category: string
  objective: string
  owner: string
  resources: string
  budgetINR: number
  timeline: string
  kpi: string
  steps: string[]
  progressPct: number
  monitoring: string
}

export const INITIAL_10_PROGRAMS: VillageProgramItem[] = [
  {
    id: 'prog-edu',
    category: '1. Education Development',
    objective: 'Equip every child & youth with foundational STEM, reading, and bilingual fluency.',
    owner: 'School Headmaster & Youth Committee',
    resources: 'Smart boards, science kits, 400-book library, 2 mentors',
    budgetINR: 620000,
    timeline: 'Months 1–12',
    kpi: '95% school attendance & 100% foundational literacy',
    steps: ['Baseline learning assessment', 'Install Smart Class & Library', 'Quarterly parent review'],
    progressPct: 68,
    monitoring: 'Monthly attendance & quarterly STEM showcase report',
  },
  {
    id: 'prog-agri',
    category: '2. Agriculture Development',
    objective: 'Raise crop yield stability via soil testing, solar drip irrigation & cold storage.',
    owner: 'Farmer Producer Collective & Agri Head',
    resources: 'Soil test kits, solar pump roster, organic compost supply',
    budgetINR: 850000,
    timeline: 'Months 2–18',
    kpi: '75% farmland under micro-irrigation / double cropping',
    steps: ['Collect soil samples', 'Commission solar drip demo block', 'Launch weekly Haat stall'],
    progressPct: 54,
    monitoring: 'Seasonal yield & input-savings farmer log',
  },
  {
    id: 'prog-women',
    category: '3. Women’s Empowerment',
    objective: 'Expand women SHG income through food processing, tailoring, and eco-compost enterprises.',
    owner: 'SHG Federation & Women Leaders',
    resources: '3 SHG work kiosks, seed working capital, bookkeeping app',
    budgetINR: 480000,
    timeline: 'Months 1–12',
    kpi: '60+ women earning steady monthly enterprise income',
    steps: ['SHG skill selection', 'Market kiosk allocation', 'Monthly ledger & bank audit'],
    progressPct: 76,
    monitoring: 'Monthly SHG turnover & bank-linkage statement',
  },
  {
    id: 'prog-env',
    category: '4. Environmental Protection',
    objective: 'Achieve net-zero organic waste burning, restore village pond, and plant 500 native trees.',
    owner: 'Environment Volunteers & Environment Head',
    resources: 'Segregation bins, 500 saplings with tree guards, water test kit',
    budgetINR: 410000,
    timeline: 'Ongoing (36 Months)',
    kpi: '85%+ 1-year sapling survival & clean pond DO levels',
    steps: ['Pond desilting & bunding', 'Ward-wise wet/dry bin launch', 'Quarterly survival audit'],
    progressPct: 82,
    monitoring: 'Bi-annual GPS photo tree & water lab registry',
  },
  {
    id: 'prog-health',
    category: '5. Public Health',
    objective: 'Ensure preventive screening, immunization, maternal care, and nutrition security.',
    owner: 'Health Complex Nurse, ASHA & Anganwadi Team',
    resources: 'Sub-centre equipment, vaccine cold chain, nutrition rations',
    budgetINR: 540000,
    timeline: 'Months 1–24',
    kpi: '100% childhood immunization & antenatal registration',
    steps: ['Monthly health checkup camp', 'Maternal nutrition tracking', 'Clean water vector control'],
    progressPct: 71,
    monitoring: 'Anonymised quarterly health camp coverage summary',
  },
  {
    id: 'prog-youth',
    category: '6. Youth Employment',
    objective: 'Train village youth in solar technician, masonry, agri-tech & civic data roles.',
    owner: 'Educated Youth Cell & Skill Partner',
    resources: 'Workshop tools, IT apprenticeship stipends, placement desk',
    budgetINR: 520000,
    timeline: 'Months 3–18',
    kpi: '45 certified skilled youth working locally or regionally',
    steps: ['Youth aptitude survey', '90-day practical trades bootcamp', 'Local infrastructure apprenticeships'],
    progressPct: 60,
    monitoring: 'Quarterly trainee certification & placement tracker',
  },
  {
    id: 'prog-digital',
    category: '7. Digital Literacy',
    objective: 'Train 100% households in safe UPI payments, anti-scam hygiene, and public portals.',
    owner: 'Educated Village Youth & Digital Center',
    resources: '12 lab PCs, offline bilingual curriculum (Odia/Hindi/EN)',
    budgetINR: 310000,
    timeline: 'Months 1–9',
    kpi: '200+ adults & seniors completing safe-digital module',
    steps: ['Open evening digital hours', 'Run anti-fraud workshops', 'Issue digital readiness badges'],
    progressPct: 85,
    monitoring: 'Cohort completion & citizen feedback checklist',
  },
  {
    id: 'prog-ent',
    category: '8. Rural Entrepreneurship',
    objective: 'Support micro-enterprises (dairy, solar repair, millets packaging, retail kiosks).',
    owner: 'Income & GDP Committee + Bank Sakhi',
    resources: '5 retail market spaces, business-plan clinic, MUDRA/PMEGP guidance',
    budgetINR: 690000,
    timeline: 'Months 4–24',
    kpi: '15 sustainable village micro-enterprises launched',
    steps: ['Viability & market workshop', 'Facilitate bank/scheme applications', '90-day mentorship'],
    progressPct: 48,
    monitoring: 'Quarterly enterprise revenue & repayment health check',
  },
  {
    id: 'prog-infra',
    category: '9. Infrastructure Management',
    objective: 'Maintain paved roads, underground drains, water pipes, solar lights, and 80-house utilities.',
    owner: 'Village Engineer & Development Committee',
    resources: 'Maintenance toolkit, spare LED/pump parts, complaint ticket log',
    budgetINR: 575000,
    timeline: 'Annual Cycle',
    kpi: '98% uptime on streetlights & drinking-water supply',
    steps: ['Pre-monsoon drain clearing', 'Monthly pump & solar inspection', '72-hr grievance closure'],
    progressPct: 65,
    monitoring: 'Public ticket resolution log & measurement register',
  },
  {
    id: 'prog-schemes',
    category: '10. Government Scheme Awareness',
    objective: 'Connect eligible citizens cleanly to verified government portals without middlemen.',
    owner: 'Digital Service Desk & Gram Panchayat Liaison',
    resources: 'Official portal kiosk, Odia/Hindi eligibility flyers, camp calendar',
    budgetINR: 180000,
    timeline: 'Continuous',
    kpi: 'Zero middleman fees; 100% documented portal tracking',
    steps: ['Weekly portal verification desk', 'Checklist camp for PMAY/JJM/PM-KISAN', 'Receipt archive'],
    progressPct: 90,
    monitoring: 'Monthly application & grievance helpdesk summary',
  },
]
