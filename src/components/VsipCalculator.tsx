import React, { useMemo, useState } from 'react'
import { Icon } from './Icons'
import { ActionButton } from './ActionButton'
import {
  formatINR,
  formatINRCompact,
  MARKET_INSTRUMENTS,
} from '../data/villageData'

export interface VsipParams {
  households: number
  perHousehold: number
  frequency: 'monthly' | 'quarterly' | 'annual'
  years: number
  annualIncreasePct: number
  hardshipExemptCount: number
}

interface VsipCalculatorProps {
  params: VsipParams
  onChangeParams: (next: VsipParams) => void
  canRecordFinance: boolean
  onAudit: (action: string) => void
}

const DEFAULT_ALLOCATIONS = [
  { id: 'water', label: 'Water & Pond', pct: 25, color: '#2b7ba8' },
  { id: 'roads', label: 'Roads & Drainage', pct: 20, color: '#4d5d66' },
  { id: 'edu', label: 'Education & Digital', pct: 18, color: '#b58427' },
  { id: 'health', label: 'Healthcare Access', pct: 12, color: '#2d8a64' },
  { id: 'agri', label: 'Agriculture & Solar', pct: 15, color: '#14452f' },
  { id: 'audit', label: 'Audit & Reserve', pct: 10, color: '#7a8a81' },
]

export function VsipCalculator({
  params,
  onChangeParams,
  canRecordFinance,
  onAudit,
}: VsipCalculatorProps) {
  const [activeTab, setActiveTab] = useState<'vsip' | 'ledger' | 'simulator'>('vsip')
  const [allocations, setAllocations] = useState(DEFAULT_ALLOCATIONS)

  // Separate Market Education Simulator State
  const [instrumentId, setInstrumentId] = useState<'nifty' | 'btc' | 'googl'>('nifty')
  const [simMode, setSimMode] = useState<'monthly' | 'onetime'>('monthly')
  const [simAmount, setSimAmount] = useState(5000)
  const [simYears, setSimYears] = useState(10)
  const [feePct, setFeePct] = useState(0.5)
  const [taxPct, setTaxPct] = useState(12.5)
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR')
  const USD_RATE = 84 // Illustrative reference FX rate for educational display

  const activeHouseholds = Math.max(0, params.households - params.hardshipExemptCount)
  const periodsPerYear =
    params.frequency === 'monthly' ? 12 : params.frequency === 'quarterly' ? 4 : 1

  const vsipCalc = useMemo(() => {
    const basePerPeriod = activeHouseholds * params.perHousehold
    const baseAnnual = basePerPeriod * periodsPerYear
    const flatTotal = baseAnnual * params.years

    let steppedTotal = 0
    const yearlySeries: { year: number; flat: number; stepped: number }[] = []
    let cumFlat = 0
    let cumStepped = 0

    for (let y = 1; y <= params.years; y++) {
      const yrContribution = baseAnnual * Math.pow(1 + params.annualIncreasePct / 100, y - 1)
      steppedTotal += yrContribution
      cumFlat += baseAnnual
      cumStepped += yrContribution
      yearlySeries.push({ year: y, flat: Math.round(cumFlat), stepped: Math.round(cumStepped) })
    }
    return { basePerPeriod, baseAnnual, flatTotal, steppedTotal, yearlySeries }
  }, [activeHouseholds, params.perHousehold, params.years, params.annualIncreasePct, periodsPerYear])

  const allocTotalPct = allocations.reduce((s, a) => s + a.pct, 0)

  const instrument = MARKET_INSTRUMENTS.find((m) => m.id === instrumentId) || MARKET_INSTRUMENTS[0]

  const simResults = useMemo(() => {
    const n = simYears
    const principalINR = simMode === 'monthly' ? simAmount * 12 * n : simAmount
    const rate = Math.max(0, instrument.sampleAnnualReturnPct - feePct) / 100
    let grossINR = 0
    if (simMode === 'monthly') {
      const mr = rate / 12
      const months = n * 12
      grossINR = mr > 0 ? simAmount * ((Math.pow(1 + mr, months) - 1) / mr) : principalINR
    } else {
      grossINR = simAmount * Math.pow(1 + rate, n)
    }
    const gainINR = Math.max(0, grossINR - principalINR)
    const taxINR = (gainINR * taxPct) / 100
    const netINR = grossINR - taxINR

    // Adverse illustrative downside scenario (-25% to -60% based on instrument volatility)
    const stressDrop = instrument.id === 'btc' ? 0.65 : instrument.id === 'googl' ? 0.4 : 0.3
    const stressINR = Math.max(0, netINR * (1 - stressDrop))
    return { principalINR, grossINR, taxINR, netINR, stressINR, stressDropPct: Math.round(stressDrop * 100) }
  }, [simYears, simMode, simAmount, instrument, feePct, taxPct])

  const formatSim = (valINR: number) => {
    if (currency === 'USD') return '$' + Math.round(valINR / USD_RATE).toLocaleString('en-US')
    return formatINR(valINR)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <div>
          <div className="section-eyebrow">
            <Icon name="wallet" size={14} /> Transparent Financial Planning
          </div>
          <h1 className="section-title">VSIP Finance &amp; Separate Education Simulator</h1>
          <p className="section-desc">
            Community contribution mathematics are strictly separated from hypothetical market education simulations.
          </p>
        </div>

        <div className="tabs-row" role="tablist" aria-label="Finance tabs">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'vsip'}
            className={`tab-pill ${activeTab === 'vsip' ? 'active' : ''}`}
            onClick={() => setActiveTab('vsip')}
          >
            VSIP Contribution Calculator
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'ledger'}
            className={`tab-pill ${activeTab === 'ledger' ? 'active' : ''}`}
            onClick={() => setActiveTab('ledger')}
          >
            Ledger &amp; Safeguards
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'simulator'}
            className={`tab-pill blue ${activeTab === 'simulator' ? 'active' : ''}`}
            onClick={() => setActiveTab('simulator')}
          >
            Market Education Simulator (Separate)
          </button>
        </div>
      </div>

      {/* TAB 1: VSIP CONTRIBUTION CALCULATOR */}
      {activeTab === 'vsip' && (
        <>
          <div className="callout callout-green">
            <Icon name="info" size={18} />
            <div>
              <strong>Voluntary Contribution Math Only:</strong> Formula = Participating Households × Contribution per Period × Number of Periods. Displays <strong>before</strong> any returns, expenses, missed payments, or inflation. Does <strong>not</strong> promise returns or automatically invest society money.
            </div>
          </div>

          <div className="grid-split">
            {/* Inputs */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Configure Contribution Plan</h2>
                <span className="badge badge-proposed">Simulator · Not a Pledge</span>
              </div>

              <div className="grid-2">
                <div className="field">
                  <label className="field-label" htmlFor="vsip-hh">
                    <span>Participating Households</span>
                    <span className="mono">{params.households}</span>
                  </label>
                  <input
                    id="vsip-hh"
                    type="range"
                    className="range-input"
                    min={10}
                    max={500}
                    step={5}
                    value={params.households}
                    onChange={(e) => onChangeParams({ ...params, households: +e.target.value })}
                  />
                  <span className="field-hint">Example baseline: 50 households</span>
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="vsip-amt">
                    <span>Contribution per Household</span>
                    <span className="mono">{formatINR(params.perHousehold)}</span>
                  </label>
                  <input
                    id="vsip-amt"
                    type="range"
                    className="range-input"
                    min={100}
                    max={10000}
                    step={100}
                    value={params.perHousehold}
                    onChange={(e) => onChangeParams({ ...params, perHousehold: +e.target.value })}
                  />
                  <span className="field-hint">Voluntary amount per period</span>
                </div>
              </div>

              <div className="grid-3">
                <div className="field">
                  <label className="field-label" htmlFor="vsip-freq">Frequency</label>
                  <select
                    id="vsip-freq"
                    className="select"
                    value={params.frequency}
                    onChange={(e) =>
                      onChangeParams({ ...params, frequency: e.target.value as VsipParams['frequency'] })
                    }
                  >
                    <option value="monthly">Monthly (12×/yr)</option>
                    <option value="quarterly">Quarterly (4×/yr)</option>
                    <option value="annual">Annual (1×/yr)</option>
                  </select>
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="vsip-yrs">
                    <span>Duration (Years)</span>
                    <span className="mono">{params.years} yrs</span>
                  </label>
                  <input
                    id="vsip-yrs"
                    type="number"
                    className="input mono"
                    min={1}
                    max={40}
                    value={params.years}
                    onChange={(e) =>
                      onChangeParams({ ...params, years: Math.max(1, Math.min(40, +e.target.value || 1)) })
                    }
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="vsip-inc">
                    <span>Optional Annual Increase</span>
                    <span className="mono">{params.annualIncreasePct}%</span>
                  </label>
                  <input
                    id="vsip-inc"
                    type="number"
                    className="input mono"
                    min={0}
                    max={15}
                    step={1}
                    value={params.annualIncreasePct}
                    onChange={(e) =>
                      onChangeParams({
                        ...params,
                        annualIncreasePct: Math.max(0, Math.min(15, +e.target.value || 0)),
                      })
                    }
                  />
                </div>
              </div>

              <div className="field" style={{ borderTop: '1px solid var(--border)', paddingTop: 14 }}>
                <label className="field-label" htmlFor="vsip-exempt">
                  <span>Hardship-Exempt Households (Voluntary Zero-Fee)</span>
                  <span className="mono">{params.hardshipExemptCount} HH</span>
                </label>
                <input
                  id="vsip-exempt"
                  type="range"
                  className="range-input"
                  min={0}
                  max={Math.min(50, params.households - 1)}
                  value={params.hardshipExemptCount}
                  onChange={(e) => onChangeParams({ ...params, hardshipExemptCount: +e.target.value })}
                />
                <span className="field-hint">
                  Active contributing households: <strong>{activeHouseholds}</strong> (low-income families never pressured).
                </span>
              </div>

              {/* Project Allocation Sliders */}
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 14 }}>
                <div className="field-label" style={{ marginBottom: 10 }}>
                  <span>Proposed Project Allocation</span>
                  <span className={`badge ${allocTotalPct === 100 ? 'badge-verified' : 'badge-alert'}`}>
                    Total: {allocTotalPct}%
                  </span>
                </div>
                <div style={{ display: 'grid', gap: 10 }}>
                  {allocations.map((item) => {
                    const rupeeShare = (vsipCalc.flatTotal * item.pct) / 100
                    return (
                      <div key={item.id} style={{ display: 'grid', gridTemplateColumns: '150px 1fr 110px', gap: 10, alignItems: 'center' }}>
                        <span style={{ fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ width: 9, height: 9, borderRadius: '50%', background: item.color, flexShrink: 0 }} />
                          {item.label}
                        </span>
                        <input
                          type="range"
                          className="range-input"
                          min={0}
                          max={60}
                          value={item.pct}
                          aria-label={`${item.label} allocation percentage`}
                          onChange={(e) =>
                            setAllocations((prev) =>
                              prev.map((a) => (a.id === item.id ? { ...a, pct: +e.target.value } : a)),
                            )
                          }
                        />
                        <span className="mono" style={{ fontSize: '0.78rem', textAlign: 'right' }}>
                          {item.pct}% · {formatINRCompact(rupeeShare)}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Live Calculation Output */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="card" style={{ background: 'var(--primary)', color: 'var(--primary-ink)', borderColor: 'transparent' }}>
                <div className="section-eyebrow" style={{ color: 'rgba(255,255,255,0.82)' }}>
                  Total Contributions ({params.years} Years · Flat)
                </div>
                <div className="mono" style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', fontWeight: 700, letterSpacing: '-0.03em' }}>
                  {formatINR(vsipCalc.flatTotal)}
                </div>
                <div style={{ fontSize: '0.82rem', opacity: 0.88, marginTop: 4 }}>
                  ({formatINRCompact(vsipCalc.flatTotal)} — pure principal contributions, before returns, costs or inflation)
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 18, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.22)' }}>
                  <div>
                    <div style={{ fontSize: '0.72rem', opacity: 0.8 }}>Per Period ({params.frequency})</div>
                    <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 650 }}>
                      {formatINR(vsipCalc.basePerPeriod)}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.72rem', opacity: 0.8 }}>Annual Total (Year 1)</div>
                    <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 650 }}>
                      {formatINR(vsipCalc.baseAnnual)}
                    </div>
                  </div>
                </div>

                {params.annualIncreasePct > 0 && (
                  <div style={{ marginTop: 12, padding: '8px 12px', borderRadius: 10, background: 'rgba(255,255,255,0.14)', fontSize: '0.8rem' }}>
                    With +{params.annualIncreasePct}% optional annual increase: <strong className="mono">{formatINR(vsipCalc.steppedTotal)}</strong>
                  </div>
                )}
              </div>

              {/* Simple SVG Cumulative Contribution Bar Chart */}
              <div className="card card-tight">
                <div className="field-label" style={{ marginBottom: 10 }}>
                  <span>Cumulative Principal Curve</span>
                  <span className="badge badge-estimated">No Return Assumed</span>
                </div>
                <svg viewBox="0 0 360 140" style={{ width: '100%', height: 'auto' }} role="img" aria-label="Cumulative VSIP contribution bar chart">
                  {vsipCalc.yearlySeries.map((pt, i) => {
                    const maxV = Math.max(vsipCalc.steppedTotal, vsipCalc.flatTotal, 1)
                    const barW = Math.max(3, 310 / vsipCalc.yearlySeries.length - 3)
                    const x = 32 + (i * 310) / vsipCalc.yearlySeries.length
                    const h = (pt.stepped / maxV) * 102
                    return (
                      <rect
                        key={pt.year}
                        x={x}
                        y={114 - h}
                        width={barW}
                        height={h}
                        rx={2}
                        fill="var(--primary)"
                        opacity={0.82}
                      />
                    )
                  })}
                  <line x1="28" y1="114" x2="346" y2="114" stroke="var(--border-strong)" strokeWidth="1" />
                  <text x="28" y="130" fontSize="10" fill="var(--ink-muted)">Yr 1</text>
                  <text x="172" y="130" fontSize="10" fill="var(--ink-muted)">Yr {Math.ceil(params.years / 2)}</text>
                  <text x="318" y="130" fontSize="10" fill="var(--ink-muted)">Yr {params.years}</text>
                </svg>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, gap: 8, flexWrap: 'wrap' }}>
                  <ActionButton
                    variant="secondary"
                    size="sm"
                    successLabel="Print Opened"
                    className="no-print"
                    onAction={() => window.print()}
                  >
                    <Icon name="print" size={14} /> Print Calculation
                  </ActionButton>
                  <ActionButton
                    variant="cta"
                    size="sm"
                    successLabel="Logged to Audit"
                    className="no-print"
                    onAction={() => onAudit(`Saved VSIP scenario: ${activeHouseholds} HH × ${formatINR(params.perHousehold)} (${params.frequency}) × ${params.years} yrs = ${formatINRCompact(vsipCalc.flatTotal)}`)}
                  >
                    Log Scenario to Audit
                  </ActionButton>
                </div>
              </div>

              <div className="callout callout-warn">
                <Icon name="warn" size={18} />
                <div>
                  <strong>Legal Compliance Notice (SEBI CIS):</strong> Before pooling real community money, consult qualified Indian legal &amp; CA professionals on Society/Cooperative/Trust registration, bank controls, and SEBI Collective Investment Scheme (CIS) boundaries.
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* TAB 2: LEDGER & SAFEGUARDS */}
      {activeTab === 'ledger' && (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Household Contribution Ledger (Schema Preview)</h2>
              <p className="field-hint" style={{ margin: '4px 0 0' }}>
                No fake live payment records are shown. Real entries require verified bank references, dual Treasurer + Secretary sign-off, and independent audit review.
              </p>
            </div>
            <span className={`badge ${canRecordFinance ? 'badge-verified' : 'badge-estimated'}`}>
              {canRecordFinance ? 'Treasurer / Admin Write Access' : 'Read-Only Public View'}
            </span>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Voucher / Ref</th>
                  <th>Account Category</th>
                  <th>Amount Status</th>
                  <th>Dual Authorisation</th>
                  <th>Audit State</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="mono">TEMPLATE-001</td>
                  <td>Voluntary Household Pool</td>
                  <td><span className="badge badge-estimated">Awaiting Real Launch</span></td>
                  <td>Treasurer + Secretary (Pending)</td>
                  <td><span className="badge badge-proposed">Pre-launch</span></td>
                </tr>
                <tr>
                  <td className="mono">TEMPLATE-002</td>
                  <td>Government Grant Convergence</td>
                  <td><span className="badge badge-approved">Separate Statutory Account</span></td>
                  <td>Panchayat / Authority Control</td>
                  <td><span className="badge badge-estimated">Tracked Separately</span></td>
                </tr>
                <tr>
                  <td className="mono">TEMPLATE-003</td>
                  <td>Refund &amp; Exit Policy Reserve</td>
                  <td><span className="badge badge-funded">Policy Draft Required</span></td>
                  <td>Committee + Legal Review</td>
                  <td><span className="badge badge-proposed">Draft</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid-3">
            {[
              { title: 'Bank Reconciliation', desc: 'Every cash/UPI/NEFT entry must match an official bank statement line item before showing as Verified.' },
              { title: 'Dual Authorisation', desc: 'No single office bearer can release society funds. Two approved signatories + voucher photo required.' },
              { title: 'Independent Audit', desc: 'Annual read-only audit access for external reviewer; public reports exclude personal bank/Aadhaar numbers.' },
            ].map((item) => (
              <div key={item.title} className="card-alt" style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border)' }}>
                <strong style={{ fontSize: '0.88rem' }}>{item.title}</strong>
                <p className="field-hint" style={{ margin: '6px 0 0' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: SEPARATE MARKET EDUCATION SIMULATOR */}
      {activeTab === 'simulator' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="callout callout-alert">
            <Icon name="warn" size={18} />
            <div>
              <strong>STRICTLY SEPARATE EDUCATIONAL SIMULATOR:</strong> Never combine market simulations with the VSIP community contribution fund. Figures below use <strong>illustrative curves</strong> to teach volatility, drawdowns, fees, and taxes — NOT live prices, NOT financial advice, and NOT endorsed by Nifty, Bitcoin, or Alphabet/Google.
            </div>
          </div>

          <div className="grid-split">
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="tabs-row">
                {MARKET_INSTRUMENTS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`tab-pill blue ${instrumentId === m.id ? 'active' : ''}`}
                    onClick={() => setInstrumentId(m.id)}
                  >
                    {m.id === 'nifty' ? 'Nifty 50' : m.id === 'btc' ? 'Bitcoin' : 'Alphabet'}
                  </button>
                ))}
              </div>

              <div>
                <h2 style={{ margin: 0, fontSize: '1.15rem' }}>{instrument.name}</h2>
                <p className="field-hint" style={{ margin: '4px 0 0' }}>{instrument.subtitle}</p>
              </div>

              <div className="grid-2">
                <div className="field">
                  <label className="field-label" htmlFor="sim-mode">Simulation Type</label>
                  <select
                    id="sim-mode"
                    className="select"
                    value={simMode}
                    onChange={(e) => setSimMode(e.target.value as 'monthly' | 'onetime')}
                  >
                    <option value="monthly">Monthly Hypothetical</option>
                    <option value="onetime">One-Time Hypothetical</option>
                  </select>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="sim-curr">Display Currency</label>
                  <select
                    id="sim-curr"
                    className="select"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as 'INR' | 'USD')}
                  >
                    <option value="INR">INR (₹)</option>
                    <option value="USD">USD ($) @ ₹84 ref.</option>
                  </select>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="sim-amt">Amount (₹)</label>
                  <input
                    id="sim-amt"
                    type="number"
                    className="input mono"
                    min={500}
                    step={500}
                    value={simAmount}
                    onChange={(e) => setSimAmount(Math.max(500, +e.target.value || 500))}
                  />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="sim-yrs">Horizon (Years)</label>
                  <input
                    id="sim-yrs"
                    type="number"
                    className="input mono"
                    min={1}
                    max={25}
                    value={simYears}
                    onChange={(e) => setSimYears(Math.max(1, Math.min(25, +e.target.value || 1)))}
                  />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="sim-fee">Assumed Annual Fee (%)</label>
                  <input
                    id="sim-fee"
                    type="number"
                    className="input mono"
                    min={0}
                    max={5}
                    step={0.1}
                    value={feePct}
                    onChange={(e) => setFeePct(Math.max(0, Math.min(5, +e.target.value || 0)))}
                  />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="sim-tax">Assumed Tax on Gain (%)</label>
                  <input
                    id="sim-tax"
                    type="number"
                    className="input mono"
                    min={0}
                    max={35}
                    step={0.5}
                    value={taxPct}
                    onChange={(e) => setTaxPct(Math.max(0, Math.min(35, +e.target.value || 0)))}
                  />
                </div>
              </div>

              {/* Illustrative Volatility Chart */}
              <div className="card-alt" style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border)' }}>
                <div className="field-label" style={{ marginBottom: 8 }}>
                  <span>Illustrative Volatility Curve (Base 100)</span>
                  <span className="badge badge-alert">Risk: {instrument.riskLevel}</span>
                </div>
                <svg viewBox="0 0 420 140" style={{ width: '100%', height: 'auto' }} role="img" aria-label={`Illustrative volatility chart for ${instrument.name}`}>
                  {(() => {
                    const maxV = Math.max(...instrument.series)
                    const minV = Math.min(...instrument.series)
                    const pts = instrument.series
                      .map((v, i) => {
                        const x = 24 + (i / (instrument.series.length - 1)) * 372
                        const y = 112 - ((v - minV) / Math.max(1, maxV - minV)) * 88
                        return `${x},${y}`
                      })
                      .join(' ')
                    return (
                      <>
                        <line x1="20" y1="112" x2="400" y2="112" stroke="var(--border-strong)" strokeWidth="1" />
                        <polyline points={pts} fill="none" stroke="var(--accent-blue)" strokeWidth="2.5" strokeLinejoin="round" />
                        {instrument.labels.map((lbl, i) => (
                          <text
                            key={lbl}
                            x={24 + (i / (instrument.labels.length - 1)) * 372}
                            y="130"
                            textAnchor="middle"
                            fontSize="9.5"
                            fill="var(--ink-muted)"
                          >
                            {lbl}
                          </text>
                        ))}
                      </>
                    )
                  })()}
                </svg>
                <p className="field-hint" style={{ margin: '6px 0 0' }}>{instrument.disclaimer}</p>
              </div>
            </div>

            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '0.96rem' }}>Hypothetical Scenario Summary</strong>
                <span className="badge badge-approved">Educational Only</span>
              </div>

              <div className="card-alt" style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border)', display: 'grid', gap: 10 }}>
                <div>
                  <div className="field-hint">Total Hypothetical Input</div>
                  <div className="mono" style={{ fontSize: '1.25rem', fontWeight: 700 }}>{formatSim(simResults.principalINR)}</div>
                </div>
                <div>
                  <div className="field-hint">Illustrative Net (After Fees &amp; Tax)</div>
                  <div className="mono" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-blue)' }}>
                    {formatSim(simResults.netINR)}
                  </div>
                  <div className="field-hint">Est. tax deducted: {formatSim(simResults.taxINR)}</div>
                </div>
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: 10 }}>
                  <div className="field-hint">Stress-Test Downside (-{simResults.stressDropPct}% Drawdown)</div>
                  <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--status-alert-ink)' }}>
                    {formatSim(simResults.stressINR)}
                  </div>
                </div>
              </div>

              <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', display: 'grid', gap: 8 }}>
                <div><strong>Volatility (Illustrative):</strong> ~{instrument.sampleVolatilityPct}% annualized swing</div>
                <div><strong>Drawdown Risk:</strong> {instrument.maxDrawdownNote}</div>
                <div><strong>Tax &amp; Costs:</strong> {instrument.taxNote}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
