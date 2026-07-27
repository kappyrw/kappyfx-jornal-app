import { Controller, useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { RotateCcw } from "lucide-react"
import { toast } from "sonner"

import {
  tradeSchema,
  type TradeFormValues,
  type TradeParsedValues,
} from "@/lib/validation"

import { saveTrade } from "@/services/googleSheets"

import { FormField } from "@/components/FormField"
import { SubmitButton } from "@/components/SubmitButton"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const defaultValues: TradeFormValues = {
  date: new Date().toISOString().slice(0, 10),

  pair: "",

  direction: undefined as unknown as TradeFormValues["direction"],

  entry: undefined,

  stopLoss: undefined,

  takeProfit: undefined,

  risk: undefined,

  riskReward: "",

  result: undefined as unknown as TradeFormValues["result"],

  profitLoss: undefined,

  strategyScore: undefined,

  noTradeReason: "",

  notes: "",
}

const pairs = [
  "EURUSD",
  "GBPUSD",
  "USDJPY",
  "USDCHF",
  "USDCAD",
  "AUDUSD",
  "NZDUSD",
  "EURGBP",
  "EURJPY",
  "GBPJPY",
  "XAUUSD",
  "XAGUSD",
  "BTCUSD",
  "ETHUSD",
  "NAS100",
  "US30",
]

export function TradingForm() {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TradeFormValues>({
    resolver: zodResolver(tradeSchema),
    defaultValues,
  })

  const direction = useWatch({
    control,
    name: "direction",
  })

  const isNoTrade = direction === "No Trade"

  const onSubmit = async (values: TradeFormValues) => {
    try {
      await saveTrade(values as TradeParsedValues)

      toast.success("Trade saved successfully!")

      reset(defaultValues)
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Unable to save trade."
      )
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
      noValidate
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

        <FormField
          label="Date"
          htmlFor="date"
          required
          error={errors.date?.message}
        >
          <Input
            id="date"
            type="date"
            {...register("date")}
          />
        </FormField>

        <FormField
          label="Pair"
          required
          error={errors.pair?.message}
        >
          <Controller
            control={control}
            name="pair"
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose Pair" />
                </SelectTrigger>

                <SelectContent>
                  {pairs.map((pair) => (
                    <SelectItem
                      key={pair}
                      value={pair}
                    >
                      {pair}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </FormField>

        <FormField
          label="Direction"
          required
          error={errors.direction?.message}
        >
          <Controller
            control={control}
            name="direction"
            render={({ field }) => (
              <Select
                value={field.value ?? ""}
                onValueChange={field.onChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose Direction" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="Buy">
                    📈 Buy
                  </SelectItem>

                  <SelectItem value="Sell">
                    📉 Sell
                  </SelectItem>

                  <SelectItem value="No Trade">
                    🚫 No Trade
                  </SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </FormField>

        <FormField
          label="Result"
          required
          error={errors.result?.message}
        >
          <Controller
            control={control}
            name="result"
            render={({ field }) => (
              <Select
                value={field.value ?? ""}
                onValueChange={field.onChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose Result" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="Win">
                    ✅ Win
                  </SelectItem>

                  <SelectItem value="Loss">
                    ❌ Loss
                  </SelectItem>

                  <SelectItem value="Breakeven">
                    ⚖️ Breakeven
                  </SelectItem>

                  <SelectItem value="No Trade">
                    🚫 No Trade
                  </SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </FormField>

        <FormField
          label="Entry"
          htmlFor="entry"
          error={errors.entry?.message}
        >
          <Input
            id="entry"
            type="number"
            step="any"
            placeholder="Optional"
            disabled={isNoTrade}
            {...register("entry")}
          />
        </FormField>

        <FormField
          label="Stop Loss"
          htmlFor="stopLoss"
          error={errors.stopLoss?.message}
        >
          <Input
            id="stopLoss"
            type="number"
            step="any"
            placeholder="Optional"
            disabled={isNoTrade}
            {...register("stopLoss")}
          />
        </FormField>

        <FormField
          label="Take Profit"
          htmlFor="takeProfit"
          error={errors.takeProfit?.message}
        >
          <Input
            id="takeProfit"
            type="number"
            step="any"
            placeholder="Optional"
            disabled={isNoTrade}
            {...register("takeProfit")}
          />
        </FormField>

        <FormField
          label="Risk ($)"
          htmlFor="risk"
          error={errors.risk?.message}
        >
          <Input
            id="risk"
            type="number"
            step="any"
            placeholder="Optional"
            disabled={isNoTrade}
            {...register("risk")}
          />
        </FormField>

                <FormField
          label="Risk : Reward"
          htmlFor="riskReward"
          error={errors.riskReward?.message}
        >
          <Input
            id="riskReward"
            placeholder="Optional (e.g. 1:2)"
            disabled={isNoTrade}
            {...register("riskReward")}
          />
        </FormField>

        <FormField
          label="Profit / Loss ($)"
          htmlFor="profitLoss"
          error={errors.profitLoss?.message}
        >
          <Input
            id="profitLoss"
            type="number"
            step="any"
            placeholder="Optional"
            disabled={isNoTrade}
            {...register("profitLoss")}
          />
        </FormField>

        <FormField
          label="Strategy Score"
          error={errors.strategyScore?.message}
        >
          <Controller
            control={control}
            name="strategyScore"
            render={({ field }) => (
              <Select
                value={field.value ? String(field.value) : ""}
                onValueChange={field.onChange}
                disabled={isNoTrade}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Rate your setup (1-10)" />
                </SelectTrigger>

                <SelectContent>
                  {Array.from({ length: 10 }, (_, i) => (
                    <SelectItem
                      key={i + 1}
                      value={String(i + 1)}
                    >
                      {i + 1}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </FormField>

        {isNoTrade && (
          <FormField
            label="Reason for No Trade"
            error={errors.noTradeReason?.message}
            className="sm:col-span-2"
          >
            <Controller
              control={control}
              name="noTradeReason"
              render={({ field }) => (
                <Select
                  value={field.value ?? ""}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select reason" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="No valid setup">
                      No Valid Setup
                    </SelectItem>

                    <SelectItem value="News">
                      High Impact News
                    </SelectItem>

                    <SelectItem value="Outside Session">
                      Outside Trading Session
                    </SelectItem>

                    <SelectItem value="Missed Entry">
                      Missed Entry
                    </SelectItem>

                    <SelectItem value="Risk Management">
                      Risk Management
                    </SelectItem>

                    <SelectItem value="Personal Decision">
                      Personal Decision
                    </SelectItem>

                    <SelectItem value="Other">
                      Other
                    </SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </FormField>
        )}

      </div>
      <FormField
  label="Trading Session"
  error={errors.session?.message}
>
  <Controller
    control={control}
    name="session"
    render={({ field }) => (
      <Select
        value={field.value ?? ""}
        onValueChange={field.onChange}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select Trading Session" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="London">
            🇬🇧 London Session
          </SelectItem>

          <SelectItem value="New York">
            🇺🇸 New York Session
          </SelectItem>

          <SelectItem value="London & New York">
            🌍 London / New York Overlap
          </SelectItem>

          <SelectItem value="Asian">
            🌏 Asian Session
          </SelectItem>

          <SelectItem value="No Trade">
            🚫 No Trade
          </SelectItem>
        </SelectContent>
      </Select>
    )}
  />
</FormField>

      <FormField
        label="Trading Notes"
        htmlFor="notes"
        error={errors.notes?.message}
      >
        <Textarea
          id="notes"
          rows={5}
          placeholder={
            isNoTrade
              ? "Why didn't you take a trade today?"
              : "Describe your analysis, emotions, execution, lessons learned..."
          }
          {...register("notes")}
        />
      </FormField>

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">

        <Button
          type="button"
          variant="outline"
          className="flex-1"
          onClick={() => reset(defaultValues)}
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Clear Form
        </Button>

        <SubmitButton
          isSubmitting={isSubmitting}
        />

      </div>
    </form>
  )
}