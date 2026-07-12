"use client"

import { useMemo, useState } from "react"
import { type CalculatorInput, calculateCompoundInterest } from "@/lib/compound"
import { InputPanel } from "@/components/input-panel"
import { SummaryCards, StatRow } from "@/components/summary-cards"
import { GrowthChart } from "@/components/growth-chart"

const DEFAULTS: CalculatorInput = {
  principal: 10_000,
  monthlyContribution: 500,
  annualRate: 7,
  years: 25,
  frequency: "monthly",
}

const LEGEND = [
  { label: "Principal", color: "var(--chart-principal)" },
  { label: "Contributions", color: "var(--chart-contributions)" },
  { label: "Interest", color: "var(--chart-interest)" },
]

export function Calculator() {
  const [input, setInput] = useState<CalculatorInput>(DEFAULTS)

  const result = useMemo(() => calculateCompoundInterest(input), [input])

  const handleChange = (patch: Partial<CalculatorInput>) => {
    setInput((prev) => ({ ...prev, ...patch }))
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
      {/* Left: inputs */}
      <div className="flex flex-col gap-6">
        <InputPanel input={input} onChange={handleChange} />
        <StatRow result={result} />
      </div>

      {/* Right: results */}
      <div className="flex flex-col gap-6">
        <SummaryCards result={result} years={input.years} />

        <div className="rounded-3xl border border-border bg-card p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Projected growth
            </h2>
            <div className="flex flex-wrap items-center gap-4">
              {LEGEND.map((item) => (
                <span key={item.label} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.label}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-6">
            <GrowthChart data={result.data} />
          </div>
        </div>
      </div>
    </div>
  )
}
