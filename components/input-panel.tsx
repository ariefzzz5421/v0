"use client"

import { type CalculatorInput, type CompoundFrequency, FREQUENCY_OPTIONS } from "@/lib/compound"

interface InputPanelProps {
  input: CalculatorInput
  onChange: (patch: Partial<CalculatorInput>) => void
}

function NumberField({
  label,
  prefix,
  suffix,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string
  prefix?: string
  suffix?: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
}) {
  const clamp = (v: number) => Math.min(max, Math.max(min, v))

  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</label>
      <div className="flex items-center rounded-xl border border-border bg-input px-3.5 focus-within:ring-2 focus-within:ring-ring">
        {prefix && <span className="pr-1 text-sm text-muted-foreground">{prefix}</span>}
        <input
          type="number"
          inputMode="decimal"
          value={Number.isNaN(value) ? "" : value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(clamp(Number(e.target.value)))}
          className="w-full bg-transparent py-3 text-base font-medium text-foreground outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        {suffix && <span className="pl-1 text-sm text-muted-foreground">{suffix}</span>}
      </div>
      <input
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={`${label} slider`}
        className="mt-0.5 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-muted accent-[var(--foreground)]"
      />
    </div>
  )
}

export function InputPanel({ input, onChange }: InputPanelProps) {
  return (
    <div className="rounded-3xl border border-border bg-card p-6 sm:p-7">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Your plan</h2>
      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <NumberField
          label="Initial investment"
          prefix="$"
          value={input.principal}
          min={0}
          max={1_000_000}
          step={500}
          onChange={(v) => onChange({ principal: v })}
        />
        <NumberField
          label="Monthly contribution"
          prefix="$"
          value={input.monthlyContribution}
          min={0}
          max={20_000}
          step={50}
          onChange={(v) => onChange({ monthlyContribution: v })}
        />
        <NumberField
          label="Annual return rate"
          suffix="%"
          value={input.annualRate}
          min={0}
          max={20}
          step={0.1}
          onChange={(v) => onChange({ annualRate: v })}
        />
        <NumberField
          label="Time horizon"
          suffix="yrs"
          value={input.years}
          min={1}
          max={50}
          step={1}
          onChange={(v) => onChange({ years: v })}
        />
      </div>

      <div className="mt-5 flex flex-col gap-2">
        <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Compound frequency
        </label>
        <div className="flex flex-wrap gap-2">
          {FREQUENCY_OPTIONS.map((opt) => {
            const active = input.frequency === opt.value
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange({ frequency: opt.value as CompoundFrequency })}
                className={`rounded-full border px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-input text-muted-foreground hover:text-foreground"
                }`}
              >
                {opt.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
