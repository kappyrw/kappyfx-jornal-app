import { Toaster } from "sonner"
import { TrendingUp } from "lucide-react"
import { TradingForm } from "@/components/TradingForm"

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Brand bar */}
      <header className="border-b border-border/70">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <TrendingUp className="h-5 w-5" />
            </span>
            <span className="font-serif text-2xl leading-none tracking-tight text-foreground">
              KappyFX
            </span>
          </div>
          <span className="hidden text-sm font-medium text-muted-foreground sm:block">
            Trading Journal
          </span>
        </div>
      </header>

      <main className="mx-auto flex max-w-[720px] flex-col px-4 py-10 sm:px-6 sm:py-14">
        {/* Hero */}
        <div className="mb-8 text-center">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Synced to Google Sheets
          </p>
          <h1 className="text-balance font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Log your trade,
            <br className="hidden sm:block" /> build your edge.
          </h1>
          <p className="mx-auto mt-3 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
            Record every entry, exit, and lesson. Hit save and it lands
            straight in your KappyFX journal.
          </p>
        </div>

        {/* Form card */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-xl shadow-black/[0.04] sm:p-8">
          <TradingForm />
        </div>

        <p className="mt-5 text-center text-xs text-muted-foreground">
          Fields marked with <span className="text-destructive">*</span> are required.
          <span className="mx-1.5 text-border">•</span>
          KappyFX Trading Journal
        </p>
      </main>

      <Toaster position="top-center" richColors />
    </div>
  )
}
