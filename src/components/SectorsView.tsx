import React, { useState } from 'react'
import { Icon } from './Icons'

type SectorId = 'agriculture' | 'healthcare' | 'education' | 'environment' | 'economy'

interface SectorContent {
  id: SectorId
  title: string
  icon: 'sprout' | 'heart' | 'book' | 'water' | 'users'
  image: string
  imageAlt: string
  summary: string
  safeguard: string
  modules: { name: string; detail: string }[]
}

const SECTORS: SectorContent[] = [
  {
    id: 'agriculture',
    title: 'Agriculture & Farmer Services',
    icon: 'sprout',
    image: '/images/agriculture-solar.jpg',
    imageAlt: 'Modern irrigated rural Indian farmland with solar water pump station',
    summary:
      'Support smallholder farmers with soil health awareness, shared solar irrigation planning, equipment sharing, weather links, and transparent market information.',
    safeguard: 'Privacy safeguard: Never expose Aadhaar numbers or bank account details publicly. Farmer registration requires explicit consent.',
    modules: [
      { name: 'Crop & Land Planning', detail: 'Consent-based seasonal crop log and local water demand estimation.' },
      { name: 'Soil Testing & Advisory', detail: 'Track Soil Health Card testing cycles and balanced fertiliser guidance.' },
      { name: 'Solar Irrigation Sharing', detail: 'Schedule shared solar pumps and drip lines across participating plots.' },
      { name: 'Equipment Sharing Pool', detail: 'Community booking calendar for sprayers, tillers, and threshers.' },
      { name: 'Storage & Cold-Chain', detail: 'Concept planning for micro cold storage to reduce post-harvest losses.' },
      { name: 'e-Mandi & Market Rates', detail: 'Link to official e-NAM / district mandi prices (verify live rates).' },
    ],
  },
  {
    id: 'healthcare',
    title: 'Healthcare & Wellness Access',
    icon: 'heart',
    image: '/images/health-clinic.jpg',
    imageAlt: 'Clean modern single-story rural Indian primary health centre with solar roof and wheelchair ramp',
    summary:
      'Strengthen awareness and access to public health facilities, preventive camps, maternal & child health schedules, and verified referral directories.',
    safeguard: 'Clinical safeguard: This platform does NOT diagnose diseases or store private medical records. Always consult qualified medical professionals.',
    modules: [
      { name: 'Public Health Directory', detail: 'Nearest PHC, CHC, District Hospital, and ambulance numbers.' },
      { name: 'Medical Camp Calendar', detail: 'Monthly screening and vaccination awareness camps coordinated with ASHA/ANM.' },
      { name: 'Maternal & Child Care', detail: 'Public awareness reminders for nutrition, checkups, and immunisation.' },
      { name: 'Emergency Contacts', detail: 'Verified 108 / 112 emergency helplines and nearest blood bank info.' },
      { name: 'Sanitation & Nutrition', detail: 'Clean drinking water boiling tips, vector control, and seasonal hygiene.' },
      { name: 'Service Availability Log', detail: 'Anonymised resident feedback on stockouts or doctor availability.' },
    ],
  },
  {
    id: 'education',
    title: 'Education & Digital Skills',
    icon: 'book',
    image: '/images/learning-center.jpg',
    imageAlt: 'Bright modern rural Indian community digital learning centre and library',
    summary:
      'Build curiosity and opportunity with community libraries, computer literacy, coding & STEM clubs, scholarships, and adult financial literacy.',
    safeguard: 'Child safety safeguard: Student attendance and learning logs remain anonymised in public dashboards.',
    modules: [
      { name: 'School & Library Directory', detail: 'Facility status, teacher availability notes, and book inventory.' },
      { name: 'Scholarship Reminders', detail: 'Direct links to Odisha State & National Scholarship Portals.' },
      { name: 'Digital, AI & Coding Lab', detail: 'Foundational computer literacy, Scratch, Python, and safe internet habits.' },
      { name: 'Science & STEM Clubs', detail: 'Hands-on robotics, solar model kits, and village water-testing experiments.' },
      { name: 'Financial Literacy', detail: 'Simple Odia/Hindi modules on savings, avoiding scams, and budgets.' },
      { name: 'Career & Entrepreneurship', detail: 'Guidance for ITI, polytechnic, trades, and rural enterprises.' },
    ],
  },
  {
    id: 'environment',
    title: 'Environment, Water & Solar',
    icon: 'water',
    image: '/images/water-road.jpg',
    imageAlt: 'Clean rural Indian village paved road with covered drainage, solar streetlights, and rainwater recharge pit',
    summary:
      'Protect ponds, soil, air, and biodiversity while deploying rainwater harvesting, household waste segregation, composting, and village solar energy.',
    safeguard: 'Verification rule: Water quality values and tree survival rates are tagged Estimated until certified by lab or field photo audit.',
    modules: [
      { name: 'Household Waste Segregation', detail: 'Wet/dry bin tracking and SHG-managed doorstep collection routes.' },
      { name: 'Composting & Plastic Reduction', detail: 'Turn organic waste into farm manure and reduce single-use plastics.' },
      { name: 'Pond Restoration & Recharge', detail: 'Bund upkeep, silt-trap cleaning, and road stormwater recharge pits.' },
      { name: 'Tree Survival Monitoring', detail: 'Track native saplings planted and 1-year survival counts — not just planting day.' },
      { name: 'Water Quality Testing', detail: 'Record seasonal pH, turbidity, and bacterial lab test dates.' },
      { name: 'Solar Street & Microgrid', detail: 'Maintenance schedule for solar street lights and community rooftops.' },
    ],
  },
  {
    id: 'economy',
    title: 'Economy, SHGs & Local Jobs',
    icon: 'users',
    image: '/images/village-hero.jpg',
    imageAlt: 'Smart rural Indian village aerial view symbolizing local prosperity',
    summary:
      'Enable local livelihoods through women Self-Help Groups (SHGs), skill training calendars, rural micro-enterprises, and transparent local employment logs.',
    safeguard: 'Anti-fraud safeguard: Never charge job placement fees or advertise unverified overseas/investment schemes.',
    modules: [
      { name: 'SHG Enterprise Directory', detail: 'Showcase community-made crafts, food processing, and composting units.' },
      { name: 'Skill Training Calendar', detail: 'Electrical, solar maintenance, plumbing, masonry, and digital services.' },
      { name: 'Local Work Opportunities', detail: 'Public MGNREGA & local repair work announcements verified by Panchayat.' },
      { name: 'Youth Micro-Business Desk', detail: 'Checklists for business registration, bookkeeping, and legal compliance.' },
      { name: 'Women’s Participation', detail: 'Track representation in committees, training, and economic leadership.' },
      { name: 'Local Supply Linkages', detail: 'Connect village produce with nearby schools, hostels, and block markets.' },
    ],
  },
]

export function SectorsView() {
  const [activeId, setActiveId] = useState<SectorId>('agriculture')
  const sector = SECTORS.find((s) => s.id === activeId) || SECTORS[0]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <div>
          <div className="section-eyebrow">
            <Icon name="layers" size={14} /> Integrated Village Development Pillars
          </div>
          <h1 className="section-title">Sector Development Modules</h1>
          <p className="section-desc">
            Five interconnected rural sectors combining practical village workflows, public service links, and community accountability.
          </p>
        </div>
      </div>

      <div className="tabs-row">
        {SECTORS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`tab-pill ${activeId === s.id ? 'active' : ''}`}
            onClick={() => setActiveId(s.id)}
          >
            <Icon name={s.icon} size={15} /> {s.title.split('&')[0].trim()}
          </button>
        ))}
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="mac-chrome-bar is-inset" aria-hidden="true">
          <span className="mac-chrome-left">
            <span className="mac-dots">
              <span className="mac-dot mac-dot-close" />
              <span className="mac-dot mac-dot-min" />
              <span className="mac-dot mac-dot-max" />
            </span>
            <span className="mac-title">sectors.hub / {sector.id}</span>
          </span>
          <span className="mac-status">{sector.modules.length} Modules</span>
        </div>
        <div className="grid-split" style={{ alignItems: 'center' }}>
          <img src={sector.image} alt={sector.imageAlt} className="media-card-img" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="section-eyebrow">
              <Icon name={sector.icon} size={14} /> {sector.title}
            </div>
            <h2 style={{ margin: 0, fontSize: '1.45rem' }}>{sector.title}</h2>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>{sector.summary}</p>
            <div className="callout callout-warn">
              <Icon name="shield" size={16} />
              <div>{sector.safeguard}</div>
            </div>
          </div>
        </div>

        <div className="grid-3">
          {sector.modules.map((m) => (
            <div key={m.name} className="card-alt" style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border)' }}>
              <strong style={{ fontSize: '0.89rem' }}>{m.name}</strong>
              <p className="field-hint" style={{ margin: '6px 0 0' }}>{m.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
