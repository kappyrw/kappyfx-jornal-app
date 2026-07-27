import { Toaster } from "sonner";
import { TrendingUp } from "lucide-react";
import { TradingForm } from "@/components/TradingForm";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/70">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <TrendingUp className="h-5 w-5" />
            </span>

            <div>
              <h1 className="font-serif text-2xl font-semibold tracking-tight">
                KappyFX
              </h1>
              <p className="text-xs text-muted-foreground">
                Professional Trading Journal
              </p>
            </div>
          </div>

          <span className="hidden rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground sm:block">
            Google Sheets Sync
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto flex max-w-[720px] flex-col px-4 py-10 sm:px-6 sm:py-14">

        {/* Hero */}
        <section className="mb-8 text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1 text-xs font-medium text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Automatically synced to Google Sheets
          </p>

          <h2 className="text-balance font-serif text-4xl tracking-tight sm:text-5xl">
            Every trading day
            <br className="hidden sm:block" />
            deserves to be recorded.
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Log every trade, every breakeven, and even the days when you stayed
            out because no valid setup appeared. Consistency builds discipline.
          </p>
        </section>

        {/* Form */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-xl shadow-black/5 sm:p-8">
          <TradingForm />
        </section>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Required fields are marked with{" "}
          <span className="text-destructive">*</span>.
          <span className="mx-2">•</span>
          Record Wins, Losses, Breakeven & No Trade Days.
        </p>

      </main>

      <Toaster position="top-center" richColors />
    </div>
  );
}