# Village SIP System — Interactive Web Prototype

## Included
- Responsive multi-module dashboard
- Black Matrix SIP calculator with editable monthly contribution, duration and assumed return
- India and global educational market profiles
- Village development pillars and phased roadmap
- Interactive Three.js village masterplan with orbit, zoom, aerial view and clickable conceptual buildings
- People/programmes module with add-demo-programme interaction
- Governance checklist
- Integration/security concept page

## Run locally
This project uses ES modules and imports Three.js from jsDelivr, so run it from a local web server (not by double-clicking `index.html`).

### Option A: Python
```bash
cd village_sip_system
python -m http.server 8000
```
Open http://localhost:8000

### Option B: Node
```bash
npx serve .
```

Internet access is required to load Three.js and Google Fonts from their CDNs.

## Prototype limitations
- No user accounts, database, OAuth connections, live market feeds, payment processing or investment execution.
- Market cards are educational examples, not recommendations or live quotes.
- SIP output is a simplified illustration. It excludes tax, fees, inflation and market volatility.
- The 3D village is a conceptual layout with representative buildings, not a surveyed site or construction-ready engineering model.
- Building cost estimates are intentionally not fabricated. Add local land, labour, material, design and statutory inputs before generating estimates.

## Production next steps
1. Add FastAPI backend, PostgreSQL, user roles and audit logging.
2. Implement OAuth integrations using provider-approved scopes and secure token storage.
3. Add verified market data through licensed data providers.
4. Replace conceptual building geometry with architect-reviewed Blender assets and a surveyed site model.
5. Add local GIS, land records, geotechnical, water and environmental inputs.
6. Add versioned project reports, cost schedules, procurement and public progress tracking.
7. Conduct security, accessibility, legal and performance reviews before deployment.
