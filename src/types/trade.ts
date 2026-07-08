export type Direction = "Buy" | "Sell"
export type Result = "Win" | "Loss" | "Breakeven"

export interface Trade {
  date: string
  pair: string
  direction: Direction
  entry: number
  stopLoss: number
  takeProfit: number
  risk: number
  riskReward: string
  result: Result
  profitLoss: number
  strategyScore: number
  notes: string
}
