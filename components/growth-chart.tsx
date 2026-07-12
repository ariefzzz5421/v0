"use client"

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { type YearlyPoint, formatCompact, formatCurrency } from "@/lib/compound"

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  const point = payload[0].payload as YearlyPoint

  const rows = [
    { label: "Starting principal", value: point.principal, color: "var(--chart-principal)" },
    { label: "Contributions", value: point.contributions, color: "var(--chart-contributions)" },
    { label: "Interest earned", value: point.interest, color: "var(--chart-interest)" },
  ]

  return (
    <div className="rounded-xl border border-border bg-card px-4 py-3 shadow-lg">
      <p className="mb-2 text-sm font-medium text-foreground">
        {label === 0 ? "Today" : `Year ${label}`}
      </p>
      <div className="flex flex-col gap-1.5">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-6 text-sm">
            <span className="flex items-center gap-2 text-muted-foreground">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: r.color }} />
              {r.label}
            </span>
            <span className="font-mono font-medium text-foreground">{formatCurrency(r.value)}</span>
          </div>
        ))}
        <div className="mt-1 flex items-center justify-between gap-6 border-t border-border pt-1.5 text-sm">
          <span className="font-medium text-foreground">Balance</span>
          <span className="font-mono font-semibold text-foreground">{formatCurrency(point.balance)}</span>
        </div>
      </div>
    </div>
  )
}

export function GrowthChart({ data }: { data: YearlyPoint[] }) {
  return (
    <div className="h-72 w-full sm:h-80">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
          <defs>
            <linearGradient id="fillPrincipal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--chart-principal)" stopOpacity={0.8} />
              <stop offset="100%" stopColor="var(--chart-principal)" stopOpacity={0.5} />
            </linearGradient>
            <linearGradient id="fillContributions" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--chart-contributions)" stopOpacity={0.9} />
              <stop offset="100%" stopColor="var(--chart-contributions)" stopOpacity={0.55} />
            </linearGradient>
            <linearGradient id="fillInterest" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--chart-interest)" stopOpacity={0.95} />
              <stop offset="100%" stopColor="var(--chart-interest)" stopOpacity={0.6} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="4 4" />
          <XAxis
            dataKey="year"
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            tickFormatter={(v) => (v === 0 ? "Now" : `${v}y`)}
            stroke="var(--muted-foreground)"
            fontSize={12}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            width={52}
            tickFormatter={(v) => formatCompact(v)}
            stroke="var(--muted-foreground)"
            fontSize={12}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ stroke: "var(--muted-foreground)", strokeWidth: 1 }} />
          <Area
            type="monotone"
            dataKey="principal"
            stackId="1"
            stroke="var(--chart-principal)"
            fill="url(#fillPrincipal)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="contributions"
            stackId="1"
            stroke="var(--chart-contributions)"
            fill="url(#fillContributions)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="interest"
            stackId="1"
            stroke="var(--chart-interest)"
            fill="url(#fillInterest)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
