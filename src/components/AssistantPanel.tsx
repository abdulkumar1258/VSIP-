import React, { useState } from 'react'
import { Icon, VsipSmileBadge } from './Icons'
import {
  formatINR,
  formatINRCompact,
  GOV_SCHEMES,
  PROJECT_WORKFLOW_STAGES,
  type VillageProject,
} from '../data/villageData'
import type { VsipParams } from './VsipCalculator'

interface Message {
  id: number
  sender: 'user' | 'bot'
  text: string
}

interface AssistantPanelProps {
  open: boolean
  onClose: () => void
  projects: VillageProject[]
  vsipParams: VsipParams
}

const PROMPTS = [
  'What are the biggest development gaps?',
  'Which projects are delayed or missing info?',
  'What is the current VSIP contribution total?',
  'Generate a monthly development summary',
  'Which government schemes apply to water & solar?',
]

export function AssistantPanel({
  open,
  onClose,
  projects,
  vsipParams,
}: AssistantPanelProps) {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: 'bot',
      text:
        'Welcome to the VSIP Development Assistant (On-Device Analytical Helper).\n\nI analyse only the current loaded village template, project list, and calculator inputs. I cite sources, separate estimates from verified facts, and never approve financial or governance decisions.',
    },
  ])

  if (!open) return null

  const buildAnswer = (query: string): string => {
    const q = query.toLowerCase()
    const periodsPerYear =
      vsipParams.frequency === 'monthly' ? 12 : vsipParams.frequency === 'quarterly' ? 4 : 1
    const activeHh = Math.max(0, vsipParams.households - vsipParams.hardshipExemptCount)
    const periodTotal = activeHh * vsipParams.perHousehold
    const annualTotal = periodTotal * periodsPerYear
    const horizonTotal = annualTotal * vsipParams.years
    const delayed = projects.filter((p) => p.delayed)
    const missing = projects.filter((p) => p.missingInfo)

    if (q.includes('vsip') || q.includes('contribution') || q.includes('total') || q.includes('money')) {
      return `VSIP Contribution Calculation (Simulated Math)\n• Active households: ${activeHh} (${vsipParams.households} total − ${vsipParams.hardshipExemptCount} hardship-exempt)\n• Contribution per ${vsipParams.frequency} period: ${formatINR(periodTotal)}\n• Annual total (Year 1): ${formatINR(annualTotal)}\n• ${vsipParams.years}-year flat total: ${formatINR(horizonTotal)} (${formatINRCompact(horizonTotal)})\n\nAssumptions: Assumes voluntary 100% timely payment; excludes missed payments, returns, fees, taxes, and inflation.\nSource: Current VSIP Calculator state.\nGovernance reminder: Requires legal review & human approval before pooling real funds.`
    }

    if (q.includes('delay') || q.includes('missing')) {
      const delayedList = delayed.map((p) => `• ${p.id} ${p.name} (Stage ${p.stageIndex + 1}: ${PROJECT_WORKFLOW_STAGES[p.stageIndex]})`).join('\n') || '• None flagged delayed'
      const missingList = missing.map((p) => `• ${p.id}: ${p.missingInfo}`).join('\n') || '• None'
      return `Delayed & Incomplete Proposals Check\n\nDelayed / Needs Review:\n${delayedList}\n\nMissing Information to Collect:\n${missingList}\n\nSource: Development Projects register (illustrative pilot state).\nNext Step: Coordinate field surveys & signed Gram Sabha minutes before funding.`
    }

    if (q.includes('scheme') || q.includes('water') || q.includes('solar') || q.includes('gov')) {
      const hits = GOV_SCHEMES.filter((s) =>
        ['Water', 'Solar & Energy', 'Environment', 'Agriculture'].includes(s.sector),
      )
      return `Potentially Relevant Public Programmes (Verify Eligibility Officially)\n${hits
        .slice(0, 5)
        .map((s) => `• ${s.name} (${s.level}) — ${s.url}`)
        .join('\n')}\n\nNote: This list indicates possible convergence only — actual approval rests strictly with the concerned government authority.`
    }

    if (q.includes('report') || q.includes('summary') || q.includes('monthly')) {
      const totalEst = projects.reduce((s, p) => s + p.estimatedCost, 0)
      return `Draft Monthly Village Development Summary (Concept Preview)\n• Projects tracked: ${projects.length} (${delayed.length} flagged for review, ${missing.length} awaiting extra survey data)\n• Estimated pipeline cost: ${formatINRCompact(totalEst)} (Estimated, NOT sanctioned)\n• Simulated VSIP annual capacity: ${formatINRCompact(annualTotal)} (${activeHh} active HH)\n• Verified bank receipts: ₹0 (pre-launch legal review phase)\n\nKey Action Items:\n1. Finalise legal structure (Society/Cooperative/Trust) with counsel.\n2. Complete hydrological & drainage surveys for PRJ-01 and PRJ-02.\n3. Hold consent-first household baseline survey under DPDP rules.\n\nRequires Gram Sabha & Secretary sign-off before publication.`
    }

    return `Key Development Gaps Identified (Illustrative Template)\n1. Safe Tap-Water & Pond Storage — Estimated 68/120 HH connected; PRJ-01 targets pond desilting & recharge.\n2. All-Weather Drainage & Roads — 2.4/4.1 km usable; PRJ-02 flagged delayed pending gradient survey.\n3. Solar Irrigation & Storage — 38% irrigation target; high diesel costs affect smallholders.\n4. Digital Learning Access — PRJ-04 proposes a solar-powered community library & coding hub.\n\nData Status: All baseline numbers are illustrative estimates until verified by a village survey.\nDecision Rule: Human committee & Gram Sabha approval required for all actions.`
  }

  const send = (text: string) => {
    const clean = text.trim()
    if (!clean) return
    const userMsg: Message = { id: Date.now(), sender: 'user', text: clean }
    const botMsg: Message = { id: Date.now() + 1, sender: 'bot', text: buildAnswer(clean) }
    setMessages((prev) => [...prev, userMsg, botMsg])
    setInput('')
  }

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="VSIP Development Assistant"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="drawer-panel">
        <div className="mac-chrome-bar" aria-hidden="true">
          <span className="mac-chrome-left">
            <span className="mac-dots">
              <span className="mac-dot mac-dot-close" />
              <span className="mac-dot mac-dot-min" />
              <span className="mac-dot mac-dot-max" />
            </span>
            <span className="mac-title">vsip.assistant / spotlight</span>
          </span>
          <span className="mac-status">On-Device Helper</span>
        </div>
        <div className="drawer-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <VsipSmileBadge size={36} />
            <div>
              <strong style={{ display: 'block', fontSize: '0.94rem' }}>VSIP Development Assistant</strong>
              <span className="field-hint">Source-cited · Friendly deterministic helper</span>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close assistant">
            <Icon name="close" size={17} />
          </button>
        </div>

        <div className="drawer-messages">
          {messages.map((m) => (
            <div key={m.id} className={`chat-bubble ${m.sender === 'user' ? 'chat-user' : 'chat-bot'}`}>
              {m.text}
            </div>
          ))}
        </div>

        <div className="drawer-foot">
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {PROMPTS.slice(0, 3).map((pr) => (
              <button
                key={pr}
                type="button"
                className="btn btn-sm btn-secondary"
                style={{ fontSize: '0.73rem', minHeight: 29, paddingInline: 10 }}
                onClick={() => send(pr)}
              >
                {pr}
              </button>
            ))}
          </div>
          <form
            style={{ display: 'flex', gap: 8 }}
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
          >
            <input
              type="text"
              className="input"
              placeholder="Ask about gaps, VSIP total, delays..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" aria-label="Send question">
              <Icon name="send" size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
