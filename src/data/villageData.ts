export type DataStatus =
  | 'estimated'
  | 'proposed'
  | 'approved'
  | 'funded'
  | 'spent'
  | 'verified'

export const STATUS_LABELS: Record<DataStatus, string> = {
  estimated: 'Estimated',
  proposed: 'Proposed',
  approved: 'Approved',
  funded: 'Funded',
  spent: 'Spent',
  verified: 'Verified',
}

export type RoleId =
  | 'public'
  | 'resident'
  | 'household'
  | 'member'
  | 'secretary'
  | 'treasurer'
  | 'coordinator'
  | 'auditor'
  | 'village_admin'
  | 'platform_admin'

export interface RoleDef {
  id: RoleId
  name: string
  access: string
  canSubmitIssue: boolean
  canManageHousehold: boolean
  canManageMeetings: boolean
  canRecordFinance: boolean
  canManageProjects: boolean
  canAudit: boolean
  canConfigureVillage: boolean
}

export const ROLES: RoleDef[] = [
  {
    id: 'public',
    name: 'Public Visitor',
    access: 'Read-only access to published public dashboards, charter, and scheme guides.',
    canSubmitIssue: false,
    canManageHousehold: false,
    canManageMeetings: false,
    canRecordFinance: false,
    canManageProjects: false,
    canAudit: false,
    canConfigureVillage: false,
  },
  {
    id: 'resident',
    name: 'Resident',
    access: 'View public projects, submit village issues, participate in surveys, and view reports.',
    canSubmitIssue: true,
    canManageHousehold: false,
    canManageMeetings: false,
    canRecordFinance: false,
    canManageProjects: false,
    canAudit: false,
    canConfigureVillage: false,
  },
  {
    id: 'household',
    name: 'Household Representative',
    access: 'Manage own household profile, voluntary contribution pledge, and view receipts.',
    canSubmitIssue: true,
    canManageHousehold: true,
    canManageMeetings: false,
    canRecordFinance: false,
    canManageProjects: false,
    canAudit: false,
    canConfigureVillage: false,
  },
  {
    id: 'member',
    name: 'Society Member',
    access: 'Participate in proposals, community discussions, meetings, and democratic voting.',
    canSubmitIssue: true,
    canManageHousehold: true,
    canManageMeetings: false,
    canRecordFinance: false,
    canManageProjects: false,
    canAudit: false,
    canConfigureVillage: false,
  },
  {
    id: 'secretary',
    name: 'Society Secretary',
    access: 'Maintain membership registry, meeting agendas, minutes, attendance, and notices.',
    canSubmitIssue: true,
    canManageHousehold: true,
    canManageMeetings: true,
    canRecordFinance: false,
    canManageProjects: false,
    canAudit: false,
    canConfigureVillage: false,
  },
  {
    id: 'treasurer',
    name: 'Treasurer',
    access: 'Record authorised receipts, expenditure vouchers, reconciliations (dual-auth required).',
    canSubmitIssue: true,
    canManageHousehold: false,
    canManageMeetings: false,
    canRecordFinance: true,
    canManageProjects: false,
    canAudit: false,
    canConfigureVillage: false,
  },
  {
    id: 'coordinator',
    name: 'Project Coordinator',
    access: 'Manage project proposals, estimates, milestones, inspection logs, and evidence.',
    canSubmitIssue: true,
    canManageHousehold: false,
    canManageMeetings: false,
    canRecordFinance: false,
    canManageProjects: true,
    canAudit: false,
    canConfigureVillage: false,
  },
  {
    id: 'auditor',
    name: 'Independent Auditor',
    access: 'Read-only access to all financial ledgers and vouchers; attach audit findings.',
    canSubmitIssue: false,
    canManageHousehold: false,
    canManageMeetings: false,
    canRecordFinance: false,
    canManageProjects: false,
    canAudit: true,
    canConfigureVillage: false,
  },
  {
    id: 'village_admin',
    name: 'Village Dev Admin',
    access: 'Configure village profile, baseline surveys, service directory, and user assignments.',
    canSubmitIssue: true,
    canManageHousehold: true,
    canManageMeetings: true,
    canRecordFinance: false,
    canManageProjects: true,
    canAudit: false,
    canConfigureVillage: true,
  },
  {
    id: 'platform_admin',
    name: 'Platform Administrator',
    access: 'Multi-village configuration, security policies, privacy retention, and audit monitoring.',
    canSubmitIssue: true,
    canManageHousehold: true,
    canManageMeetings: true,
    canRecordFinance: true,
    canManageProjects: true,
    canAudit: true,
    canConfigureVillage: true,
  },
]

export const PILOT_VILLAGE = {
  name: 'Pilot Model Village (Template)',
  block: 'Configurable Block / Tehsil',
  district: 'Odisha Pilot Region (Template)',
  state: 'Odisha, India',
  surveyAreaHa: 184,
  registeredHouseholds: 120,
  participatingHouseholds: 50,
  defaultMonthlyPerHousehold: 1000,
  dataDisclaimer: 'Illustrative baseline template — replace with Gram Sabha surveyed figures before launch.',
}

export interface ServiceIndicator {
  id: string
  sector: string
  label: string
  value: string
  progress: number
  status: DataStatus
  source: string
  updated: string
  owner: string
}

export const SERVICE_INDICATORS: ServiceIndicator[] = [
  {
    id: 'water',
    sector: 'Water & Sanitation',
    label: 'Safe Tap-Water Access',
    value: '68 / 120 HH',
    progress: 57,
    status: 'estimated',
    source: 'Preliminary Pilot Template',
    updated: '2026-12-01',
    owner: 'Project Coordinator',
  },
  {
    id: 'roads',
    sector: 'Roads & Drainage',
    label: 'All-Weather Paved Roads',
    value: '2.4 / 4.1 km',
    progress: 59,
    status: 'estimated',
    source: 'Draft Field Sketch (Unverified)',
    updated: '2026-12-01',
    owner: 'Project Coordinator',
  },
  {
    id: 'education',
    sector: 'Education',
    label: 'Digital Learning Readiness',
    value: '1 Center Proposed',
    progress: 35,
    status: 'proposed',
    source: 'Community Needs Draft',
    updated: '2026-12-05',
    owner: 'Society Secretary',
  },
  {
    id: 'healthcare',
    sector: 'Healthcare',
    label: 'Sub-Centre & Camp Access',
    value: 'Quarterly Camps Planned',
    progress: 42,
    status: 'proposed',
    source: 'Health Committee Draft',
    updated: '2026-12-04',
    owner: 'Village Dev Admin',
  },
  {
    id: 'agriculture',
    sector: 'Agriculture',
    label: 'Irrigated Farmland Share',
    value: '38% Survey Target',
    progress: 38,
    status: 'estimated',
    source: 'Illustrative Baseline',
    updated: '2026-11-28',
    owner: 'Project Coordinator',
  },
  {
    id: 'environment',
    sector: 'Environment',
    label: 'Solar & Waste Coverage',
    value: '22% Pilot Coverage',
    progress: 22,
    status: 'proposed',
    source: 'Environment Draft',
    updated: '2026-12-02',
    owner: 'Project Coordinator',
  },
]

export const PROJECT_WORKFLOW_STAGES = [
  'Problem reported',
  'Verification',
  'Proposal',
  'Cost estimate',
  'Community discussion',
  'Authority approval',
  'Funding confirmation',
  'Implementation',
  'Inspection',
  'Completion report',
  'Audit',
] as const

export interface VillageProject {
  id: string
  name: string
  location: string
  sector: 'Water' | 'Roads' | 'Solar & Energy' | 'Education' | 'Healthcare' | 'Agriculture' | 'Environment'
  stageIndex: number
  status: DataStatus
  estimatedCost: number
  approvedBudget: number
  fundingSource: string
  authority: string
  permissionStatus: string
  problem: string
  solution: string
  milestones: string[]
  maintenancePlan: string
  affectedHouseholds: number
  delayed?: boolean
  missingInfo?: string
  targetDate: string
}

export const INITIAL_PROJECTS: VillageProject[] = [
  {
    id: 'PRJ-01',
    name: 'Community Pond Desilting & Rainwater Recharge',
    location: 'Central Pond Basin (Ward 2)',
    sector: 'Water',
    stageIndex: 4,
    status: 'proposed',
    estimatedCost: 450000,
    approvedBudget: 0,
    fundingSource: 'Convergence Proposal: MGNREGA / Gram Panchayat + Voluntary VSIP Buffer',
    authority: 'Gram Panchayat & Minor Irrigation Dept.',
    permissionStatus: 'Gram Sabha resolution pending',
    problem: 'Siltation reduces monsoon water retention by ~40%, causing summer water stress near Ward 2.',
    solution: 'De-silt basin, construct stone embankment walkway, add two groundwater recharge pits and silt traps.',
    milestones: ['Surveyed boundary & depth check', 'Engineering estimate sign-off', 'Gram Sabha approval', 'Excavation & bund strengthening', 'Water quality lab test'],
    maintenancePlan: 'Quarterly silt-trap cleaning by local Water User Committee.',
    affectedHouseholds: 78,
    missingInfo: 'Hydrological depth survey & signed Gram Sabha minutes needed.',
    targetDate: 'Q2 2027 (Concept)',
  },
  {
    id: 'PRJ-02',
    name: 'All-Weather Concrete Road & Covered Drainage',
    location: 'North Lane to School Junction (0.65 km)',
    sector: 'Roads',
    stageIndex: 3,
    status: 'estimated',
    estimatedCost: 1120000,
    approvedBudget: 0,
    fundingSource: 'Proposed: State Rural Road / PMGSY Link + Panchayat Grant',
    authority: 'Panchayati Raj Engineering Wing',
    permissionStatus: 'Technical sanction not yet submitted',
    problem: 'Waterlogging and broken laterite surface block school buses and ambulances during monsoon.',
    solution: 'PCC concrete carriageway with precast covered stormwater side drains leading to recharge trench.',
    milestones: ['Topographic slope survey', 'Drain outfall clearance', 'Technical cost verification', 'Tender / work order', 'Post-monsoon inspection'],
    maintenancePlan: 'Annual pre-monsoon drain desilting checklist.',
    affectedHouseholds: 64,
    delayed: true,
    missingInfo: 'Verified drainage gradient & right-of-way clearance confirmation.',
    targetDate: 'Q3 2027 (Concept)',
  },
  {
    id: 'PRJ-03',
    name: 'Solar Micro-Irrigation & Shared Pump Station',
    location: 'East Agricultural Belt',
    sector: 'Agriculture',
    stageIndex: 2,
    status: 'proposed',
    estimatedCost: 680000,
    approvedBudget: 0,
    fundingSource: 'Proposed: PM-KUSUM / State Solar Subsidy + Voluntary Farmer Co-op',
    authority: 'District Agriculture & Renewable Energy Nodal Office',
    permissionStatus: 'Land-consent documentation pending',
    problem: 'High diesel pumping costs limit winter vegetable cultivation for smallholder farmers.',
    solution: 'Shared 7.5 HP solar water pump linked with drip-irrigation manifold serving 18 small plots.',
    milestones: ['Farmer consent log', 'Water table assessment', 'Subsidy application', 'Installation & meter', 'Harvest yield tracking'],
    maintenancePlan: 'Dust cleaning schedule & annual inverter warranty check.',
    affectedHouseholds: 28,
    missingInfo: 'Signed land-use consent from participating plot holders.',
    targetDate: 'Q4 2027 (Concept)',
  },
  {
    id: 'PRJ-04',
    name: 'Digital Learning Hub & Community Library',
    location: 'Near Primary School Ground',
    sector: 'Education',
    stageIndex: 4,
    status: 'proposed',
    estimatedCost: 520000,
    approvedBudget: 0,
    fundingSource: 'Proposed: CSR / Community Donations + Voluntary VSIP Education Allocation',
    authority: 'School Management Committee & Gram Panchayat',
    permissionStatus: 'SMC review in progress',
    problem: 'Students lack quiet study space, computers, coding resources, and Odia/Hindi digital books.',
    solution: 'Retrofit community room with solar power, 8 low-power workstations, offline STEM library, and study desks.',
    milestones: ['Room safety inspection', 'Wiring & solar roof setup', 'Hardware procurement', 'Volunteer mentor onboarding', 'Monthly attendance log'],
    maintenancePlan: 'Student committee upkeep + annual software audit.',
    affectedHouseholds: 95,
    targetDate: 'Q2 2027 (Concept)',
  },
  {
    id: 'PRJ-05',
    name: 'Solar Streetlights & Waste Segregation Shed',
    location: 'Main Market & Ward Crossings',
    sector: 'Solar & Energy',
    stageIndex: 5,
    status: 'approved',
    estimatedCost: 295000,
    approvedBudget: 295000,
    fundingSource: 'Illustrative Concept Approval — Swachh Bharat Grameen Alignment',
    authority: 'Gram Panchayat Swachhata Committee',
    permissionStatus: 'Illustrative template — requires real authority confirmation',
    problem: 'Dark intersections create evening safety risks; mixed waste clogs open drains.',
    solution: 'Install 18 LED solar poles and a ventilated wet/dry compost segregation shed with SHG collection.',
    milestones: ['Pole siting map', 'Material quality check', 'Installation', 'SHG composting training', 'Quarterly audit'],
    maintenancePlan: 'Battery check every 6 months & compost revenue record.',
    affectedHouseholds: 120,
    targetDate: 'Q1 2027 (Concept)',
  },
  {
    id: 'PRJ-06',
    name: 'Preventive Health Camp & Tele-Referral Desk',
    location: 'Village Community Hall',
    sector: 'Healthcare',
    stageIndex: 6,
    status: 'funded',
    estimatedCost: 140000,
    approvedBudget: 140000,
    fundingSource: 'Illustrative Concept Allocation — Public Health Partner Alignment',
    authority: 'Block Primary Health Centre (PHC) Coordination',
    permissionStatus: 'Requires formal PHC calendar sign-off',
    problem: 'Elderly residents and mothers travel far for routine screening, vaccination checks, and referrals.',
    solution: 'Monthly PHC-coordinated preventive health awareness, BP/sugar screening, and verified referral info desk.',
    milestones: ['PHC doctor schedule', 'ASHA outreach notice', 'Supply checklist', 'Camp execution', 'Anonymised summary report'],
    maintenancePlan: 'No clinical diagnosis by app; referral-only records.',
    affectedHouseholds: 120,
    targetDate: 'Monthly Schedule',
  },
]

export interface GovScheme {
  id: string
  name: string
  level: 'Central' | 'Odisha State'
  department: string
  sector: string
  eligibility: string
  process: string
  documents: string[]
  url: string
  lastVerified: string
}

export const GOV_SCHEMES: GovScheme[] = [
  {
    id: 'SCH-01',
    name: 'Jal Jeevan Mission (JJM)',
    level: 'Central',
    department: 'Ministry of Jal Shakti',
    sector: 'Water',
    eligibility: 'Rural households without functional household tap connections (FHTC), coordinated via VWSC/Gram Panchayat.',
    process: 'Village Action Plan drafted with Gram Sabha & approved via District Water and Sanitation Mission.',
    documents: ['Gram Sabha resolution', 'Household baseline list', 'Technical water-source feasibility report'],
    url: 'https://jaljeevanmission.gov.in',
    lastVerified: 'Verify current guidelines on official portal',
  },
  {
    id: 'SCH-02',
    name: 'Mahatma Gandhi NREGA',
    level: 'Central',
    department: 'Ministry of Rural Development',
    sector: 'Employment',
    eligibility: 'Adult members of rural households willing to do unskilled manual work (pond desilting, bunds, plantations).',
    process: 'Apply for Job Card through Gram Panchayat; assets included in annual Gram Sabha labour budget.',
    documents: ['Proof of residence', 'Bank/Post Office account details', 'Passport photographs'],
    url: 'https://nrega.nic.in',
    lastVerified: 'Verify wage rates & rules on official portal',
  },
  {
    id: 'SCH-03',
    name: 'PM-KISAN Samman Nidhi',
    level: 'Central',
    department: 'Ministry of Agriculture & Farmers Welfare',
    sector: 'Agriculture',
    eligibility: 'Eligible landholding farmer families as verified by State land records and statutory exclusions.',
    process: 'Register or check e-KYC status via official portal or authorised Common Service Centre (CSC).',
    documents: ['Land ownership record (RoR)', 'Aadhaar-linked bank account (never share publicly)', 'Mobile number'],
    url: 'https://pmkisan.gov.in',
    lastVerified: 'Verify eligibility criteria on official portal',
  },
  {
    id: 'SCH-04',
    name: 'PM-KUSUM (Solar Agriculture Pumps)',
    level: 'Central',
    department: 'Ministry of New & Renewable Energy (MNRE)',
    sector: 'Solar & Energy',
    eligibility: 'Individual farmers, farmer groups, FPOs, cooperatives, and panchayats as per state nodal allocation.',
    process: 'Apply only through official state renewable energy portal (e.g., OREDA in Odisha) when windows open.',
    documents: ['Land record', 'Irrigation source proof', 'Bank details', 'Entity registration (if group)'],
    url: 'https://pmkusum.mnre.gov.in',
    lastVerified: 'Beware of fake third-party websites; use official portal',
  },
  {
    id: 'SCH-05',
    name: 'PMGSY (Rural Roads)',
    level: 'Central',
    department: 'Ministry of Rural Development',
    sector: 'Roads',
    eligibility: 'Unconnected eligible habitations prioritised by Core Network and state rural road agency.',
    process: 'Identified through district planning and Panchayati Raj engineering inspection.',
    documents: ['Habitation connectivity survey', 'Core Network verification', 'Encumbrance-free alignment'],
    url: 'https://pmgsy.nic.in',
    lastVerified: 'Verify phase status on official portal',
  },
  {
    id: 'SCH-06',
    name: 'Swachh Bharat Mission (Grameen)',
    level: 'Central',
    department: 'Ministry of Jal Shakti (DDWS)',
    sector: 'Environment',
    eligibility: 'Gram Panchayats pursuing ODF Plus solid & liquid waste management, compost pits, and soak pits.',
    process: 'Prepare Gram Panchayat ODF Plus plan and coordinate with Block Sanitation Officer.',
    documents: ['Gram Sabha sanitation plan', 'Site allotment note', 'SHG operations proposal'],
    url: 'https://swachhbharatmission.ddws.gov.in',
    lastVerified: 'Verify guidelines on official portal',
  },
  {
    id: 'SCH-07',
    name: 'Odisha Mission Shakti (SHG Support)',
    level: 'Odisha State',
    department: 'Department of Mission Shakti, Govt. of Odisha',
    sector: 'Employment',
    eligibility: 'Women Self-Help Groups (SHGs) registered and active within Odisha Gram Panchayats.',
    process: 'Coordinate through Block Mission Shakti coordinator and Gram Panchayat Level Federation (GPLF).',
    documents: ['SHG resolution', 'Group bank passbook', 'Member list with consent'],
    url: 'https://missionshakti.odisha.gov.in',
    lastVerified: 'Verify active programmes on official portal',
  },
  {
    id: 'SCH-08',
    name: 'Odisha Krushak Assistance / Agri Advisory',
    level: 'Odisha State',
    department: 'Dept. of Agriculture & Farmers Empowerment, Odisha',
    sector: 'Agriculture',
    eligibility: 'Eligible farmers registered with Odisha state agricultural portals per current scheme terms.',
    process: 'Check latest unified state farmer assistance guidelines on the official Krushak Odisha portal.',
    documents: ['RoR / tenancy proof per rules', 'Active bank account', 'Farmer ID'],
    url: 'https://krushak.odisha.gov.in',
    lastVerified: 'Check official updates before applying',
  },
  {
    id: 'SCH-09',
    name: 'Odisha State Scholarship Portal',
    level: 'Odisha State',
    department: 'Higher Education & ST/SC Dev. Dept., Odisha',
    sector: 'Education',
    eligibility: 'Eligible students meeting academic, category, and income criteria defined by each scholarship.',
    process: 'Submit online applications exclusively via official Odisha State Scholarship Portal.',
    documents: ['Institute enrollment proof', 'Income & category certificates (where applicable)', 'Marksheet'],
    url: 'https://scholarship.odisha.gov.in',
    lastVerified: 'Verify annual deadlines on official portal',
  },
  {
    id: 'SCH-10',
    name: 'Ayushman Bharat / State Health Assurance',
    level: 'Odisha State',
    department: 'Ministry of Health / Health & Family Welfare Dept., Odisha',
    sector: 'Healthcare',
    eligibility: 'Eligible families covered under prevailing central and state health assurance databases.',
    process: 'Confirm family card eligibility at empanelled public hospitals or official portal.',
    documents: ['Ration / family health card', 'Government ID proof'],
    url: 'https://health.odisha.gov.in',
    lastVerified: 'Verify coverage rules directly with health authority',
  },
]

export interface CharterSection {
  id: string
  num: string
  title: string
  summary: string
}

export const CHARTER_SECTIONS: CharterSection[] = [
  { id: 'c1', num: '01', title: 'Fundamental Rights & Legal Subordination', summary: 'This community charter operates strictly subject to the Constitution of India, applicable Central and Odisha state laws, and statutory Panchayati Raj institutions. It creates no power overriding law.' },
  { id: 'c2', num: '02', title: 'Voluntary Participation & Non-Coercion', summary: 'Membership and VSIP contributions are 100% voluntary. No household may be pressured, shamed, or denied public services for non-participation or financial hardship.' },
  { id: 'c3', num: '03', title: 'Equality & Non-Discrimination', summary: 'Equal dignity and voice irrespective of caste, religion, gender, age, disability, landholding, or contribution size. Active inclusion of women, youth, and elderly residents.' },
  { id: 'c4', num: '04', title: 'Community Responsibilities', summary: 'Respect public property, keep drains and water sources clean, verify information before sharing, and participate constructively in village surveys and meetings.' },
  { id: 'c5', num: '05', title: 'Gram Sabha & Public Participation', summary: 'Proposals requiring public land, statutory funds, or official approvals are always presented to the lawful Gram Sabha / Gram Panchayat for formal deliberation.' },
  { id: 'c6', num: '06', title: 'Democratic Decisions & Voting Records', summary: 'Community-level priorities are recorded transparently with quorum checks, written agendas, attendance logs, and published minutes.' },
  { id: 'c7', num: '07', title: 'Financial Transparency & Dual Authorisation', summary: 'Every society-level receipt and expense requires supporting vouchers and dual authorisation (e.g., Treasurer + Secretary/President). Public summaries omit private personal bank data.' },
  { id: 'c8', num: '08', title: 'Public Accountability & Right to Question', summary: 'Any resident may inspect approved public project budgets, milestone photos, and audit observations during published office hours or via the portal.' },
  { id: 'c9', num: '09', title: 'Anti-Corruption & Conflict of Interest', summary: 'Zero tolerance for undisclosed commissions or self-dealing. Committee members must declare conflicts of interest and recuse themselves from vendor selection.' },
  { id: 'c10', num: '10', title: 'Environmental Responsibility', summary: 'Protect village ponds, native trees, soil health, and biodiversity. Prioritise waste segregation, rainwater recharge, and renewable energy where feasible.' },
  { id: 'c11', num: '11', title: 'Peaceful Dispute Resolution', summary: 'Community disagreements follow calm mediation with documented hearings, without restricting any resident’s legal right to approach statutory authorities or courts.' },
  { id: 'c12', num: '12', title: 'Independent Monitoring & Annual Audit', summary: 'An independent auditor reviews contribution ledgers, reconciliations, and project completion reports annually. Findings are published openly.' },
  { id: 'c13', num: '13', title: 'Privacy & DPDP Rules 2025 Alignment', summary: 'Collect only necessary household data with clear purpose and consent. Provide correction/deletion requests, role-based access controls, and data minimisation safeguards.' },
]

export interface AuditEntry {
  id: string
  time: string
  actor: string
  action: string
  status: 'Verified' | 'Recorded' | 'Pending Review'
}

export const INITIAL_AUDIT_LOG: AuditEntry[] = [
  { id: 'AUD-104', time: '2026-12-28 10:15', actor: 'System Template', action: 'Loaded illustrative baseline village model (120 HH template)', status: 'Recorded' },
  { id: 'AUD-103', time: '2026-12-26 16:40', actor: 'Society Secretary (Preview)', action: 'Published draft agenda for Gram Sabha Water Review', status: 'Pending Review' },
  { id: 'AUD-102', time: '2026-12-22 11:05', actor: 'Project Coordinator (Preview)', action: 'Uploaded concept estimate for Pond Desilting (PRJ-01)', status: 'Pending Review' },
  { id: 'AUD-101', time: '2026-12-18 09:30', actor: 'Independent Auditor (Preview)', action: 'Flagged requirement for legal review before accepting pooled funds', status: 'Verified' },
]

export interface MeetingItem {
  id: string
  title: string
  date: string
  venue: string
  agenda: string
  status: 'Upcoming' | 'Minutes Published'
}

export const INITIAL_MEETINGS: MeetingItem[] = [
  {
    id: 'MTG-01',
    title: 'Special Review: Drinking Water & Pond Desilting',
    date: '15 Jan 2027 · 10:00 AM',
    venue: 'Village Community Hall (Ward 2)',
    agenda: 'Review PRJ-01 technical scope, JJM convergence checklist, and resident feedback.',
    status: 'Upcoming',
  },
  {
    id: 'MTG-02',
    title: 'Legal Structure & Charter Consultation',
    date: '29 Jan 2027 · 04:00 PM',
    venue: 'Village Community Hall',
    agenda: 'Discuss Society vs Cooperative vs Trust legal options before any real VSIP collections.',
    status: 'Upcoming',
  },
  {
    id: 'MTG-03',
    title: 'Baseline Survey Orientation for Volunteers',
    date: '12 Dec 2026 · 10:30 AM',
    venue: 'Primary School Courtyard',
    agenda: 'Consent-first data collection rules and DPDP privacy guidelines.',
    status: 'Minutes Published',
  },
]

export interface GrievanceItem {
  id: string
  category: string
  ward: string
  description: string
  status: 'Open' | 'Under Check' | 'Routed to Authority'
  date: string
}

export const INITIAL_GRIEVANCES: GrievanceItem[] = [
  { id: 'GRV-21', category: 'Road & Drainage', ward: 'Ward 1', description: 'Standing water near school turn after moderate rain; culvert blocked.', status: 'Under Check', date: '2026-12-27' },
  { id: 'GRV-20', category: 'Water Supply', ward: 'Ward 3', description: 'Low tap pressure during morning supply hours.', status: 'Routed to Authority', date: '2026-12-21' },
  { id: 'GRV-19', category: 'Streetlight', ward: 'Ward 2', description: 'Two lamp poles near pond path non-functional.', status: 'Open', date: '2026-12-19' },
]

export interface MarketInstrument {
  id: 'nifty' | 'btc' | 'googl'
  name: string
  subtitle: string
  currency: 'INR' | 'USD'
  riskLevel: 'Moderate-High' | 'Very High' | 'High'
  sampleAnnualReturnPct: number
  sampleVolatilityPct: number
  maxDrawdownNote: string
  taxNote: string
  disclaimer: string
  // Illustrative normalized index series (base 100) strictly for educational volatility visualization
  series: number[]
  labels: string[]
}

export const MARKET_INSTRUMENTS: MarketInstrument[] = [
  {
    id: 'nifty',
    name: 'Nifty 50 (Educational Simulation)',
    subtitle: 'Broad Indian large-cap equity index concept',
    currency: 'INR',
    riskLevel: 'Moderate-High',
    sampleAnnualReturnPct: 10.5,
    sampleVolatilityPct: 18,
    maxDrawdownNote: 'Historically equity indices have seen 25–40%+ drawdowns during downturns.',
    taxNote: 'Indian equity capital gains taxes & expense ratios apply (verify current rules).',
    disclaimer: 'Illustrative educational curve showing market swings — NOT live NSE data or a guaranteed return.',
    labels: ['Y0', 'Y1', 'Y2', 'Y3', 'Y4', 'Y5', 'Y6', 'Y7', 'Y8', 'Y9', 'Y10'],
    series: [100, 114, 98, 121, 134, 112, 146, 162, 154, 189, 212],
  },
  {
    id: 'btc',
    name: 'Bitcoin (High-Volatility Education)',
    subtitle: 'Digital asset volatility & drawdown demonstration',
    currency: 'USD',
    riskLevel: 'Very High',
    sampleAnnualReturnPct: 15.0,
    sampleVolatilityPct: 68,
    maxDrawdownNote: 'Digital assets have historically experienced 70–85% drawdowns and extreme risk.',
    taxNote: 'Subject to strict VDA taxation (e.g., flat tax + TDS norms in India where applicable).',
    disclaimer: 'Illustrative educational curve demonstrating severe volatility — NOT live price data or advice for society funds.',
    labels: ['Y0', 'Y1', 'Y2', 'Y3', 'Y4', 'Y5', 'Y6', 'Y7', 'Y8', 'Y9', 'Y10'],
    series: [100, 240, 82, 195, 320, 96, 164, 285, 190, 340, 268],
  },
  {
    id: 'googl',
    name: 'Alphabet (Single-Stock Education)',
    subtitle: 'Individual listed technology company concept',
    currency: 'USD',
    riskLevel: 'High',
    sampleAnnualReturnPct: 12.0,
    sampleVolatilityPct: 29,
    maxDrawdownNote: 'Single stocks carry company-specific & FX risk; 35–45% drawdowns occur.',
    taxNote: 'Foreign equity LTCG/STCG, brokerage, and currency conversion spreads apply.',
    disclaimer: 'Not affiliated with or endorsed by Alphabet/Google. Strictly an educational diversification example.',
    labels: ['Y0', 'Y1', 'Y2', 'Y3', 'Y4', 'Y5', 'Y6', 'Y7', 'Y8', 'Y9', 'Y10'],
    series: [100, 122, 116, 148, 179, 126, 168, 205, 192, 238, 261],
  },
]

export const formatINR = (amount: number): string => {
  const abs = Math.abs(Math.round(amount))
  return (amount < 0 ? '-' : '') + '₹' + abs.toLocaleString('en-IN')
}

export const formatINRCompact = (amount: number): string => {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}k`
  return `₹${Math.round(amount)}`
}
