"use client"

import { useState, useCallback } from "react"
import { CreditCard, CheckCircle2, XCircle, Info } from "lucide-react"
import { cn } from "@/lib/utils"

type CardType = "visa" | "mastercard" | "amex" | "discover" | "unknown"

interface ValidationResult {
  isValid: boolean
  cardType: CardType
  formattedNumber: string
}

// Luhn Algorithm implementation
function luhnCheck(cardNumber: string): boolean {
  const digits = cardNumber.replace(/\D/g, "")
  if (digits.length === 0) return false

  let sum = 0
  let isEven = false

  // Loop through values starting from the rightmost
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i], 10)

    if (isEven) {
      digit *= 2
      if (digit > 9) {
        digit -= 9
      }
    }

    sum += digit
    isEven = !isEven
  }

  return sum % 10 === 0
}

// Detect card type based on card number prefix
function detectCardType(cardNumber: string): CardType {
  const cleanNumber = cardNumber.replace(/\D/g, "")

  if (/^4/.test(cleanNumber)) return "visa"
  if (/^5[1-5]/.test(cleanNumber) || /^2[2-7]/.test(cleanNumber)) return "mastercard"
  if (/^3[47]/.test(cleanNumber)) return "amex"
  if (/^6(?:011|5)/.test(cleanNumber)) return "discover"

  return "unknown"
}

// Format card number with spaces
function formatCardNumber(value: string, cardType: CardType): string {
  const digits = value.replace(/\D/g, "")

  if (cardType === "amex") {
    // AMEX: 4-6-5 format
    return digits
      .slice(0, 15)
      .replace(/(\d{4})(\d{0,6})(\d{0,5})/, (_, p1, p2, p3) => {
        let result = p1
        if (p2) result += " " + p2
        if (p3) result += " " + p3
        return result
      })
      .trim()
  }

  // Default: 4-4-4-4 format
  return digits
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ")
    .trim()
}

// Get valid card length based on card type
function getExpectedLength(cardType: CardType): number {
  if (cardType === "amex") return 15
  return 16
}

const cardTypeInfo: Record<CardType, { name: string; textColor: string; bgGradient: string }> = {
  visa: { 
    name: "VISA", 
    textColor: "text-white", 
    bgGradient: "bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900" 
  },
  mastercard: { 
    name: "MASTERCARD", 
    textColor: "text-white", 
    bgGradient: "bg-gradient-to-br from-orange-500 via-red-500 to-red-700" 
  },
  amex: { 
    name: "AMERICAN EXPRESS", 
    textColor: "text-white", 
    bgGradient: "bg-gradient-to-br from-cyan-500 via-blue-500 to-blue-700" 
  },
  discover: { 
    name: "DISCOVER", 
    textColor: "text-white", 
    bgGradient: "bg-gradient-to-br from-amber-500 via-orange-500 to-orange-700" 
  },
  unknown: { 
    name: "CARD", 
    textColor: "text-foreground", 
    bgGradient: "bg-gradient-to-br from-secondary to-card" 
  },
}

export function CreditCardValidator() {
  const [cardNumber, setCardNumber] = useState("")
  const [validation, setValidation] = useState<ValidationResult | null>(null)
  const [isFocused, setIsFocused] = useState(false)
  const [hasValidated, setHasValidated] = useState(false)

  const validateCard = useCallback((value: string) => {
    const cleanNumber = value.replace(/\D/g, "")
    const cardType = detectCardType(cleanNumber)
    const formattedNumber = formatCardNumber(value, cardType)
    const expectedLength = getExpectedLength(cardType)

    if (cleanNumber.length === expectedLength) {
      const isValid = luhnCheck(cleanNumber)
      return { isValid, cardType, formattedNumber }
    } else if (cleanNumber.length > 0) {
      return { isValid: false, cardType, formattedNumber }
    }
    return null
  }, [])

  const handleValidateClick = () => {
    const result = validateCard(cardNumber)
    setValidation(result)
    setHasValidated(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    // Only allow digits and spaces
    const sanitized = value.replace(/[^\d\s]/g, "")
    const cardType = detectCardType(sanitized)
    const formatted = formatCardNumber(sanitized, cardType)
    setCardNumber(formatted)
    // Reset validation when input changes
    if (hasValidated) {
      setHasValidated(false)
      setValidation(null)
    }
  }

  const handleClear = () => {
    setCardNumber("")
    setValidation(null)
    setHasValidated(false)
  }

  const cleanNumber = cardNumber.replace(/\D/g, "")
  const cardType = detectCardType(cleanNumber)
  const expectedLength = getExpectedLength(cardType)
  const hasFullLength = cleanNumber.length === expectedLength
  const showResult = hasValidated && validation

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Card Preview */}
      <div
        className={cn(
          "relative mb-8 p-6 rounded-2xl shadow-xl transition-all duration-300 overflow-hidden",
          cardTypeInfo[cardType].bgGradient,
          showResult && validation?.isValid && "ring-4 ring-success/50",
          showResult && !validation?.isValid && "ring-4 ring-destructive/50"
        )}
      >
        {/* Card shine effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="relative">
          <div className="flex items-center justify-between mb-8">
            <CreditCard className={cn("h-10 w-10", cardType === "unknown" ? "text-muted-foreground" : "text-white/80")} />
            <span
              className={cn(
                "text-lg font-bold tracking-widest",
                cardTypeInfo[cardType].textColor
              )}
            >
              {cardTypeInfo[cardType].name}
            </span>
          </div>
          
          <div
            className={cn(
              "font-mono text-2xl md:text-3xl tracking-wider mb-6",
              cardType === "unknown" 
                ? (cardNumber ? "text-foreground" : "text-muted-foreground")
                : "text-white"
            )}
          >
            {cardNumber || "•••• •••• •••• ••••"}
          </div>
          
          <div className="flex items-center justify-between">
            <div className={cn(
              "text-xs uppercase tracking-wide",
              cardType === "unknown" ? "text-muted-foreground" : "text-white/70"
            )}>
              Card Number
            </div>
            <div className={cn(
              "text-sm font-medium",
              cardType === "unknown" ? "text-muted-foreground" : "text-white/70"
            )}>
              {cleanNumber.length}/{expectedLength}
            </div>
          </div>
        </div>
      </div>

      {/* Input Field */}
      <div className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-foreground uppercase tracking-wide mb-2 block">
            Enter Card Number
          </span>
          <div className="relative">
            <input
              type="text"
              inputMode="numeric"
              autoComplete="cc-number"
              value={cardNumber}
              onChange={handleChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              maxLength={19}
              placeholder="1234 5678 9012 3456"
              className={cn(
                "w-full px-4 py-4 bg-input border rounded-lg",
                "text-lg font-mono tracking-wider",
                "placeholder:text-muted-foreground/50",
                "focus:outline-none focus:ring-2 transition-all",
                showResult && validation?.isValid
                  ? "border-success/50 focus:ring-success/30"
                  : showResult && !validation?.isValid
                  ? "border-destructive/50 focus:ring-destructive/30"
                  : "border-border focus:ring-primary/30 focus:border-primary/50"
              )}
              aria-label="Credit card number"
              aria-describedby="validation-result"
            />
          </div>
        </label>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleValidateClick}
            disabled={cleanNumber.length === 0}
            className={cn(
              "flex-1 py-3 px-6 rounded-lg font-medium text-base transition-all",
              "bg-primary text-primary-foreground",
              "hover:opacity-90 active:scale-[0.98]",
              "disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100"
            )}
          >
            Validate Card
          </button>
          {cardNumber && (
            <button
              type="button"
              onClick={handleClear}
              className={cn(
                "py-3 px-6 rounded-lg font-medium text-base transition-all",
                "bg-secondary text-secondary-foreground border border-border",
                "hover:bg-secondary/80 active:scale-[0.98]"
              )}
            >
              Clear
            </button>
          )}
        </div>

        {/* Validation Result */}
        <div
          id="validation-result"
          className={cn(
            "flex items-center gap-3 p-4 rounded-lg transition-all duration-300",
            showResult
              ? validation?.isValid
                ? "bg-success/10 border border-success/30"
                : "bg-destructive/10 border border-destructive/30"
              : "bg-secondary border border-border"
          )}
          role="status"
          aria-live="polite"
        >
          {showResult ? (
            validation?.isValid ? (
              <>
                <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
                <div>
                  <p className="font-medium text-success">Valid Card Number</p>
                  <p className="text-sm text-muted-foreground">
                    This {cardTypeInfo[cardType].name} card number passes the
                    Luhn Algorithm check.
                  </p>
                </div>
              </>
            ) : (
              <>
                <XCircle className="h-5 w-5 text-destructive shrink-0" />
                <div>
                  <p className="font-medium text-destructive">
                    Invalid Card Number
                  </p>
                  <p className="text-sm text-muted-foreground">
                    This card number does not pass the Luhn Algorithm
                    validation.
                  </p>
                </div>
              </>
            )
          ) : (
            <>
              <Info className="h-5 w-5 text-muted-foreground shrink-0" />
              <p className="text-sm text-muted-foreground">
                Enter a complete card number to validate using the Luhn
                Algorithm.
              </p>
            </>
          )}
        </div>
      </div>

      {/* Algorithm Info */}
      <div className="mt-8 p-4 rounded-lg bg-secondary/50 border border-border">
        <h3 className="text-sm font-medium text-foreground mb-2">
          How the Luhn Algorithm Works
        </h3>
        <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
          <li>Starting from the right, double every second digit</li>
          <li>If doubling results in a number greater than 9, subtract 9</li>
          <li>Sum all the digits</li>
          <li>If the total is divisible by 10, the number is valid</li>
        </ol>
      </div>
    </div>
  )
}
