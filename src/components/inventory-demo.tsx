"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const markets = [
  {
    id: "goa",
    label: "Goa, Dec",
    destination: "Goa",
    period: "December",
    p10: [46, 52, 58, 63, 70, 76, 82],
    p50: [68, 76, 84, 92, 101, 110, 118],
    p90: [88, 98, 109, 121, 134, 147, 159],
  },
  {
    id: "dubai",
    label: "Dubai, Jan",
    destination: "Dubai",
    period: "January",
    p10: [42, 47, 53, 58, 64, 69, 75],
    p50: [62, 69, 77, 85, 94, 102, 111],
    p90: [82, 91, 101, 112, 124, 137, 149],
  },
  {
    id: "bali",
    label: "Bali, Feb",
    destination: "Bali",
    period: "February",
    p10: [39, 45, 50, 56, 61, 67, 73],
    p50: [58, 65, 73, 81, 89, 98, 107],
    p90: [78, 87, 97, 108, 120, 132, 145],
  },
  {
    id: "jaipur",
    label: "Jaipur, Nov",
    destination: "Jaipur",
    period: "November",
    p10: [34, 40, 45, 51, 56, 62, 68],
    p50: [51, 58, 66, 74, 82, 91, 100],
    p90: [70, 79, 89, 100, 112, 124, 137],
  },
  {
    id: "phuket",
    label: "Phuket, Mar",
    destination: "Phuket",
    period: "March",
    p10: [31, 36, 42, 47, 53, 58, 64],
    p50: [47, 54, 61, 69, 77, 86, 95],
    p90: [65, 74, 84, 95, 107, 119, 132],
  },
] as const;

const baseBuys = [
  { id: "goa", profit: 0.42, cost: 3.4, riskExposure: 0.8 },
  { id: "dubai", profit: 0.35, cost: 2.8, riskExposure: 1.15 },
  { id: "bali", profit: 0.28, cost: 2.3, riskExposure: 1.3 },
  { id: "jaipur", profit: 0.21, cost: 1.8, riskExposure: 1.05 },
  { id: "phuket", profit: 0.14, cost: 1.4, riskExposure: 1.55 },
] as const;

type MarketId = (typeof markets)[number]["id"];

function riskLabel(risk: number) {
  if (risk < 34) return "Conservative";
  if (risk < 67) return "Balanced";
  return "Growth";
}

function firstSliderValue(value: number | readonly number[]) {
  return Array.isArray(value) ? value[0] : value;
}

function toPoints(values: readonly number[]) {
  return values
    .map((value, index) => `${52 + index * 88},${206 - (value / 170) * 174}`)
    .join(" ");
}

function toReversedPoints(values: readonly number[]) {
  return [...values]
    .reverse()
    .map((value, reverseIndex) => {
      const index = values.length - 1 - reverseIndex;
      return `${52 + index * 88},${206 - (value / 170) * 174}`;
    })
    .join(" ");
}

export function InventoryDemo() {
  const [marketId, setMarketId] = useState<MarketId>("goa");
  const [budget, setBudget] = useState(12);
  const [risk, setRisk] = useState(55);

  const selectedMarket = markets.find((market) => market.id === marketId) ?? markets[0];

  const buys = baseBuys.map((buy) => {
    const market = markets.find((item) => item.id === buy.id) ?? markets[0];
    const riskAdjustment =
      1 + ((55 - risk) * (1.2 - buy.riskExposure)) / 500;
    const focusBoost = buy.id === marketId && marketId !== "goa" ? 1.35 : 1;
    const riskPreference =
      1 + ((55 - risk) * (1 - buy.riskExposure)) / 100;

    return {
      ...buy,
      market,
      score: buy.profit * riskAdjustment * focusBoost,
      idealAllocation: buy.cost * riskPreference,
    };
  });
  const totalIdeal = buys.reduce((total, buy) => total + buy.idealAllocation, 0);
  const rankedBuys = buys
    .map((buy) => ({
      ...buy,
      allocation: budget * (buy.idealAllocation / totalIdeal),
    }))
    .sort((a, b) => b.score - a.score);

  const maxScore = Math.max(...rankedBuys.map((buy) => buy.score));
  const forecastTotal = selectedMarket.p50.reduce((total, value) => total + value, 0);
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  function resetControls() {
    setMarketId("goa");
    setBudget(12);
    setRisk(55);
  }

  return (
    <div className="overflow-hidden rounded-[28px] border border-border bg-white shadow-[0_30px_90px_rgb(16_36_58/0.1)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-7">
        <div className="flex items-center gap-3">
          <BrandMark compact />
          <div>
            <p className="text-sm font-semibold text-navy">Inventory copilot</p>
            <p className="text-xs text-muted-foreground">Buy planner</p>
          </div>
        </div>
        <Badge variant="secondary" className="gap-1.5 rounded-full bg-amber/12 px-3 py-1 text-amber-dark">
          <span className="size-1.5 rounded-full bg-amber" />
          Illustrative output
        </Badge>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_290px]">
        <div className="min-w-0 p-5 sm:p-7 lg:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="mb-1 text-xs font-semibold tracking-[0.16em] text-mint-dark uppercase">
                Recommended plan
              </p>
              <h3 className="text-2xl font-semibold tracking-[-0.035em] text-navy sm:text-[28px]">
                {selectedMarket.destination} inventory, {selectedMarket.period}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Ranked by risk-adjusted profit per rupee.
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={resetControls}
              className="rounded-full text-muted-foreground hover:text-navy"
            >
              <RotateCcw className="size-3.5" />
              Reset
            </Button>
          </div>

          <div className="mt-7 grid gap-5 rounded-2xl border border-border bg-paper/70 p-4 sm:grid-cols-3 sm:p-5">
            <div className="space-y-2">
              <label htmlFor="focus-market" className="text-xs font-medium text-muted-foreground">Focus market</label>
              <Select value={marketId} onValueChange={(value) => value && setMarketId(value as MarketId)}>
                <SelectTrigger id="focus-market" aria-label="Focus market" className="h-10 w-full rounded-xl border-border bg-white text-navy shadow-none">
                  <SelectValue>
                    {(value: MarketId) => markets.find((market) => market.id === value)?.label}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {markets.map((market) => (
                    <SelectItem key={market.id} value={market.id}>
                      {market.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-medium text-muted-foreground">Budget</label>
                <span className="font-mono text-xs font-semibold text-navy">₹{budget}L</span>
              </div>
              <Slider
                value={[budget]}
                min={4}
                max={20}
                step={1}
                onValueChange={(value) => setBudget(firstSliderValue(value))}
                aria-label="Budget in lakh rupees"
                getAriaLabel={() => "Budget in lakh rupees"}
                className="[&_[data-slot=slider-range]]:bg-mint [&_[data-slot=slider-thumb]]:border-mint-dark"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>₹4L</span>
                <span>₹20L</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-medium text-muted-foreground">Risk appetite</label>
                <span className="text-xs font-semibold text-navy">{riskLabel(risk)}</span>
              </div>
              <Slider
                value={[risk]}
                min={0}
                max={100}
                step={5}
                onValueChange={(value) => setRisk(firstSliderValue(value))}
                aria-label="Risk appetite"
                getAriaLabel={() => "Risk appetite"}
                className="[&_[data-slot=slider-range]]:bg-mint [&_[data-slot=slider-thumb]]:border-mint-dark"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>Low</span>
                <span>High</span>
              </div>
            </div>
          </div>

          <Tabs defaultValue="buy-list" className="mt-7">
            <TabsList className="h-10 rounded-xl bg-muted p-1">
              <TabsTrigger value="buy-list" className="rounded-lg px-4 text-xs text-navy data-active:bg-white data-active:text-navy data-active:shadow-sm">
                Ranked buy list
              </TabsTrigger>
              <TabsTrigger value="forecast" className="rounded-lg px-4 text-xs text-navy data-active:bg-white data-active:text-navy data-active:shadow-sm">
                Demand range
              </TabsTrigger>
            </TabsList>

            <TabsContent value="buy-list" className="mt-5 outline-none">
              <div className="mb-3 grid grid-cols-[92px_minmax(0,1fr)_50px] items-center gap-3 px-2 text-[10px] font-semibold tracking-[0.1em] text-muted-foreground uppercase sm:grid-cols-[104px_minmax(0,1fr)_56px_78px]">
                <span>Market</span>
                <span>Profit / ₹</span>
                <span className="text-right">Score</span>
                <span className="hidden text-right sm:block">Allocate</span>
              </div>
              <ol aria-label="Ranked market recommendations" className="space-y-2">
                {rankedBuys.map((buy, index) => (
                  <li
                    key={buy.id}
                    data-testid={`buy-${buy.id}`}
                    className={cn(
                      "grid grid-cols-[92px_minmax(0,1fr)_50px] items-center gap-3 rounded-xl px-2 py-3 transition-colors sm:grid-cols-[104px_minmax(0,1fr)_56px_78px]",
                      buy.id === marketId && "bg-mint-pale/70",
                    )}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-navy">{buy.market.label}</p>
                      <p className="mt-0.5 text-[10px] text-muted-foreground">Rank {index + 1}</p>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                      <div
                        className="bar-grow h-full rounded-full bg-mint"
                        style={{ width: `${Math.max(8, (buy.score / maxScore) * 100)}%` }}
                      />
                    </div>
                    <span data-testid={`score-${buy.id}`} className="text-right font-mono text-xs font-semibold text-navy">
                      {buy.score.toFixed(2)}
                    </span>
                    <span data-testid={`allocation-${buy.id}`} className="hidden text-right font-mono text-xs text-muted-foreground sm:block">
                      ₹{buy.allocation.toFixed(1)}L
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-navy px-4 py-3 text-white">
                <div className="flex items-center gap-2 text-xs text-white/70">
                  <CheckCircle2 className="size-4 text-mint" />
                  Plan stays inside your budget
                </div>
                <span className="font-mono text-xs font-semibold text-mint">₹{budget.toFixed(1)}L allocated</span>
              </div>
            </TabsContent>

            <TabsContent value="forecast" className="mt-5 outline-none">
              <div className="rounded-2xl border border-border bg-paper/50 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-navy">{selectedMarket.destination} demand forecast</p>
                    <p className="mt-1 text-xs text-muted-foreground">Illustrative room nights · next 7 days</p>
                  </div>
                  <div className="flex items-center gap-4 text-[10px] text-muted-foreground">
                    <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-mint" />P50</span>
                    <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-navy-soft" />P90</span>
                    <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-slate-300" />P10</span>
                  </div>
                </div>
                <p className="mt-2 text-[11px] text-muted-foreground sm:hidden">Swipe horizontally to view all seven days.</p>
                <div
                  role="region"
                  aria-label="Seven-day demand forecast chart"
                  tabIndex={0}
                  className="-mx-1 mt-4 overflow-x-auto rounded-lg px-1 pb-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint-dark"
                >
                  <svg
                    viewBox="0 0 640 250"
                    role="img"
                    aria-label={`${selectedMarket.destination} P10, P50 and P90 demand forecast`}
                    className="w-full min-w-[600px] overflow-visible"
                  >
                  <defs>
                    <linearGradient id="forecast-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#35d3b1" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#35d3b1" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  {[32, 76, 120, 164, 208].map((y) => (
                    <line key={y} x1="40" x2="610" y1={y} y2={y} stroke="#e2e8f0" strokeWidth="1" />
                  ))}
                  <path
                    d={`M ${toPoints(selectedMarket.p90)} L ${toReversedPoints(selectedMarket.p10)} Z`}
                    fill="url(#forecast-fill)"
                  />
                  <polyline points={toPoints(selectedMarket.p90)} fill="none" stroke="#193a4f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <polyline points={toPoints(selectedMarket.p50)} fill="none" stroke="#20b99a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                  <polyline points={toPoints(selectedMarket.p10)} fill="none" stroke="#b7c4d1" strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round" strokeLinejoin="round" />
                  {days.map((day, index) => (
                    <text key={day} x={52 + index * 88} y="235" textAnchor="middle" fill="#5c6b7d" fontSize="11">
                      {day}
                    </text>
                  ))}
                  </svg>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-3">
                  {[
                    { label: "P10 downside", value: selectedMarket.p10.reduce((a, b) => a + b, 0), color: "text-muted-foreground" },
                    { label: "P50 expected", value: forecastTotal, color: "text-mint-dark" },
                    { label: "P90 upside", value: selectedMarket.p90.reduce((a, b) => a + b, 0), color: "text-navy" },
                  ].map((item) => (
                    <div key={item.label} className="rounded-xl bg-white p-3 ring-1 ring-border">
                      <p className="text-[10px] text-muted-foreground">{item.label}</p>
                      <p className={cn("mt-1 font-mono text-lg font-semibold", item.color)}>{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <aside className="border-t border-border bg-paper/70 p-5 sm:p-7 lg:border-t-0 lg:border-l">
          <div className="flex items-center gap-2">
            <TrendingUp className="size-4 text-mint-dark" />
            <p className="text-xs font-semibold tracking-[0.12em] text-navy uppercase">Backtest targets</p>
          </div>
          <p className="mt-3 text-xs leading-5 text-muted-foreground">
            Targets to validate against a baseline buy plan.
          </p>

          <div className="mt-5 space-y-3">
            {[
              {
                icon: ArrowUpRight,
                title: "Profit",
                description: "Beat baseline buy in backtest",
                tone: "bg-mint-pale text-mint-dark",
              },
              {
                icon: ArrowDownRight,
                title: "Sold-outs",
                description: "Fewer missed bookings",
                tone: "bg-amber/12 text-amber-dark",
              },
              {
                icon: ArrowDownRight,
                title: "Unsold stock",
                description: "Less dead inventory",
                tone: "bg-amber/12 text-amber-dark",
              },
            ].map((target) => (
              <div key={target.title} className="rounded-2xl border border-border bg-white p-4">
                <div className="flex items-start gap-3">
                  <span className={cn("grid size-9 shrink-0 place-items-center rounded-xl", target.tone)}>
                    <target.icon className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-navy">{target.title}</p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">{target.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Separator className="my-6" />

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-mint-dark" />
              <div>
                <p className="text-xs font-semibold text-navy">Supplier risk included</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">Sample supplier exposure is priced into this scenario.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Boxes className="mt-0.5 size-4 shrink-0 text-mint-dark" />
              <div>
                <p className="text-xs font-semibold text-navy">Sold-out correction</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">Censored demand is recovered before forecasting.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 size-4 shrink-0 text-mint-dark" />
              <div>
                <p className="text-xs font-semibold text-navy">Explainable ranking</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">Every buy is tied to profit, timing and available budget.</p>
              </div>
            </div>
          </div>

          <p className="mt-6 rounded-xl border border-dashed border-border bg-white/60 p-3 text-[10px] leading-5 text-muted-foreground">
            Prototype data only. Scenario controls use sample risk assumptions—not live supplier data.
          </p>
        </aside>
      </div>
    </div>
  );
}
