export type CompoundFrequency = "annually" | "semiannually" | "quarterly" | "monthly" | "daily"

export const FREQUENCY_OPTIONS: { label: string; value: CompoundFrequency; periods: number }[] = [
  { label: "Annually", value: "annually", periods: 1 },
  { label: "Semi-annually", value: "semiannually", periods: 2 },
  { label: "Quarterly", value: "quarterly", periods: 4 },
  { label: "Monthly", value: "monthly", periods: 12 },
  { label: "Daily", value: "daily", periods: 365 },
]

export interface CalculatorInput {
  principal: number
  monthlyContribution: number
  annualRate: number // percent, e.g. 7 for 7%
  years: number
  frequency: CompoundFrequency
}

export interface YearlyPoint {
  year: number
  principal: number
  contributions: number
  interest: number
  balance: number
}

export interface CompoundResult {
  data: YearlyPoint[]
  futureValue: number
  totalContributions: number
  totalInterest: number
  totalInvested: number
}

function periodsFor(frequency: CompoundFrequency): number {
  return FREQUENCY_OPTIONS.find((f) => f.value === frequency)?.periods ?? 12
}

/**
 * Computes compound growth with regular monthly contributions.
 * Interest compounds `n` times per year; contributions are added monthly.
 */
export function calculateCompoundInterest(input: CalculatorInput): CompoundResult {
  const { principal, monthlyContribution, annualRate, years, frequency } = input

  const n = periodsFor(frequency)
  const rate = annualRate / 100
  const data: YearlyPoint[] = []

  // Simulate month-by-month for accurate contribution timing.
  let balance = principal
  let contributionsToDate = 0
  const monthlyRate = Math.pow(1 + rate / n, n / 12) - 1

  // Year 0 baseline
  data.push({
    year: 0,
    principal,
    contributions: 0,
    interest: 0,
    balance: principal,
  })

  for (let month = 1; month <= years * 12; month++) {
    balance = balance * (1 + monthlyRate) + monthlyContribution
    contributionsToDate += monthlyContribution

    if (month % 12 === 0) {
      const year = month / 12
      const interest = balance - principal - contributionsToDate
      data.push({
        year,
        principal,
        contributions: contributionsToDate,
        interest: Math.max(0, interest),
        balance,
      })
    }
  }

  const totalContributions = monthlyContribution * years * 12
  const totalInvested = principal + totalContributions
  const futureValue = balance
  const totalInterest = Math.max(0, futureValue - totalInvested)

  return {
    data,
    futureValue,
    totalContributions,
    totalInterest,
    totalInvested,
  }
}

export function formatCurrency(value: number, maximumFractionDigits = 0): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits,
  }).format(value)
}

export function formatCompact(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value)
}
