import { z } from "zod"

const optionalNumber = z.preprocess((value) => {
  if (value === "" || value === null || value === undefined) {
    return undefined
  }

  const num = Number(value)
  return Number.isNaN(num) ? undefined : num
}, z.number().optional())

export const tradeSchema = z.object({
  date: z.string().min(1, "Date is required"),

  pair: z
    .string()
    .min(1, "Pair is required")
    .transform((v) => v.trim().toUpperCase()),

  direction: z.enum(["Buy", "Sell", "No Trade"], {
    message: "Direction is required",
  }),

  entry: optionalNumber,

  stopLoss: optionalNumber,

  takeProfit: optionalNumber,

  risk: optionalNumber,

  riskReward: z.string().optional(),

  result: z.enum(
    ["Win", "Loss", "Breakeven", "No Trade"],
    {
      message: "Result is required",
    }
  ),

  profitLoss: optionalNumber,

  strategyScore: z.preprocess(
    (value) => {
      if (value === "" || value === undefined || value === null) {
        return undefined
      }

      return Number(value)
    },
    
    z
      .number()
      .int()
      .min(1, "Score must be between 1 and 10")
      .max(10, "Score must be between 1 and 10")
      .optional()
  ),
  session: z
  .enum([
    "London",
    "New York",
    "London & New York",
    "Asian",
    "No Trade",
  ])
  .optional(),

  noTradeReason: z.string().optional(),

  notes: z.string().optional(),
})


export type TradeFormValues = z.input<typeof tradeSchema>

export type TradeParsedValues = z.output<typeof tradeSchema>