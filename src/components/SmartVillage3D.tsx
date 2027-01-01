import React, { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { Icon } from './Icons'
import { formatINR } from '../data/villageData'

type CameraViewMode = 'orbit' | 'aerial' | 'street' | 'walk'

type SelectedEntityKind =
  | 'house'
  | 'school'
  | 'health'
  | 'auditorium'
  | 'sports'
  | 'market'
  | 'road'
  | 'water'
  | 'drainage'
  | 'energy'
  | 'agriculture'

interface SelectableEntity {
  id: string
  name: string
  kind: SelectedEntityKind
  ward?: string
  coords: [number, number, number]
  areaSqFt?: number
  prelimCostINR: number
  summary: string
}

const INFRA_SPECS: Record<
  Exclude<SelectedEntityKind, 'house'>,
  {
    subtitle: string
    engineering: string
    materials: string
    process: string
    maintenance: string
    envImpact: string
    spaces: { name: string; size: string; detail: string }[]
  }
> = {
  school: {
    subtitle: 'Smart School, AI Computer Lab & STEM Campus',
    engineering: 'North-lit solar-cooled institutional block with wheelchair ramp, wide corridor & rainwater roof capture.',
    materials: 'Fly-ash brick masonry, cool ceramic tile roofing, acoustic boards, 10 kWp rooftop PV.',
    process: '1. Plinth & seismic tie-beam -> 2. Wing superstructure -> 3. Solar & LAN wiring -> 4. Smart board & lab fit-out.',
    maintenance: 'Weekly computer lab check, semi-annual rooftop solar wash & annual sanitation painting.',
    envImpact: 'Daylight harvesting reduces daytime lighting power by 65%; rainwater supplies toilets.',
    spaces: [
      { name: '4 Smart Classrooms', size: '24ft × 20ft each', detail: 'Interactive Smart Boards & ergonomic desks' },
      { name: 'AI & Computer Lab', size: '28ft × 20ft', detail: '16 energy-efficient workstations + offline AI STEM kits' },
      { name: 'Science Laboratory', size: '24ft × 18ft', detail: 'Water quality testing, soil kit & physics optics benches' },
      { name: 'Public & Student Library', size: '22ft × 18ft', detail: 'Bilingual Odia/Hindi/English catalog & quiet tables' },
      { name: 'Teachers’ Room & Admin', size: '18ft × 14ft', detail: 'Academic records & parent counseling desk' },
      { name: 'Sanitation & Handwash', size: '16ft × 12ft', detail: 'Accessible girls/boys toilets with greywater trap' },
    ],
  },
  health: {
    subtitle: 'Primary Healthcare Complex, ASHA & Anganwadi Hub',
    engineering: 'Barrier-free clinical wing separating clean maternal/child care from triage & cold-chain pharmacy.',
    materials: 'Anti-microbial epoxy flooring, insulated cool roof, battery-backed vaccine freezer.',
    process: '1. Ramp & ambulance porch -> 2. Clinical partition rooms -> 3. Solar cold-chain setup -> 4. Anganwadi kitchen garden.',
    maintenance: 'Daily biomedical waste handover, weekly cold-chain temperature log, monthly stock audit.',
    envImpact: 'On-site solar backup preserves immunisation cold chain through monsoon power cuts.',
    spaces: [
      { name: 'Doctor Consultation Room', size: '14ft × 12ft', detail: 'Primary checkups & tele-medicine link' },
      { name: 'Nursing & First-Aid Bay', size: '16ft × 14ft', detail: 'Vitals screening, wound care & stabilized referral beds' },
      { name: 'Maternal & Antenatal Room', size: '14ft × 12ft', detail: 'Private checkups, ASHA counseling & safe nutrition aid' },
      { name: 'Anganwadi Child Nutrition Wing', size: '20ft × 16ft', detail: 'Child growth monitoring & early preschool corner' },
      { name: 'Medicine Storage & Lab', size: '12ft × 10ft', detail: 'Solar-backed immunization refrigerator & essential medicines' },
      { name: 'Health Awareness Veranda', size: '24ft × 10ft', detail: 'Community hygiene sessions & shaded seating' },
    ],
  },
  auditorium: {
    subtitle: 'Village Auditorium & Statutory Gram Sabha Hall (220 Seats)',
    engineering: 'Acoustically baffled pavilion hall with clear sightlines to central stage, screen & public consultation pit.',
    materials: 'Steel truss ventilated high roof, terracotta jaali breeze walls, LED stage & PA audio rig.',
    process: '1. Wide foundation apron -> 2. Steel/masonry acoustic hall -> 3. Stage & projection screen -> 4. Seating rows.',
    maintenance: 'Audio check before 10th/25th Gram Sabha assemblies; open hall floor cleaning.',
    envImpact: 'Jaali natural cross-breeze cools 220 attendees without heavy air-conditioning.',
    spaces: [
      { name: 'Central Deliberation Stage', size: '30ft × 16ft', detail: 'Open floor for citizen presentations & cultural events' },
      { name: 'Officials’ & Council Dais', size: '22ft × 8ft', detail: 'Sarpanch, Ward Members, Secretary & Auditor seating' },
      { name: 'Large Projection Screen', size: '16ft × 9ft', detail: 'Displays budgets, 3D masterplan & social audit ledgers' },
      { name: 'Tiered Audience Seating', size: '50ft × 40ft', detail: 'Accessible seating aisles for residents, women & elders' },
    ],
  },
  sports: {
    subtitle: 'Integrated Village Sports Complex & Youth Fitness Park',
    engineering: 'Crowned natural turf drainage grade with French gravel perimeter drains preventing waterlogging.',
    materials: 'Compacted murum running oval, Bermuda turf football infield, synthetic volleyball surface.',
    process: '1. Laser land grading -> 2. Perimeter French drain -> 3. Turf seeding & pitch -> 4. Outdoor gym installation.',
    maintenance: 'Weekly turf mowing, lime court marking, quarterly inspection of outdoor exercise bars.',
    envImpact: 'Permeable green recreation field recharges monsoon rainwater directly into soil.',
    spaces: [
      { name: 'Football Ground', size: '90m × 55m', detail: 'Standard community pitch with solar flood poles' },
      { name: 'Cricket Pitch & Practice Net', size: '22-yard center strip', detail: 'Turf/matting wicket & safety net bay' },
      { name: 'Volleyball Court & Track', size: '18m × 9m + 250m oval', detail: 'Shock-friendly morning running track & court' },
      { name: 'Children’s Play & Outdoor Gym', size: '30m × 20m', detail: 'Swings, slides, body-weight bars & elderly benches' },
    ],
  },
  market: {
    subtitle: 'Retail Marketplace & Agricultural Cold-Storage Hub',
    engineering: 'Modular raised platforms with insulated passive/solar micro cold room reducing farm spoilage.',
    materials: 'Precast concrete counters, insulated PU-panel cold chamber, solar ventilator fans.',
    process: '1. Raised plinth & ramp -> 2. 12 vendor bays -> 3. Cold-room installation -> 4. e-Mandi price board.',
    maintenance: 'Daily organic waste transfer to Biogas Plant; weekly cold-room coil clean.',
    envImpact: 'Cuts post-harvest vegetable waste by up to 35% and powers small SHG enterprises.',
    spaces: [
      { name: '12 Retail & SHG Stalls', size: '10ft × 10ft each', detail: 'Clean groceries, tailoring, handicrafts & farm produce' },
      { name: 'Micro Cold Storage Room', size: '20ft × 14ft', detail: 'Solar-assisted thermal storage for perishables' },
      { name: 'Grain Grading & Weighing Yard', size: '30ft × 24ft', detail: 'Digital scales & transparent mandi rate screen' },
    ],
  },
  road: {
    subtitle: 'A. Road Network — Entrance Boulevard, Ward Lanes & Walkways',
    engineering: '7m main boulevard + 4.5m residential lanes with cambers draining into covered side culverts.',
    materials: 'M30 interlocking pavers / bitumen wearing coat, tactile footpaths, lithium solar LED poles.',
    process: '1. Subgrade compaction -> 2. WBM base -> 3. Side drains -> 4. Surfacing & solar streetlight erection.',
    maintenance: 'Annual joint-sand top-up & culvert silt clearing before June monsoon.',
    envImpact: 'Permeable interlocking pavers along walkways allow rainwater percolation & cooler street air.',
    spaces: [
      { name: 'Main Entrance Boulevard', size: '420m × 7.0m', detail: 'Two-lane avenue linking highway gate to village square' },
      { name: '4 Ward Internal Streets', size: '2,100m × 4.5m', detail: 'Traffic-calmed loops serving all 80 house plots' },
      { name: 'Pedestrian Walkways & LED Poles', size: '2,800m · 65 poles', detail: 'Dusk-to-dawn solar LED lighting & shaded paths' },
    ],
  },
  water: {
    subtitle: 'B. Water Management — Treatment Tank, Pond & Recharge Grid',
    engineering: 'Gravity-fed 50 KL overhead tank + chlorination/sand-filter unit + dual pond/bore recharge pits.',
    materials: 'Food-grade HDPE/RCC overhead tank, HDPE distribution mains, brass flow meters.',
    process: '1. Pond bund restoration -> 2. Treatment plant & OHSR -> 3. Loop piping -> 4. House meter tap connections.',
    maintenance: 'Weekly residual chlorine & turbidity lab log; monthly sand filter backwash.',
    envImpact: 'Balances groundwater withdrawal with active monsoon rooftop & road aquifer recharge.',
    spaces: [
      { name: '50 KL Overhead Water Tank', size: '12m Staging Height', detail: 'Gravity pressure across all 80 homes & school' },
      { name: 'Community Pond & Recharge', size: '42m × 30m basin', detail: 'Desilted stone ghats & silt-trap stormwater inlets' },
      { name: 'Filtration & Treatment Kiosk', size: '18ft × 14ft', detail: 'Slow-sand filter + safe chlorination & quality panel' },
    ],
  },
  drainage: {
    subtitle: 'C. Drainage, Greywater Recycling & Waste-to-Compost System',
    engineering: 'Separate sealed stormwater drains and underground household wastewater sewers feeding a planted reed-bed STP.',
    materials: 'NP3 RCC sewer pipes, grease traps, volcanic gravel & Canna reed-bed wetland cells.',
    process: '1. Slope excavation -> 2. Inspection chambers per 4 houses -> 3. Reed-bed STP -> 4. Treated irrigation loop.',
    maintenance: 'Quarterly chamber jetting & monthly reed-bed harvesting for compost feed.',
    envImpact: 'Eliminates standing mosquito water and returns safe filtered irrigation water to farm plots.',
    spaces: [
      { name: 'Household Greywater Chambers', size: '80 plot traps', detail: 'Silt & grease interceptors on every house boundary' },
      { name: 'Decentralized Reed-Bed STP', size: '24m × 12m wetland', detail: 'Natural root-zone biological filtration without chemicals' },
      { name: 'Solid Waste Segregation Shed', size: '22ft × 16ft', detail: 'Wet organics to compost/biogas; dry recyclables baled' },
    ],
  },
  energy: {
    subtitle: 'D. Clean Energy — 45 kWp Solar Microgrid & Biogas Plant',
    engineering: 'Ground-mounted 45 kWp bifacial PV microgrid paired with a 25 m³ fixed-dome cow-dung & kitchen biogas plant.',
    materials: 'Monocrystalline solar panels, LFP battery bank, biodigester masonry dome, manure slurry drying bed.',
    process: '1. Foundation mounts -> 2. Inverter/battery control house -> 3. Digester dome -> 4. Underground cable feed.',
    maintenance: 'Bi-monthly panel rinse; daily slurry feed ratio check on biogas plant.',
    envImpact: 'Offsets ~55 tonnes CO₂/year and supplies rich pathogen-free organic slurry fertilizer to farms.',
    spaces: [
      { name: '45 kWp Community Solar Array', size: '36m × 16m field', detail: 'Powers water pumps, streetlights, cold room & lab' },
      { name: '25 m³ Biogas Digester Domes', size: 'Twin 7m domes', detail: 'Converts livestock + kitchen organics to methane fuel & manure' },
    ],
  },
  agriculture: {
    subtitle: 'E. Sustainable Agriculture — Drip Irrigation & Farmer Training',
    engineering: 'Laser-levelled demonstration plots irrigated by solar DC pumps using treated STP water and rain harvesting.',
    materials: 'HDPE drip laterals, venturi fertigation manifold, poly-tunnel nursery & shared tool shed.',
    process: '1. Soil carbon testing -> 2. Drip line laying -> 3. Nursery & organic compost beds -> 4. Farmer workshops.',
    maintenance: 'Flush drip laterals every 15 days; maintain shared tiller & sprayer roster.',
    envImpact: 'Cuts agricultural freshwater consumption by 45–55% compared to flood irrigation.',
    spaces: [
      { name: 'Organic Demonstration Plots', size: '4.5 Hectare Zone', detail: 'Millets, pulses, vegetables & multi-tier orchards' },
      { name: 'Farmer Training & Tool Bank', size: '24ft × 18ft hall', detail: 'Soil testing workshops & shared farm implements' },
    ],
  },
}

const WALKTHROUGH_STOPS = [
  { id: 'ext', label: '1. Exterior & Courtyard', note: 'Shaded Italian-inspired veranda, cross-ventilation windows & rainwater downspout.', x: 20, y: 84 },
  { id: 'living', label: '2. Living Room (14′ × 12′)', note: 'Bright double-window family hall with solar DC fan & cross breeze.', x: 40, y: 58 },
  { id: 'kitchen', label: '3. Ventilated Kitchen (9′ × 8′)', note: 'Smokeless biogas/induction ready counter with greywater sink trap.', x: 74, y: 60 },
  { id: 'bed1', label: '4. Master Bedroom (12′ × 11′)', note: 'Quiet east-facing corner bedroom with insulated cool-roof ceiling.', x: 30, y: 28 },
  { id: 'bath', label: '5. Bath & WC + Utility (7′ × 5′)', note: 'Private hygienic sanitation connected directly to underground sewer.', x: 72, y: 26 },
] as const

interface SmartVillage3DProps {
  onAudit?: (msg: string) => void
}

export function SmartVillage3D({ onAudit }: SmartVillage3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null)
  const [cameraMode, setCameraMode] = useState<CameraViewMode>('orbit')
  const [nightMode, setNightMode] = useState(false)
  const [holoHud, setHoloHud] = useState(true)
  const [selected, setSelected] = useState<SelectableEntity>({
    id: 'HOUSE-01',
    name: 'Villa Home #01 (Ward A — North Avenue)',
    kind: 'house',
    ward: 'Ward A',
    coords: [-34, 0, -24],
    areaSqFt: 850,
    prelimCostINR: 480000,
    summary: 'Climate-adapted Indian-Italian villa residence on a 35ft × 30ft plot with solar roof & rainwater harvesting.',
  })
  const [walkStopIdx, setWalkStopIdx] = useState(0)
  const [tourPlaying, setTourPlaying] = useState(false)

  // Camera imperative bridge for buttons / WASD walk
  const cameraBridgeRef = useRef<{
    setView: (mode: CameraViewMode) => void
    reset: () => void
    focusPoint: (x: number, y: number, z: number) => void
    stepWalk: (forward: number, yawDelta: number) => void
  } | null>(null)

  const cameraModeRef = useRef(cameraMode)
  cameraModeRef.current = cameraMode
  const nightRef = useRef(nightMode)
  nightRef.current = nightMode
  const holoRef = useRef(holoHud)
  holoRef.current = holoHud

  // Animated interior tour auto-stepper when "Play Tour" is active on a house
  useEffect(() => {
    if (!tourPlaying || selected.kind !== 'house') return
    const timer = window.setInterval(() => {
      setWalkStopIdx((i) => {
        if (i + 1 >= WALKTHROUGH_STOPS.length) {
          setTourPlaying(false)
          return 0
        }
        return i + 1
      })
    }, 1700)
    return () => window.clearInterval(timer)
  }, [tourPlaying, selected.kind])

  // Keyboard WASD walk listener when in First-Person mode
  useEffect(() => {
    if (cameraMode !== 'walk') return
    const onKey = (e: KeyboardEvent) => {
      const b = cameraBridgeRef.current
      if (!b) return
      if (e.key === 'w' || e.key === 'ArrowUp') {
        e.preventDefault()
        b.stepWalk(2.2, 0)
      } else if (e.key === 's' || e.key === 'ArrowDown') {
        e.preventDefault()
        b.stepWalk(-2.2, 0)
      } else if (e.key === 'a' || e.key === 'ArrowLeft') {
        e.preventDefault()
        b.stepWalk(0, 0.14)
      } else if (e.key === 'd' || e.key === 'ArrowRight') {
        e.preventDefault()
        b.stepWalk(0, -0.14)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cameraMode])

  // Build & manage Three.js WebGL scene
  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const width = container.clientWidth || 900
    const height = container.clientHeight || 520

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#dbe8df')
    scene.fog = new THREE.FogExp2('#dbe8df', 0.0042)

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.5, 420)
    camera.position.set(66, 48, 72)

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.06
    controls.maxPolarAngle = Math.PI * 0.475
    controls.minDistance = 12
    controls.maxDistance = 155
    controls.target.set(0, 0, 0)

    // Lighting rig (updated dynamically on Day/Night toggle)
    const hemiLight = new THREE.HemisphereLight('#f4fbff', '#587054', 1.05)
    scene.add(hemiLight)

    const sunLight = new THREE.DirectionalLight('#fff2da', 1.75)
    sunLight.position.set(55, 72, 42)
    sunLight.castShadow = true
    sunLight.shadow.mapSize.set(1024, 1024)
    sunLight.shadow.camera.near = 10
    sunLight.shadow.camera.far = 220
    const d = 88
    sunLight.shadow.camera.left = -d
    sunLight.shadow.camera.right = d
    sunLight.shadow.camera.top = d
    sunLight.shadow.camera.bottom = -d
    scene.add(sunLight)

    // Holographic group (grid, utility rings, arcs)
    const holoGroup = new THREE.Group()
    scene.add(holoGroup)

    const holoGrid = new THREE.GridHelper(172, 24, '#38d2ff', '#1c7e9c')
    holoGrid.position.y = 0.14
    ;(holoGrid.material as THREE.Material).transparent = true
    ;(holoGrid.material as THREE.Material).opacity = 0.28
    holoGroup.add(holoGrid)

    // Clickable registry
    const pickables: THREE.Object3D[] = []
    const entityByMesh = new Map<THREE.Object3D, SelectableEntity>()
    const registerPickable = (mesh: THREE.Object3D, info: SelectableEntity) => {
      mesh.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          pickables.push(child)
          entityByMesh.set(child, info)
        }
      })
    }

    // 1. Ground Base Terrain
    const groundMat = new THREE.MeshStandardMaterial({ color: '#90ad7d', roughness: 0.92 })
    const ground = new THREE.Mesh(new THREE.BoxGeometry(176, 2.2, 168), groundMat)
    ground.position.y = -1.1
    ground.receiveShadow = true
    scene.add(ground)

    // Side earth apron
    const earthRim = new THREE.Mesh(
      new THREE.BoxGeometry(176.4, 1.5, 168.4),
      new THREE.MeshStandardMaterial({ color: '#5b5145', roughness: 0.95 }),
    )
    earthRim.position.y = -1.8
    scene.add(earthRim)

    // 2. Coherent Road Network (Main Boulevard + Cross Streets)
    const roadMat = new THREE.MeshStandardMaterial({ color: '#454d54', roughness: 0.85 })
    const walkwayMat = new THREE.MeshStandardMaterial({ color: '#c8bfb0', roughness: 0.9 })
    const makeRoad = (x: number, z: number, w: number, l: number, name: string) => {
      const road = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, l), roadMat)
      road.position.set(x, 0.07, z)
      road.receiveShadow = true
      scene.add(road)
      registerPickable(road, {
        id: `ROAD-${name}`,
        name: `Road Network (${name})`,
        kind: 'road',
        coords: [x, 0, z],
        prelimCostINR: 3800000,
        summary: 'Paved village boulevard with rainwater percolation curbs, solar LEDs & underground conduit.',
      })
    }
    // Central North-South Main Entrance Boulevard & East-West Axis
    makeRoad(0, 0, 7.2, 146, 'Main Boulevard')
    makeRoad(0, 0, 152, 6.2, 'Central Civic Avenue')
    // Residential ward lanes
    makeRoad(-39, -32, 66, 3.6, 'North-West Ward Lane')
    makeRoad(39, -32, 66, 3.6, 'North-East Ward Lane')
    makeRoad(-39, 32, 66, 3.6, 'South-West Ward Lane')
    makeRoad(39, 32, 66, 3.6, 'South-East Ward Lane')

    // Pedestrian plaza around center civic intersection
    const plaza = new THREE.Mesh(new THREE.BoxGeometry(24, 0.16, 22), walkwayMat)
    plaza.position.set(0, 0.08, 0)
    plaza.receiveShadow = true
    scene.add(plaza)

    // Glowing Streetlights along main avenues (tracked for Night Mode glow)
    const lampMat = new THREE.MeshStandardMaterial({
      color: '#ffd98a',
      emissive: '#ffb830',
      emissiveIntensity: 0.2,
    })
    const poleMat = new THREE.MeshStandardMaterial({ color: '#333b42', metalness: 0.4, roughness: 0.5 })
    for (let z = -60; z <= 60; z += 20) {
      for (const sx of [-4.5, 4.5]) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 4.2, 6), poleMat)
        pole.position.set(sx, 2.1, z)
        scene.add(pole)
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), lampMat)
        bulb.position.set(sx, 4.3, z)
        scene.add(bulb)
      }
    }

    // 3. Shared materials for the 80 Italian-Villa-inspired Houses
    const wallMat = new THREE.MeshStandardMaterial({ color: '#f3ead8', roughness: 0.78 })
    const trimMat = new THREE.MeshStandardMaterial({ color: '#d7c5a9', roughness: 0.8 })
    const roofMat = new THREE.MeshStandardMaterial({ color: '#b45c3c', roughness: 0.7 })
    const solarMat = new THREE.MeshStandardMaterial({ color: '#1b3e68', metalness: 0.55, roughness: 0.28 })
    const windowMat = new THREE.MeshStandardMaterial({
      color: '#88bed9',
      emissive: '#ffcf70',
      emissiveIntensity: 0.05,
      roughness: 0.2,
    })

    // Helper: creates an Italian-villa inspired house group
    const buildHouse = (idx: number, x: number, z: number, rotY: number, ward: string) => {
      const grp = new THREE.Group()
      grp.position.set(x, 0, z)
      grp.rotation.y = rotY

      // Lawn apron
      const plot = new THREE.Mesh(
        new THREE.BoxGeometry(8.2, 0.1, 7.2),
        new THREE.MeshStandardMaterial({ color: '#7ea16a', roughness: 0.92 }),
      )
      plot.position.y = 0.05
      plot.receiveShadow = true
      grp.add(plot)

      // Main villa body
      const body = new THREE.Mesh(new THREE.BoxGeometry(5.8, 2.7, 4.6), wallMat)
      body.position.set(0, 1.4, -0.3)
      body.castShadow = true
      body.receiveShadow = true
      grp.add(body)

      // Front shaded veranda porch
      const porch = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.3, 1.5), trimMat)
      porch.position.set(0, 0.2, 2.5)
      grp.add(porch)
      const porchRoof = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.22, 1.6), roofMat)
      porchRoof.position.set(0, 2.2, 2.45)
      grp.add(porchRoof)

      // Pitched terracotta hip/gable roof
      const roof = new THREE.Mesh(new THREE.ConeGeometry(4.3, 1.6, 4), roofMat)
      roof.position.set(0, 3.5, -0.3)
      roof.rotation.y = Math.PI / 4
      roof.castShadow = true
      grp.add(roof)

      // Rooftop Solar PV Panel
      const pv = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.08, 1.2), solarMat)
      pv.position.set(0.55, 3.65, 0.25)
      pv.rotation.x = 0.28
      grp.add(pv)

      // Warm window Strip
      const win = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.85, 0.1), windowMat)
      win.position.set(-1.3, 1.5, 2.02)
      grp.add(win)
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.65, 0.1), roofMat)
      door.position.set(0.55, 1.1, 2.02)
      grp.add(door)

      scene.add(grp)
      registerPickable(grp, {
        id: `HOUSE-${String(idx).padStart(2, '0')}`,
        name: `Villa Home #${String(idx).padStart(2, '0')} (${ward})`,
        kind: 'house',
        ward,
        coords: [x, 0, z],
        areaSqFt: 850 + (idx % 3) * 50,
        prelimCostINR: 480000 + (idx % 3) * 28000,
        summary: 'Vernacular Italian-villa-inspired Indian home with veranda, living hall, 2 bedrooms, kitchen, toilet, rainwater & solar.',
      })
    }

    // Place EXACTLY 80 coherent houses across 4 planned Wards (20 per Ward = 4 quads × 2 rows × 10? Wait: 4 wards × 20 homes each = 80!)
    // Ward geometry: 4 quadrants. Let's lay 2 rows of 10 or 4 rows of 5 per quadrant!
    // Quadrants: NW (x: -66..-14, z: -56..-12), SW (x: -66..-14, z: 12..56) — actually let's place civic hubs cleanly around central corridor & outer farms!
    // Quadrants for 80 homes (each ward 4 columns × 5 rows = 20 homes):
    const wards: { name: string; xs: number[]; zs: number[]; rot: number }[] = [
      { name: 'Ward A (North-West)', xs: [-64, -52, -40, -28, -16], zs: [-52, -42, -23, -13], rot: 0 },
      { name: 'Ward B (South-West)', xs: [-64, -52, -40, -28, -16], zs: [13, 23, 42, 52], rot: Math.PI },
      { name: 'Ward C (North-East)', xs: [16, 28, 40, 52, 64], zs: [-52, -42, -23, -13], rot: 0 },
      { name: 'Ward D (South-East · Inner)', xs: [16, 28, 40, 52, 64], zs: [13, 23, 42, 52], rot: Math.PI },
    ]
    let houseCounter = 1
    wards.forEach((w) => {
      w.zs.forEach((zPos, rIdx) => {
        w.xs.forEach((xPos) => {
          buildHouse(houseCounter++, xPos, zPos, rIdx % 2 === 0 ? 0 : Math.PI, w.name)
        })
      })
    })

    // 4. Civic & Institutional Complexes along Scenic Outer Ring & Civic Core
    const makeComplex = (
      id: string,
      name: string,
      kind: Exclude<SelectedEntityKind, 'house'>,
      x: number,
      z: number,
      w: number,
      h: number,
      dLen: number,
      color: string,
      accent: string,
      cost: number,
      summary: string,
    ) => {
      const grp = new THREE.Group()
      grp.position.set(x, 0, z)
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, dLen),
        new THREE.MeshStandardMaterial({ color, roughness: 0.72 }),
      )
      base.position.y = h / 2
      base.castShadow = true
      base.receiveShadow = true
      grp.add(base)

      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.8, 0.45, dLen + 0.8),
        new THREE.MeshStandardMaterial({ color: accent, roughness: 0.6 }),
      )
      cap.position.y = h + 0.22
      cap.castShadow = true
      grp.add(cap)

      // Rooftop solar strips
      const pv = new THREE.Mesh(new THREE.BoxGeometry(w * 0.6, 0.12, dLen * 0.4), solarMat)
      pv.position.y = h + 0.55
      grp.add(pv)

      scene.add(grp)
      registerPickable(grp, { id, name, kind, coords: [x, 0, z], prelimCostINR: cost, summary })
    }

    // Smart School (North Central Campus)
    makeComplex(
      'SCHOOL-01',
      'Smart School, AI Lab & Digital Library',
      'school',
      -18,
      -69,
      20,
      4.4,
      10,
      '#f5efe0',
      '#c58e2a',
      4400000,
      '6-room smart campus with AI computer lab, science laboratory, library & solar backup.',
    )

    // Healthcare Complex (North East Civic Strip)
    makeComplex(
      'HEALTH-01',
      'Primary Healthcare & Anganwadi Complex',
      'health',
      18,
      -69,
      16,
      3.8,
      9.5,
      '#eef7f3',
      '#247a54',
      3100000,
      'Doctor OPD, nursing station, ASHA outreach, Anganwadi wing, maternal care & cold-chain pharmacy.',
    )

    // Village Auditorium (Central West Civic Edge)
    makeComplex(
      'AUD-01',
      'Village Auditorium & Gram Sabha Hall',
      'auditorium',
      0,
      -69,
      13,
      5.2,
      11,
      '#e9e2d2',
      '#6e2c2c',
      3600000,
      '220-seat acoustic civic auditorium with central stage, dais, screen & Gram Sabha transparency hub.',
    )

    // Retail & Agri Market (South Central Entrance)
    makeComplex(
      'MKT-01',
      'Retail Haat & Cold-Storage Marketplace',
      'market',
      -18,
      68,
      18,
      3.4,
      9,
      '#f3e5cf',
      '#c96a22',
      2250000,
      '12 SHG & farmer stalls paired with a solar-assisted micro cold-storage chamber.',
    )

    // Sports Complex (South-East Zone: Football + Track + Volleyball)
    const sportsGrp = new THREE.Group()
    sportsGrp.position.set(22, 0, 68)
    const track = new THREE.Mesh(
      new THREE.BoxGeometry(28, 0.14, 15),
      new THREE.MeshStandardMaterial({ color: '#b55b42', roughness: 0.9 }),
    )
    track.position.y = 0.08
    sportsGrp.add(track)
    const pitch = new THREE.Mesh(
      new THREE.BoxGeometry(21, 0.18, 10),
      new THREE.MeshStandardMaterial({ color: '#2f8a4b', roughness: 0.85 }),
    )
    pitch.position.y = 0.1
    sportsGrp.add(pitch)
    scene.add(sportsGrp)
    registerPickable(sportsGrp, {
      id: 'SPORTS-01',
      name: 'Sports Complex (Football, Cricket, Volleyball, Track)',
      kind: 'sports',
      coords: [22, 0, 68],
      prelimCostINR: 1650000,
      summary: 'Levelled football turf, cricket pitch, volleyball court, 250m running track & children’s play park.',
    })

    // 5. Water Pond + Overhead Tank (West Sanctuary)
    const waterGrp = new THREE.Group()
    waterGrp.position.set(-76, 0, 0)
    const pondMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(9.5, 9.5, 0.25, 24),
      new THREE.MeshStandardMaterial({ color: '#2d82b5', roughness: 0.15, metalness: 0.25 }),
    )
    pondMesh.position.y = 0.12
    waterGrp.add(pondMesh)
    const tankTower = new THREE.Mesh(
      new THREE.CylinderGeometry(2.6, 3.0, 9.5, 12),
      new THREE.MeshStandardMaterial({ color: '#dfe8ed', roughness: 0.6 }),
    )
    tankTower.position.set(0, 4.8, -13)
    tankTower.castShadow = true
    waterGrp.add(tankTower)
    scene.add(waterGrp)
    registerPickable(waterGrp, {
      id: 'WATER-01',
      name: 'Water Treatment Tank, Pond & Aquifer Recharge',
      kind: 'water',
      coords: [-76, 0, 0],
      prelimCostINR: 2150000,
      summary: '50 KL overhead reservoir, sand filtration unit, stone-lined village pond & stormwater recharge wells.',
    })

    // 6. Solar Microgrid & Biogas Plant (East Clean-Energy Park)
    const energyGrp = new THREE.Group()
    energyGrp.position.set(76, 0, -14)
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 2; col++) {
        const panel = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.14, 2.8), solarMat)
        panel.position.set(col * 6.5 - 3, 1.3, row * 4.5 - 4)
        panel.rotation.x = 0.35
        panel.castShadow = true
        energyGrp.add(panel)
      }
    }
    const biogasDome = new THREE.Mesh(
      new THREE.SphereGeometry(3.2, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: '#4c7056', roughness: 0.7 }),
    )
    biogasDome.position.set(0, 0.1, 13)
    biogasDome.castShadow = true
    energyGrp.add(biogasDome)
    scene.add(energyGrp)
    registerPickable(energyGrp, {
      id: 'ENERGY-01',
      name: '45 kWp Solar Microgrid & Biogas Plant',
      kind: 'energy',
      coords: [76, 0, -14],
      prelimCostINR: 3200000,
      summary: 'Bifacial community solar array + 25 m³ organic biogas digester powering clean pumps & kitchens.',
    })

    // 7. Drainage & STP (South-West Eco Treatment)
    const stpGrp = new THREE.Group()
    stpGrp.position.set(-54, 0, 68)
    const reedBed = new THREE.Mesh(
      new THREE.BoxGeometry(16, 0.45, 9),
      new THREE.MeshStandardMaterial({ color: '#4d8a5e', roughness: 0.8 }),
    )
    reedBed.position.y = 0.25
    stpGrp.add(reedBed)
    const wasteShed = new THREE.Mesh(
      new THREE.BoxGeometry(8, 2.6, 6),
      new THREE.MeshStandardMaterial({ color: '#848f87', roughness: 0.8 }),
    )
    wasteShed.position.set(14, 1.3, 0)
    stpGrp.add(wasteShed)
    scene.add(stpGrp)
    registerPickable(stpGrp, {
      id: 'DRAIN-01',
      name: 'Underground Drainage, Reed-Bed STP & Waste Shed',
      kind: 'drainage',
      coords: [-54, 0, 68],
      prelimCostINR: 2450000,
      summary: 'Covered storm drains, house greywater traps, biological wetland STP & composting facility.',
    })

    // 8. Agriculture & Solar Irrigation Belt (East Farmland Zone)
    const agriGrp = new THREE.Group()
    agriGrp.position.set(76, 0, 26)
    const field1 = new THREE.Mesh(
      new THREE.BoxGeometry(16, 0.16, 26),
      new THREE.MeshStandardMaterial({ color: '#6b9e4b', roughness: 0.9 }),
    )
    field1.position.y = 0.1
    agriGrp.add(field1)
    const trainHall = new THREE.Mesh(
      new THREE.BoxGeometry(9, 2.8, 6.5),
      new THREE.MeshStandardMaterial({ color: '#ece3cf', roughness: 0.75 }),
    )
    trainHall.position.set(0, 1.4, -17)
    trainHall.castShadow = true
    agriGrp.add(trainHall)
    scene.add(agriGrp)
    registerPickable(agriGrp, {
      id: 'AGRI-01',
      name: 'Solar Drip Farms & Farmer Training Centre',
      kind: 'agriculture',
      coords: [76, 0, 26],
      prelimCostINR: 1850000,
      summary: 'Water-efficient organic demo fields, shared farm equipment pool & farmer training facility.',
    })

    // 9. Native Trees across Avenues & Parks
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#5f4733', roughness: 0.9 })
    const leafMat = new THREE.MeshStandardMaterial({ color: '#396e3b', roughness: 0.85 })
    for (let i = -65; i <= 65; i += 16) {
      for (const tx of [-8.2, 8.2]) {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 2.0, 6), trunkMat)
        trunk.position.set(tx, 1, i + 4)
        scene.add(trunk)
        const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(1.5, 0), leafMat)
        crown.position.set(tx, 2.8, i + 4)
        crown.castShadow = true
        scene.add(crown)
      }
    }

    // Raycaster for clicking any building / system
    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()
    let downPos = { x: 0, y: 0 }

    const onPointerDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY }
    }
    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y)
      if (dist > 6) return
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointer, camera)
      const hits = raycaster.intersectObjects(pickables, false)
      if (hits.length > 0) {
        const match = entityByMesh.get(hits[0].object)
        if (match) {
          setSelected(match)
          setWalkStopIdx(0)
          setTourPlaying(false)
          onAudit?.(`Inspected 3D model entity: ${match.name}`)
        }
      }
    }
    renderer.domElement.addEventListener('pointerdown', onPointerDown)
    renderer.domElement.addEventListener('pointerup', onPointerUp)

    // Smooth camera preset animations
    let camAnim: {
      active: boolean
      toPos: THREE.Vector3
      toTarget: THREE.Vector3
    } = {
      active: false,
      toPos: new THREE.Vector3(66, 48, 72),
      toTarget: new THREE.Vector3(0, 0, 0),
    }

    let walkYaw = 0 // Walk facing north (-Z) along boulevard
    cameraBridgeRef.current = {
      setView(mode) {
        if (mode === 'aerial') {
          camAnim = { active: true, toPos: new THREE.Vector3(0, 122, 24), toTarget: new THREE.Vector3(0, 0, 0) }
        } else if (mode === 'street') {
          camAnim = { active: true, toPos: new THREE.Vector3(0, 6.2, 58), toTarget: new THREE.Vector3(0, 2.2, -12) }
        } else if (mode === 'walk') {
          walkYaw = 0
          camAnim = { active: true, toPos: new THREE.Vector3(0, 2.4, 52), toTarget: new THREE.Vector3(0, 2.1, 36) }
        } else {
          camAnim = { active: true, toPos: new THREE.Vector3(66, 48, 72), toTarget: new THREE.Vector3(0, 0, 0) }
        }
      },
      reset() {
        camAnim = { active: true, toPos: new THREE.Vector3(66, 48, 72), toTarget: new THREE.Vector3(0, 0, 0) }
      },
      focusPoint(x, _y, z) {
        camAnim = {
          active: true,
          toPos: new THREE.Vector3(x + 15, 11, z + 16),
          toTarget: new THREE.Vector3(x, 1.5, z),
        }
      },
      stepWalk(forward, yawDelta) {
        camAnim.active = false
        walkYaw += yawDelta
        const dx = -Math.sin(walkYaw) * forward
        const dz = -Math.cos(walkYaw) * forward
        camera.position.x = Math.max(-75, Math.min(75, camera.position.x + dx))
        camera.position.z = Math.max(-75, Math.min(75, camera.position.z + dz))
        camera.position.y = 2.35
        controls.target.set(
          camera.position.x - Math.sin(walkYaw) * 14,
          2.05,
          camera.position.z - Math.cos(walkYaw) * 14,
        )
      },
    }

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth || 900
      const h = container.clientHeight || 520
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    const animate = () => {
      rafId = requestAnimationFrame(animate)

      // Update Day / Night atmosphere smoothly
      const isNight = nightRef.current
      const targetBg = isNight ? '#0a1219' : '#dbe8df'
      ;(scene.background as THREE.Color).lerp(new THREE.Color(targetBg), 0.08)
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(new THREE.Color(targetBg), 0.08)
      }
      sunLight.intensity = THREE.MathUtils.lerp(sunLight.intensity, isNight ? 0.35 : 1.75, 0.08)
      hemiLight.intensity = THREE.MathUtils.lerp(hemiLight.intensity, isNight ? 0.38 : 1.05, 0.08)
      lampMat.emissiveIntensity = THREE.MathUtils.lerp(lampMat.emissiveIntensity, isNight ? 2.4 : 0.15, 0.08)
      windowMat.emissiveIntensity = THREE.MathUtils.lerp(windowMat.emissiveIntensity, isNight ? 1.45 : 0.05, 0.08)

      // Holographic HUD visibility
      holoGroup.visible = holoRef.current

      if (camAnim.active) {
        camera.position.lerp(camAnim.toPos, 0.08)
        controls.target.lerp(camAnim.toTarget, 0.08)
        if (camera.position.distanceTo(camAnim.toPos) < 0.35) {
          camAnim.active = false
        }
      }

      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      renderer.domElement.removeEventListener('pointerdown', onPointerDown)
      renderer.domElement.removeEventListener('pointerup', onPointerUp)
      controls.dispose()
      renderer.dispose()
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh
          m.geometry.dispose()
          if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose())
          else m.material.dispose()
        }
      })
    }
  }, [onAudit])

  const activeInfraSpec = useMemo(() => {
    if (selected.kind === 'house') return null
    return INFRA_SPECS[selected.kind]
  }, [selected.kind])

  const activeStop = WALKTHROUGH_STOPS[walkStopIdx]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-3)' }}>
      {/* Module 3 Top Control Bar */}
      <section className="card card-tight" aria-label="3D Smart Village Controls">
        <div className="mac-chrome-bar is-inset" aria-hidden="true">
          <span className="mac-chrome-left">
            <span className="mac-dots">
              <span className="mac-dot mac-dot-close" />
              <span className="mac-dot mac-dot-min" />
              <span className="mac-dot mac-dot-max" />
            </span>
            <span className="mac-title">threejs.webgl / 80-house-smart-village-masterplan</span>
          </span>
          <span className="mac-status">
            {holoHud ? 'Holo HUD Active' : 'Studio Lit'} · {nightMode ? 'Night' : 'Daylight'}
          </span>
        </div>

        <div className="section-header" style={{ marginBottom: 10 }}>
          <div>
            <div className="section-eyebrow">
              <Icon name="cube" size={14} /> MODULE 03 · INTERACTIVE 3D SMART VILLAGE (80 HOUSES + CIVIC HUBS)
            </div>
            <h1 className="section-title" style={{ marginBottom: 2 }}>
              80-House Three.js Architectural Masterplan &amp; Holographic HUD
            </h1>
            <p className="field-hint" style={{ margin: 0 }}>
              Drag to orbit 360° · Scroll to zoom · Click any of the 80 Italian-Indian homes, school, health complex, auditorium, sports ground, or utilities.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            <button
              type="button"
              className={`tab-pill ${holoHud ? 'active' : ''}`}
              onClick={() => setHoloHud((v) => !v)}
            >
              Holo HUD {holoHud ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              className={`tab-pill ${nightMode ? 'active' : ''}`}
              onClick={() => setNightMode((v) => !v)}
            >
              <Icon name={nightMode ? 'moon' : 'sun'} size={13} /> {nightMode ? 'Night Mode' : 'Daylight'}
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          {(
            [
              ['orbit', '360° Orbit'],
              ['aerial', 'Aerial View'],
              ['street', 'Street-Level'],
              ['walk', 'First-Person Walk (WASD)'],
            ] as [CameraViewMode, string][]
          ).map(([m, lbl]) => (
            <button
              key={m}
              type="button"
              className={`btn btn-sm ${cameraMode === m ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => {
                setCameraMode(m)
                cameraBridgeRef.current?.setView(m)
              }}
            >
              {lbl}
            </button>
          ))}
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={() => {
              setCameraMode('orbit')
              cameraBridgeRef.current?.reset()
            }}
          >
            <Icon name="rotate" size={13} /> Reset Camera
          </button>

          {cameraMode === 'walk' && (
            <div style={{ display: 'inline-flex', gap: 4, marginLeft: 'auto' }}>
              <button type="button" className="btn btn-sm btn-cta" onClick={() => cameraBridgeRef.current?.stepWalk(3, 0)}>Step Forward</button>
              <button type="button" className="btn btn-sm btn-secondary" onClick={() => cameraBridgeRef.current?.stepWalk(0, 0.25)}>Turn Left</button>
              <button type="button" className="btn btn-sm btn-secondary" onClick={() => cameraBridgeRef.current?.stepWalk(0, -0.25)}>Turn Right</button>
            </div>
          )}
        </div>
      </section>

      {/* Main 3D WebGL Canvas + Holographic Inspector Split */}
      <div className="s3d-split">
        <div className={`s3d-viewport ${holoHud ? 'has-holo' : ''}`}>
          <div ref={mountRef} className="s3d-canvas-host" aria-label="Interactive Three.js 3D Village Viewport" />

          {holoHud && (
            <div className="s3d-holo-overlay" aria-hidden="true">
              <div className="s3d-holo-badge">
                <span className="s3d-holo-dot" />
                <span>HOLO TELEMETRY · 80 PLOTS · 10 CIVIC ASSETS</span>
              </div>
              <div className="s3d-holo-metrics">
                <span>45 kWp SOLAR</span>
                <span>50 KL WATER</span>
                <span>25 m³ BIOGAS</span>
              </div>
            </div>
          )}
        </div>

        {/* Click-to-Explore Holographic Inspector Panel */}
        <aside className={`s3d-inspector ${holoHud ? 'is-holo' : ''}`} aria-label="Selected Building Architectural Panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span className="badge badge-approved">{selected.id}</span>
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              style={{ minHeight: 28, fontSize: '0.73rem' }}
              onClick={() => cameraBridgeRef.current?.focusPoint(...selected.coords)}
            >
              Fly Camera Here
            </button>
          </div>
          <h2 style={{ margin: '6px 0 4px', fontSize: '1.12rem' }}>{selected.name}</h2>
          <p className="field-hint" style={{ margin: '0 0 10px', lineHeight: 1.5 }}>{selected.summary}</p>

          <div className="s3d-cost-strip">
            <span>Preliminary Estimate (Adjustable)</span>
            <strong>{formatINR(selected.prelimCostINR)}</strong>
          </div>

          {/* 80-HOUSE ARCHITECTURAL FLOOR PLAN + ANIMATED INTERIOR WALKTHROUGH */}
          {selected.kind === 'house' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <strong style={{ fontSize: '0.84rem' }}>Interactive Interior Walkthrough</strong>
                <button
                  type="button"
                  className="btn btn-sm btn-cta"
                  style={{ minHeight: 28, fontSize: '0.74rem' }}
                  onClick={() => {
                    setWalkStopIdx(0)
                    setTourPlaying((p) => !p)
                    cameraBridgeRef.current?.focusPoint(...selected.coords)
                  }}
                >
                  {tourPlaying ? 'Pause Tour' : 'Play Interior Tour'}
                </button>
              </div>

              {/* Animated SVG Architectural Floor Plan */}
              <svg viewBox="0 0 260 155" width="100%" className="s3d-floorplan" role="img" aria-label="Villa house 2D floor plan with room dimensions">
                <rect x="6" y="6" width="248" height="143" rx="6" fill="#0f1d24" stroke="#45b8ff" strokeWidth="1.4" />
                {/* Master Bedroom */}
                <rect x="14" y="14" width="96" height="58" fill="#172d38" stroke="#3997cc" />
                <text x="62" y="40" textAnchor="middle" fill="#e6f5fc" fontSize="8.5" fontWeight="600">Master Bed</text>
                <text x="62" y="53" textAnchor="middle" fill="#8bc9eb" fontSize="7.5">12′ × 11′</text>
                {/* Second Bedroom */}
                <rect x="114" y="14" width="76" height="58" fill="#172d38" stroke="#3997cc" />
                <text x="152" y="40" textAnchor="middle" fill="#e6f5fc" fontSize="8.5" fontWeight="600">Bedroom 2</text>
                <text x="152" y="53" textAnchor="middle" fill="#8bc9eb" fontSize="7.5">11′ × 10′</text>
                {/* Bath & WC */}
                <rect x="194" y="14" width="52" height="58" fill="#14362f" stroke="#27c278" />
                <text x="220" y="40" textAnchor="middle" fill="#daf7e8" fontSize="8" fontWeight="600">Bath/WC</text>
                <text x="220" y="52" textAnchor="middle" fill="#84e4b5" fontSize="7">7′ × 5′</text>
                {/* Living Room */}
                <rect x="14" y="76" width="142" height="44" fill="#18323e" stroke="#45b8ff" />
                <text x="85" y="96" textAnchor="middle" fill="#e6f5fc" fontSize="8.5" fontWeight="600">Living &amp; Dining Hall</text>
                <text x="85" y="109" textAnchor="middle" fill="#8bc9eb" fontSize="7.5">14′ × 12′ · Cross breeze</text>
                {/* Kitchen */}
                <rect x="160" y="76" width="86" height="44" fill="#2a281d" stroke="#d99a3b" />
                <text x="203" y="96" textAnchor="middle" fill="#fff2d6" fontSize="8.5" fontWeight="600">Kitchen</text>
                <text x="203" y="109" textAnchor="middle" fill="#f3c677" fontSize="7.5">9′ × 8′ + Biogas</text>
                {/* Veranda */}
                <rect x="14" y="124" width="232" height="18" fill="#1b3a2e" stroke="#27c278" />
                <text x="130" y="136" textAnchor="middle" fill="#b7f5d6" fontSize="8">
                  Shaded Entrance Veranda (12′ × 6′) · Rainwater Pipe &amp; Sewer Hookup
                </text>
                {/* Animated Visitor Cursor */}
                <circle
                  cx={activeStop.x * 2.5}
                  cy={activeStop.y * 1.45}
                  r="7"
                  fill="#45b8ff"
                  opacity="0.9"
                  style={{ transition: 'cx 0.6s ease, cy 0.6s ease' }}
                />
              </svg>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {WALKTHROUGH_STOPS.map((st, idx) => (
                  <button
                    key={st.id}
                    type="button"
                    className={`tab-pill ${walkStopIdx === idx ? 'active' : ''}`}
                    style={{ minHeight: 26, fontSize: '0.7rem', paddingInline: 8 }}
                    onClick={() => {
                      setTourPlaying(false)
                      setWalkStopIdx(idx)
                    }}
                  >
                    {st.label.split('.')[0]}
                  </button>
                ))}
              </div>
              <div className="consti-scene-note">
                <strong>{activeStop.label}:</strong> {activeStop.note}
              </div>

              <div className="s3d-spec-grid">
                <div><strong>Structural Concept:</strong> RCC plinth + compressed earth/fly-ash thermal masonry + terracotta hip roof</div>
                <div><strong>6 Construction Stages:</strong> Excavation → Plinth → Walls → Roof &amp; Solar → Plumbing/STP → Paint</div>
                <div><strong>Utilities &amp; Water:</strong> 540 L/day piped water · 2.2 kW solar-hybrid supply · Rainwater barrel</div>
                <div><strong>Maintenance:</strong> Annual rainwater gutter clean &amp; exterior lime-wash every 3 yrs</div>
              </div>
            </div>
          )}

          {/* SCHOOL / HEALTH / AUDITORIUM / SPORTS / MARKET / 5 INFRA SYSTEMS PANEL */}
          {activeInfraSpec && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="consti-ref-label">{activeInfraSpec.subtitle}</div>
              <div className="s3d-spec-grid">
                <div><strong>Engineering Concept:</strong> {activeInfraSpec.engineering}</div>
                <div><strong>Materials:</strong> {activeInfraSpec.materials}</div>
                <div><strong>Process:</strong> {activeInfraSpec.process}</div>
                <div><strong>Maintenance:</strong> {activeInfraSpec.maintenance}</div>
                <div><strong>Environmental Impact:</strong> {activeInfraSpec.envImpact}</div>
              </div>

              {selected.kind === 'auditorium' && (
                <div className="callout callout-blue" style={{ padding: '10px 12px', fontSize: '0.78rem' }}>
                  <Icon name="info" size={16} />
                  <div>
                    <strong>Statutory Governance Clarification:</strong> This auditorium serves visual Gram Sabha reviews,
                    budget briefings &amp; social audits—supporting, never replacing, statutory Gram Panchayat authority under law.
                  </div>
                </div>
              )}

              <div style={{ display: 'grid', gap: 6 }}>
                <strong style={{ fontSize: '0.8rem' }}>Spaces &amp; Blueprint Zones</strong>
                {activeInfraSpec.spaces.map((sp) => (
                  <div key={sp.name} className="s3d-space-chip">
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6 }}>
                      <strong>{sp.name}</strong>
                      <span className="mono">{sp.size}</span>
                    </div>
                    <span>{sp.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Quick Facility & Infrastructure Teleport Strip */}
      <section className="card card-tight" aria-label="Quick Jump to Buildings and Infrastructure">
        <div className="section-eyebrow" style={{ marginBottom: 8 }}>
          Click to Focus Building or Infrastructure Blueprint
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {(
            [
              { id: 'HOUSE-01', label: 'Villa House #01 (80-Home Model)', kind: 'house', coords: [-64, 0, -52], cost: 480000, summary: 'Italian-Indian climate-adapted villa home.' },
              { id: 'SCHOOL-01', label: 'Smart School & AI Lab', kind: 'school', coords: [-18, 0, -69], cost: 4400000, summary: 'Smart classrooms, AI lab, science lab & library.' },
              { id: 'HEALTH-01', label: 'Healthcare & Anganwadi', kind: 'health', coords: [18, 0, -69], cost: 3100000, summary: 'Doctor OPD, nursing, ASHA & maternal wing.' },
              { id: 'AUD-01', label: 'Village Auditorium', kind: 'auditorium', coords: [0, 0, -69], cost: 3600000, summary: '220-seat civic hall for Gram Sabha & social audits.' },
              { id: 'SPORTS-01', label: 'Sports Complex', kind: 'sports', coords: [22, 0, 68], cost: 1650000, summary: 'Football, cricket, volleyball & running track.' },
              { id: 'MKT-01', label: 'Retail & Cold Market', kind: 'market', coords: [-18, 0, 68], cost: 2250000, summary: '12 retail kiosks & micro cold storage.' },
              { id: 'ROAD-Main Boulevard', label: 'A. Road Network', kind: 'road', coords: [0, 0, 0], cost: 3800000, summary: 'Paved boulevard, ward lanes, LED lighting & drains.' },
              { id: 'WATER-01', label: 'B. Water Management', kind: 'water', coords: [-76, 0, 0], cost: 2150000, summary: '50 KL tank, treatment, pond & aquifer recharge.' },
              { id: 'DRAIN-01', label: 'C. Drainage & STP', kind: 'drainage', coords: [-54, 0, 68], cost: 2450000, summary: 'Underground wastewater grid & reed-bed STP.' },
              { id: 'ENERGY-01', label: 'D. Solar & Biogas', kind: 'energy', coords: [76, 0, -14], cost: 3200000, summary: '45 kWp solar array + 25 m³ biogas digester.' },
              { id: 'AGRI-01', label: 'E. Agriculture Hub', kind: 'agriculture', coords: [76, 0, 26], cost: 1850000, summary: 'Drip irrigation, organic plots & farmer training.' },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              className={`tab-pill ${selected.id === btn.id ? 'active' : ''}`}
              onClick={() => {
                setSelected({
                  id: btn.id,
                  name: btn.label,
                  kind: btn.kind,
                  coords: [...btn.coords],
                  prelimCostINR: btn.cost,
                  summary: btn.summary,
                })
                setWalkStopIdx(0)
                setTourPlaying(false)
                cameraBridgeRef.current?.focusPoint(btn.coords[0], btn.coords[1], btn.coords[2])
              }}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
