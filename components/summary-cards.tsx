"use client"

import { type CompoundResult, formatCurrency } from "@/lib/compound"

export function SummaryCards({ result, years }: { result: CompoundResult; years: number }) {
  const interestShare =
    result.futureValue > 0 ? Math.round((result.totalInterest / result.futureValue) * 100) : 0

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {/* Future value — lime accent */}
      <div className="relative overflow-hidden rounded-3xl bg-lime p-6 text-lime-foreground">
        <div className="relative z-10">
          <p className="text-sm font-medium">Future value in {years} years</p>
          <p className="mt-3 font-mono text-4xl font-semibold tracking-tight sm:text-5xl">
            {formatCurrency(result.futureValue)}
          </p>
          <p className="mt-2 text-sm opacity-80">
            {interestShare}% of your balance is compounded interest
          </p>
        </div>
        <div
          className="pointer-events-none absolute right-0 top-0 h-full w-32 opacity-20"
          style={{
            backgroundImage: "radial-gradient(currentColor 1.5px, transparent 1.5px)",
            backgroundSize: "12px 12px",
          }}
          aria-hidden="true"
        />
      </div>

      {/* Interest earned — orange accent */}
      <div className="relative overflow-hidden rounded-3xl bg-orange p-6 text-orange-foreground">
        <div className="relative z-10">
          <p className="text-sm font-medium">Total interest earned</p>
          <p className="mt-3 font-mono text-4xl font-semibold tracking-tight sm:text-5xl">
            {formatCurrency(result.totalInterest)}
          </p>
          <p className="mt-2 text-sm opacity-80">
            On {formatCurrency(result.totalInvested)} invested
          </p>
        </div>
        <div
          className="pointer-events-none absolute right-0 top-0 h-full w-32 opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, currentColor 0, currentColor 1.5px, transparent 1.5px, transparent 9px)",
          }}
          aria-hidden="true"
        />
      </div>
    </div>
  )
}

export function StatRow({ result }: { result: CompoundResult }) {
  const stats = [
    { label: "Starting principal", value: formatCurrency(result.data[0]?.principal ?? 0) },
    { label: "Total contributions", value: formatCurrency(result.totalContributions) },
    { label: "Total invested", value: formatCurrency(result.totalInvested) },
  ]
  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
      {stats.map((s) => (
        <div key={s.label} className="bg-card px-5 py-4">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{s.label}</p>
          <p className="mt-1.5 font-mono text-xl font-semibold text-foreground">{s.value}</p>
        </div>
      ))}
    </div>
  )
}
