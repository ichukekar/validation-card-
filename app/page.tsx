import { CreditCardValidator } from "@/components/credit-card-validator"
import { CreditCard } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center gap-3">
          <CreditCard className="h-6 w-6 text-foreground" />
          <span className="font-semibold text-foreground tracking-tight">
            Card Validator
          </span>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Credit Card Validation Tool
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Instantly verify credit card numbers using the Luhn Algorithm.
            Enter your card number below to check if it&apos;s valid.
          </p>
        </div>

        <CreditCardValidator />

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="p-6 rounded-xl border border-border bg-card">
            <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mb-4">
              <svg
                className="w-5 h-5 text-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-foreground mb-2">
              Instant Validation
            </h3>
            <p className="text-sm text-muted-foreground">
              Get real-time feedback as you type your card number.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-border bg-card">
            <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mb-4">
              <svg
                className="w-5 h-5 text-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-foreground mb-2">
              Luhn Algorithm
            </h3>
            <p className="text-sm text-muted-foreground">
              Industry-standard validation used by all major card networks.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-border bg-card">
            <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mb-4">
              <svg
                className="w-5 h-5 text-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-foreground mb-2">
              Card Detection
            </h3>
            <p className="text-sm text-muted-foreground">
              Automatically detects Visa, Mastercard, Amex, and Discover.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border mt-auto">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>
            This tool validates card number format only. It does not verify
            account status or process payments.
          </p>
        </div>
      </footer>
    </main>
  )
}
