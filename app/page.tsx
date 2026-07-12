import { Calculator } from "@/components/calculator"

export default function Page() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <header className="mb-8 flex items-start justify-between gap-4 sm:mb-10">
        <div className="flex items-center gap-3">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground"
            aria-hidden="true"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 3v18h18" />
              <path d="m19 9-5 5-4-4-3 3" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Compound Interest</h1>
            <p className="text-sm text-muted-foreground">Watch your investment grow over time</p>
          </div>
        </div>
      </header>

      <Calculator />

      <footer className="mt-10 text-pretty text-xs text-muted-foreground">
        Projections are estimates for illustration only and assume a constant rate of return. Actual
        investment returns vary and are not guaranteed.
      </footer>
    </main>
  )
}
