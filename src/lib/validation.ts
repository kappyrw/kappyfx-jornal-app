import { z } from "zod"

const requiredNumber = (label: string) =>
  z.coerce
    .number({ message: `${label} is required` })
    .refine((v) => !Number.isNaN(v), { message: `${label} is required` })

export const tradeSchema = z.object({
  date: z.string().min(1, "Date is required"),
  pair: z
    .string()
    .min(1, "Pair is required")
    .transform((v) => v.trim().toUpperCase()),
  direction: z.enum(["Buy", "Sell"], { message: "Direction is required" }),
  entry: requiredNumber("Entry"),
  stopLoss: requiredNumber("Stop Loss"),
  takeProfit: requiredNumber("Take Profit"),
  risk: requiredNumber("Risk"),
  riskReward: z
    .string()
    .min(1, "Risk:Reward is required")
    .regex(/^\d+(\.\d+)?\s*:\s*\d+(\.\d+)?$/, "Use a format like 1:2"),
  result: z.enum(["Win", "Loss", "Breakeven"], { message: "Result is required" }),
  profitLoss: z.coerce
    .number()
    .refine((v) => !Number.isNaN(v), { message: "Enter a number" })
    .optional()
    .or(z.literal(undefined)),
  strategyScore: z.coerce
    .number()
    .int()
    .min(1, "Score must be 1-10")
    .max(10, "Score must be 1-10"),
  notes: z.string().optional(),
})

export type TradeFormValues = z.input<typeof tradeSchema>
export type TradeParsedValues = z.output<typeof tradeSchema>
