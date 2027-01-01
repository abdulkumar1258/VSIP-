import React, { useMemo, useState } from 'react'
import { Icon } from './Icons'
import { NumberCurrency, AnimatedNumber } from './NumberUI'
import { formatINR } from '../data/villageData'
import {
  MARKET_PROFILES,
  type MarketInstrumentProfile,
} from '../data/villageSipMasterData'

type MatrixTab = 'indian' | 'international' | 'education' | 'calculator' | 'risk' | 'regulations'

export function BlackMatrixLab() {
  const [tab, setTab] = useState<MatrixTab>('calculator')
  const [monthly, setMonthly] = useState(1000)
  const [years, setYears] = useState(10)
  const [annualRate, setAnnualRate] = useState(8)
  const [freq, setFreq] = useState<'monthly' | 'quarterly' | 'annual'>('monthly')
  const [selectedProfile, setSelectedProfile] = useState<MarketInstrumentProfile>(
    MARKET_PROFILES[0],
  )
  const [fxShiftPct, setFxShiftPct] = useState(0)

  const calc = useMemo(() => {
    const r = annualRate / 100
    const periodsPerYear = freq === 'monthly' ? 12 : freq === 'quarterly' ? 4 : 1
    const contributionPerPeriod = monthly * (12 / periodsPerYear)
    const periodicRate = r / periodsPerYear

    let balance = 0
    let invested = 0
    const series: { year: number; invested: number; value: number }[] = []

    for (let y = 1; y <= years; y++) {
      for (let p = 0; p < periodsPerYear; p++) {
        invested += contributionPerPeriod
        balance = (balance + contributionPerPeriod) * (1 + periodicRate)
      }
      series.push({
        year: y,
        invested: Math.round(invested),
        value: Math.round(balance),
      })
    }

    const totalInvested = Math.round(invested)
    const finalValue = Math.round(balance)
    const gains = Math.max(0, finalValue - totalInvested)

    // Compare 8% and 12% benchmarks alongside user selection
    const benchCalc = (ratePct: number) => {
      const mr = ratePct / 100 / 12
      let v = 0
      for (let m = 0; m < years * 12; m++) {
        v = (v + monthly) * (1 + mr)
      }
      return Math.round(v)
    }

    return {
      totalInvested,
      finalValue,
      gains,
      series,
      bench8: benchCalc(8),
      bench12: benchCalc(12),
    }
  }, [monthly, years, annualRate, freq])

  const maxChartVal = Math.max(1000, ...calc.series.map((s) => s.value))
  const visibleProfiles = MARKET_PROFILES.filter((p) =>
    tab === 'indian' ? p.category === 'india' : p.category === 'international',
  )

  return (
    <div className="bm-shell">
      {/* Header Banner */}
      <section className="bm-hero" aria-label="Black Matrix Investment Education Lab">
        <div className="mac-chrome-bar is-inset" aria-hidden="true">
          <span className="mac-chrome-left">
            <span className="mac-dots">
              <span className="mac-dot mac-dot-close" />
              <span className="mac-dot mac-dot-min" />
              <span className="mac-dot mac-dot-max" />
            </span>
            <span className="mac-title">black.matrix / financial-literacy-sip-lab</span>
          </span>
          <span className="mac-status">Education Mode · No Trades Executed</span>
        </div>

        <div className="bm-hero-row">
          <div>
            <div className="bm-eyebrow">
              <Icon name="chart" size={14} /> MODULE 01 · BLACK MATRIX INVESTMENT PLAN
            </div>
            <h1 className="bm-title">Black Matrix Financial Education &amp; SIP Engine</h1>
            <p className="bm-sub">
              Explore Indian &amp; international regulated markets, understand public vs private equity boundaries,
              analyze compounding risk, and model long-term disciplined savings.
            </p>
          </div>
          <div className="bm-status-card">
            <span className="bm-status-label">Platform Safeguard</span>
            <strong>Zero Real Money Collected</strong>
            <span>100% educational simulation &amp; project literacy tool.</span>
          </div>
        </div>

        {/* Sub-navigation Tabs A–F */}
        <div className="bm-tabs" role="tablist" aria-label="Black Matrix sections">
          {(
            [
              ['indian', 'A. Indian Market'],
              ['international', 'B. International Market'],
              ['education', 'C. Investment Education'],
              ['calculator', 'D. SIP Calculator'],
              ['risk', 'E. Risk Analysis'],
              ['regulations', 'F. Investment Regulations'],
            ] as [MatrixTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              className={`bm-tab ${tab === id ? 'active' : ''}`}
              onClick={() => {
                setTab(id)
                if (id === 'indian') {
                  setSelectedProfile(MARKET_PROFILES.find((p) => p.category === 'india')!)
                } else if (id === 'international') {
                  setSelectedProfile(MARKET_PROFILES.find((p) => p.category === 'international')!)
                }
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Mandatory Exact Non-Solicitation Disclaimer */}
      <div className="bm-disclaimer" role="note">
        <Icon name="warn" size={18} />
        <div>
          <strong>Disclosure:</strong> Illustrative calculations only. Market returns are not guaranteed.
          Actual returns may be higher or lower. This platform is for financial education and project planning,
          not an investment solicitation.
        </div>
      </div>

      {/* TAB A & B: INDIAN / INTERNATIONAL MARKET + 10-POINT COMPANY PANEL */}
      {(tab === 'indian' || tab === 'international') && (
        <section className="bm-market-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {tab === 'international' && (
              <div className="bm-private-alert">
                <Icon name="info" size={17} />
                <div>
                  <strong>Public vs. Private Status Clarification:</strong> Alphabet Inc. (Google) is a
                  <strong> publicly listed company</strong> (NASDAQ: GOOGL). <strong>SpaceX</strong> and{' '}
                  <strong>Anthropic</strong> are <strong>privately held companies</strong> and are not ordinary
                  publicly purchasable retail stocks. Private opportunities are noted for educational clarity only
                  where legally verified accredited routes exist.
                </div>
              </div>
            )}

            <div className="bm-card-list">
              {visibleProfiles.map((item) => {
                const active = selectedProfile.id === item.id
                const isPrivate = item.status === 'Privately Held Company'
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`bm-market-item ${active ? 'active' : ''}`}
                    onClick={() => setSelectedProfile(item)}
                  >
                    <div className="bm-market-item-top">
                      <span className="bm-ticker">{item.ticker}</span>
                      <span className={`bm-status-pill ${isPrivate ? 'is-private' : 'is-public'}`}>
                        {item.status}
                      </span>
                    </div>
                    <strong>{item.name}</strong>
                    <span className="bm-item-meta">
                      {item.marketCountry} · Risk: {item.riskClass}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* 10-Point Detailed Company / Fund Information Panel */}
          <aside className="bm-panel" aria-label="Detailed Company Information Panel">
            <div className="bm-eyebrow">Company / Instrument Profile (10 Disclosures)</div>
            <h2 style={{ margin: '4px 0 6px', color: '#f4f7f5', fontSize: '1.25rem' }}>
              {selectedProfile.name}
            </h2>
            <p style={{ margin: '0 0 14px', color: '#a8b8c0', fontSize: '0.86rem', lineHeight: 1.55 }}>
              {selectedProfile.description}
            </p>

            <dl className="bm-dl">
              <div>
                <dt>Market &amp; Country</dt>
                <dd>{selectedProfile.marketCountry}</dd>
              </div>
              <div>
                <dt>Public or Private Status</dt>
                <dd>{selectedProfile.status}</dd>
              </div>
              <div>
                <dt>Available Investment Route</dt>
                <dd>{selectedProfile.route}</dd>
              </div>
              <div>
                <dt>Historical Performance Context</dt>
                <dd>{selectedProfile.historicalPerf}</dd>
              </div>
              <div>
                <dt>Risk Classification</dt>
                <dd>{selectedProfile.riskClass}</dd>
              </div>
              <div>
                <dt>Fees &amp; Expenses</dt>
                <dd>{selectedProfile.fees}</dd>
              </div>
              <div>
                <dt>Regulatory Information</dt>
                <dd>{selectedProfile.regulator}</dd>
              </div>
              <div>
                <dt>Official Website</dt>
                <dd>
                  <a
                    href={selectedProfile.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bm-ext-link"
                  >
                    {selectedProfile.officialUrl} <Icon name="external" size={12} />
                  </a>
                </dd>
              </div>
              <div>
                <dt>Data Update Date</dt>
                <dd>{selectedProfile.updatedDate}</dd>
              </div>
            </dl>
          </aside>
        </section>
      )}

      {/* TAB C: INVESTMENT EDUCATION */}
      {tab === 'education' && (
        <section className="grid-2">
          {[
            {
              title: '1. How Financial Literacy Drives Rural Entrepreneurship',
              body: 'Tracking household cashflow, building a 6-month emergency fund in regulated bank/liquid instruments, and avoiding high-interest informal moneylenders frees capital for dairy, millet processing, irrigation tools, and SHG micro-enterprises.',
            },
            {
              title: '2. Power of Disciplined Systematic Savings (SIP)',
              body: 'Consistent small monthly contributions leverage Rupee Cost Averaging: buying more units when market prices dip and fewer when expensive, reducing emotional timing mistakes.',
            },
            {
              title: '3. Separating Personal Wealth vs Village Infrastructure Funds',
              body: 'Household SIPs belong to individual families via SEBI-regulated accounts. Village civic assets belong to registered Societies or Panchayats funded through public schemes, grants, CSR, and audited pools—never mix them informally.',
            },
            {
              title: '4. Red-Flag Fraud & Unregulated App Protection',
              body: 'Never send money to social-media groups promising guaranteed 25%–50% monthly returns or claiming to sell unlisted startup shares directly to the public without SEBI/regulatory verification.',
            },
          ].map((card) => (
            <div key={card.title} className="bm-panel">
              <h3 style={{ margin: '0 0 8px', color: '#e9f7ef', fontSize: '1.04rem' }}>{card.title}</h3>
              <p style={{ margin: 0, color: '#a8b8c0', fontSize: '0.86rem', lineHeight: 1.6 }}>{card.body}</p>
            </div>
          ))}
        </section>
      )}

      {/* TAB D: SIP CALCULATOR + SVG GROWTH CHART */}
      {tab === 'calculator' && (
        <section className="grid-split">
          <div className="bm-panel" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <div>
                <div className="bm-eyebrow">Interactive Compounding Calculator</div>
                <h2 style={{ margin: 0, color: '#f4f7f5', fontSize: '1.15rem' }}>Configure SIP Assumptions</h2>
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="bm-mini-btn"
                  onClick={() => {
                    setMonthly(1000)
                    setYears(10)
                    setAnnualRate(8)
                    setFreq('monthly')
                  }}
                >
                  Benchmark: ₹1k · 10Y · 8%
                </button>
                <button
                  type="button"
                  className="bm-mini-btn"
                  onClick={() => {
                    setMonthly(1000)
                    setYears(10)
                    setAnnualRate(12)
                    setFreq('monthly')
                  }}
                >
                  Benchmark: ₹1k · 10Y · 12%
                </button>
              </div>
            </div>

            <label className="bm-slider-label">
              <span>Monthly Investment: <strong>{formatINR(monthly)}</strong></span>
              <input
                type="range"
                min={500}
                max={50000}
                step={500}
                value={monthly}
                onChange={(e) => setMonthly(Number(e.target.value))}
              />
            </label>

            <label className="bm-slider-label">
              <span>Investment Duration: <strong>{years} years</strong></span>
              <input
                type="range"
                min={1}
                max={30}
                step={1}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
              />
            </label>

            <label className="bm-slider-label">
              <span>Assumed Annual Return: <strong>{annualRate}% p.a.</strong> (Non-guaranteed)</span>
              <input
                type="range"
                min={1}
                max={18}
                step={0.5}
                value={annualRate}
                onChange={(e) => setAnnualRate(Number(e.target.value))}
              />
            </label>

            <div>
              <div className="bm-eyebrow" style={{ marginBottom: 6 }}>Compounding Frequency</div>
              <div className="bm-tabs">
                {(['monthly', 'quarterly', 'annual'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`bm-tab ${freq === f ? 'active' : ''}`}
                    onClick={() => setFreq(f)}
                  >
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="bm-bench-strip">
              <div>
                <span>Prompt Benchmark (₹1,000 × 10y @ 8%)</span>
                <strong>{monthly === 1000 && years === 10 ? `~₹1,84,000 (${formatINR(calc.bench8)})` : formatINR(calc.bench8)}</strong>
              </div>
              <div>
                <span>Prompt Benchmark (₹1,000 × 10y @ 12%)</span>
                <strong>{monthly === 1000 && years === 10 ? `~₹2,30,000 (${formatINR(calc.bench12)})` : formatINR(calc.bench12)}</strong>
              </div>
            </div>
          </div>

          <div className="bm-panel" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="bm-kpi-row">
              <div className="bm-kpi-box">
                <span>Total Invested</span>
                <NumberCurrency amount={calc.totalInvested} size="md" />
              </div>
              <div className="bm-kpi-box">
                <span>Estimated Gains</span>
                <strong style={{ color: '#39d98a', fontSize: '1.25rem' }}>+{formatINR(calc.gains)}</strong>
              </div>
              <div className="bm-kpi-box is-highlight">
                <span>Estimated Final Value</span>
                <strong style={{ color: '#61c8ff', fontSize: '1.35rem' }}>{formatINR(calc.finalValue)}</strong>
              </div>
            </div>

            {/* Annual Growth SVG Bar & Area Chart */}
            <div className="bm-chart-box" aria-label="Annual SIP Growth Chart">
              <div className="bm-chart-legend">
                <span><i style={{ background: '#3b4f61' }} /> Principal Invested</span>
                <span><i style={{ background: '#27c278' }} /> Estimated Value Growth</span>
              </div>
              <svg viewBox="0 0 600 220" width="100%" height="200" role="img" aria-label="Year-by-year SIP growth chart">
                {calc.series.map((pt, idx) => {
                  const barW = Math.max(6, (560 / calc.series.length) * 0.68)
                  const step = 560 / calc.series.length
                  const x = 24 + idx * step
                  const hTotal = Math.max(4, (pt.value / maxChartVal) * 170)
                  const hInv = Math.max(2, (pt.invested / maxChartVal) * 170)
                  return (
                    <g key={pt.year}>
                      <rect x={x} y={190 - hTotal} width={barW} height={hTotal} rx="3" fill="#27c278" opacity="0.88" />
                      <rect x={x} y={190 - hInv} width={barW} height={hInv} rx="2" fill="#3b4f61" />
                      {(calc.series.length <= 12 || pt.year % 5 === 0 || pt.year === 1) && (
                        <text x={x + barW / 2} y="208" textAnchor="middle" fill="#8b9da8" fontSize="10">
                          Y{pt.year}
                        </text>
                      )}
                    </g>
                  )
                })}
              </svg>
            </div>
            <div style={{ fontSize: '0.78rem', color: '#8b9da8' }}>
              Assumptions: {formatINR(monthly)}/mo over {years} yrs at {annualRate}% assumed annualized rate ({freq} compounding). Taxes, exit loads &amp; inflation not deducted.
            </div>
          </div>
        </section>
      )}

      {/* TAB E: RISK ANALYSIS */}
      {tab === 'risk' && (
        <section className="bm-panel" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="bm-eyebrow">Volatility &amp; Currency Stress-Test</div>
          <h2 style={{ margin: 0, color: '#f4f7f5', fontSize: '1.18rem' }}>
            Real-World Risk Sensitivity on {formatINR(calc.finalValue)} Horizon
          </h2>
          <label className="bm-slider-label">
            <span>Simulated FX / Market Shock Adjustment: <strong>{fxShiftPct >= 0 ? `+${fxShiftPct}%` : `${fxShiftPct}%`}</strong></span>
            <input type="range" min={-40} max={25} step={5} value={fxShiftPct} onChange={(e) => setFxShiftPct(Number(e.target.value))} />
          </label>
          <div className="grid-3">
            <div className="bm-kpi-box">
              <span>Shock-Adjusted Portfolio</span>
              <strong>{formatINR(Math.round(calc.finalValue * (1 + fxShiftPct / 100)))}</strong>
            </div>
            <div className="bm-kpi-box">
              <span>Real Purchasing Power (6% Inflation)</span>
              <strong>{formatINR(Math.round(calc.finalValue / Math.pow(1.06, years)))}</strong>
            </div>
            <div className="bm-kpi-box">
              <span>Drawdown Resilience Horizon</span>
              <strong><AnimatedNumber value={years} /> yrs</strong>
            </div>
          </div>
        </section>
      )}

      {/* TAB F: INVESTMENT REGULATIONS */}
      {tab === 'regulations' && (
        <section className="grid-2">
          <div className="bm-panel">
            <h3 style={{ margin: '0 0 8px', color: '#f4f7f5' }}>Indian Regulatory Pillars (SEBI &amp; RBI)</h3>
            <ul className="consti-scene-list" style={{ color: '#a8b8c0' }}>
              <li>Only SEBI-registered Mutual Funds, RIAs, and stockbrokers may solicit or manage investments.</li>
              <li>KYC compliance (PAN, CKYC) and nominee registration are mandatory for investor safety.</li>
              <li>Verify intermediary licenses directly at sebi.gov.in before transferring capital.</li>
            </ul>
          </div>
          <div className="bm-panel">
            <h3 style={{ margin: '0 0 8px', color: '#f4f7f5' }}>International &amp; Private Market Rules</h3>
            <ul className="consti-scene-list" style={{ color: '#a8b8c0' }}>
              <li>Indian residents investing abroad must comply with RBI Liberalised Remittance Scheme (LRS) &amp; Schedule FA tax disclosures.</li>
              <li>Privately held firms (e.g., SpaceX, Anthropic) do not trade on public retail exchanges.</li>
              <li>This app provides strictly non-advisory financial education and rural budget modeling.</li>
            </ul>
          </div>
        </section>
      )}
    </div>
  )
}
