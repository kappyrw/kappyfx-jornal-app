import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { RotateCcw } from "lucide-react"

import { tradeSchema, type TradeFormValues, type TradeParsedValues } from "@/lib/validation"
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
  entry: "" as unknown as number,
  stopLoss: "" as unknown as number,
  takeProfit: "" as unknown as number,
  risk: "" as unknown as number,
  riskReward: "",
  result: undefined as unknown as TradeFormValues["result"],
  profitLoss: "" as unknown as number,
  strategyScore: "" as unknown as number,
  notes: "",
}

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

  const onSubmit = async (values: TradeFormValues) => {
    try {
      await saveTrade(values as unknown as TradeParsedValues)
      toast.success("Trade saved to your Google Sheet!")
      reset(defaultValues)
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      toast.error(message)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <FormField label="Date" htmlFor="date" required error={errors.date?.message}>
          <Input id="date" type="date" {...register("date")} />
        </FormField>

        <FormField label="Pair" htmlFor="pair" required error={errors.pair?.message}>
          <Input id="pair" placeholder="EURUSD, GBPUSD, XAUUSD" {...register("pair")} />
        </FormField>

        <FormField label="Direction" required error={errors.direction?.message}>
          <Controller
            control={control}
            name="direction"
            render={({ field }) => (
              <Select value={field.value ?? ""} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select direction" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Buy">Buy</SelectItem>
                  <SelectItem value="Sell">Sell</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </FormField>

        <FormField label="Result" required error={errors.result?.message}>
          <Controller
            control={control}
            name="result"
            render={({ field }) => (
              <Select value={field.value ?? ""} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select result" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Win">Win</SelectItem>
                  <SelectItem value="Loss">Loss</SelectItem>
                  <SelectItem value="Breakeven">Breakeven</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </FormField>

        <FormField label="Entry" htmlFor="entry" required error={errors.entry?.message}>
          <Input id="entry" type="number" step="any" placeholder="0.00" {...register("entry")} />
        </FormField>

        <FormField label="Stop Loss (SL)" htmlFor="stopLoss" required error={errors.stopLoss?.message}>
          <Input id="stopLoss" type="number" step="any" placeholder="0.00" {...register("stopLoss")} />
        </FormField>

        <FormField label="Take Profit (TP)" htmlFor="takeProfit" required error={errors.takeProfit?.message}>
          <Input id="takeProfit" type="number" step="any" placeholder="0.00" {...register("takeProfit")} />
        </FormField>

        <FormField label="Risk ($)" htmlFor="risk" required error={errors.risk?.message}>
          <Input id="risk" type="number" step="any" placeholder="0.00" {...register("risk")} />
        </FormField>

        <FormField label="Risk:Reward (RR)" htmlFor="riskReward" required error={errors.riskReward?.message}>
          <Input id="riskReward" placeholder="1:2, 1:3, 1:5" {...register("riskReward")} />
        </FormField>

        <FormField label="Profit/Loss ($)" htmlFor="profitLoss" error={errors.profitLoss?.message}>
          <Input id="profitLoss" type="number" step="any" placeholder="0.00" {...register("profitLoss")} />
        </FormField>

        <FormField
          label="Strategy Score"
          className="sm:col-span-2"
          error={errors.strategyScore?.message}
        >
          <Controller
            control={control}
            name="strategyScore"
            render={({ field }) => (
              <Select
                value={field.value ? String(field.value) : ""}
                onValueChange={field.onChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Rate 1 - 10" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                    <SelectItem key={n} value={String(n)}>
                      {n}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </FormField>
      </div>

      <FormField label="Notes" htmlFor="notes" error={errors.notes?.message}>
        <Textarea
          id="notes"
          rows={4}
          placeholder="Trade rationale, emotions, market conditions..."
          {...register("notes")}
        />
      </FormField>

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
        <Button
          type="button"
          variant="outline"
          onClick={() => reset(defaultValues)}
          className="flex-1"
        >
          <RotateCcw className="h-4 w-4" />
          Clear Form
        </Button>
        <SubmitButton isSubmitting={isSubmitting} />
      </div>
    </form>
  )
}
