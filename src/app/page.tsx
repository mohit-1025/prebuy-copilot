import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronRight,
  CircleDollarSign,
  Code2,
  Database,
  Hotel,
  Package,
  Plane,
  Plug,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Tag,
  Wallet,
} from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { InventoryDemo } from "@/components/inventory-demo";
import { ProductTour } from "@/components/product-tour";
import { SiteHeader } from "@/components/site-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const problems = [
  {
    icon: Search,
    label: "Demand blind spot",
    title: "Sold-outs hide real demand",
    description:
      "When availability hits zero, bookings stop. The signal disappears before the model can learn from it.",
  },
  {
    icon: Package,
    label: "Margin leak",
    title: "Unsold stock burns margin",
    description:
      "Buying too much ties up cash and turns forecast error into dead inventory that is expensive to move.",
  },
  {
    icon: Wallet,
    label: "Hidden exposure",
    title: "Budget ignores risk",
    description:
      "A high-profit buy can still be a poor choice when supplier reliability and contract terms are uncertain.",
  },
];

const steps = [
  {
    icon: Database,
    title: "Ingest",
    description: "Bookings, searches, events, weather.",
  },
  {
    icon: BarChart3,
    title: "Forecast",
    description: "Demand range: P10 / P50 / P90.",
  },
  {
    icon: Search,
    title: "Fix sold-outs",
    description: "Recover lost demand hidden by zero availability.",
  },
  {
    icon: Settings2,
    title: "Optimize",
    description: "Best buys under your maximum budget.",
  },
  {
    icon: Tag,
    title: "Price & time",
    description: "Buy price, timing and sell price.",
  },
];

const faqs = [
  {
    id: "live-data",
    question: "Is the dashboard showing live inventory data?",
    answer:
      "No. This website uses an interactive prototype with illustrative values so you can explore how the buy planner behaves. Production forecasts would use your bookings, availability, search and supplier data.",
  },
  {
    id: "sold-outs",
    question: "Why does PreBuy correct for sold-outs?",
    answer:
      "A sold-out room or seat produces no booking, but that does not mean there was no demand. PreBuy models this censored demand so the forecast does not mistake unavailable inventory for weak interest.",
  },
  {
    id: "data",
    question: "What data does the model need?",
    answer:
      "The prototype is designed around bookings, searches, events, weather and inventory availability. Supplier contract terms add the risk signal used during optimization.",
  },
  {
    id: "risk-profit",
    question: "What does risk-adjusted profit mean?",
    answer:
      "It is expected profit adjusted for demand uncertainty and supplier contract risk. The exact method and its advantage over a baseline buy plan are targets to validate through backtesting.",
  },
  {
    id: "roadmap",
    question: "What comes after hotels?",
    answer:
      "The current prototype focuses on hotel inventory. Flights and supplier hooks are on the roadmap so the same decision layer can support more inventory types and more direct contract data.",
  },
];

function HeroPreview() {
  const buys = [
    { market: "Goa, Dec", value: 0.42, width: "100%" },
    { market: "Dubai, Jan", value: 0.35, width: "83%" },
    { market: "Bali, Feb", value: 0.28, width: "67%" },
    { market: "Jaipur, Nov", value: 0.21, width: "50%" },
    { market: "Phuket, Mar", value: 0.14, width: "33%" },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[540px] lg:ml-auto">
      <div className="absolute -inset-8 rounded-full bg-mint/8 blur-3xl" />
      <div className="relative rounded-[28px] border border-white/12 bg-white/[0.07] p-2.5 shadow-[0_35px_100px_rgb(0_0_0/0.28)] backdrop-blur-xl">
        <div className="overflow-hidden rounded-[22px] bg-white text-navy">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div className="flex items-center gap-2.5">
              <BrandMark compact />
              <div>
                <p className="text-xs font-semibold">November buy plan</p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">Hotel inventory</p>
              </div>
            </div>
            <span className="rounded-full bg-amber/12 px-2.5 py-1 text-[9px] font-semibold tracking-wide text-amber-dark uppercase">
              Demo
            </span>
          </div>

          <div className="p-5 sm:p-6">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {[
                { label: "Budget", value: "₹12L" },
                { label: "Allocated", value: "₹12L" },
                { label: "Risk", value: "Balanced" },
              ].map((item, index) => (
                <div
                  key={item.label}
                  className={cn(
                    "min-w-0 rounded-xl bg-paper px-3 py-3",
                    index === 2 && "col-span-2 sm:col-span-1",
                  )}
                >
                  <p className="text-[9px] font-medium tracking-wide text-muted-foreground uppercase">{item.label}</p>
                  <p className="mt-1.5 font-mono text-[13px] font-semibold text-navy sm:text-sm">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <p className="text-xs font-semibold text-navy">Top buys</p>
              <p className="text-[9px] text-muted-foreground">Risk-adjusted profit / ₹</p>
            </div>
            <div className="mt-4 space-y-3.5">
              {buys.map((buy, index) => (
                <div key={buy.market} className="grid grid-cols-[74px_1fr_30px] items-center gap-3">
                  <span className="truncate text-[10px] font-medium text-slate-600">{buy.market}</span>
                  <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className="bar-grow h-full rounded-full bg-mint"
                      style={{ width: buy.width, animationDelay: `${index * 90}ms` }}
                    />
                  </div>
                  <span className="text-right font-mono text-[10px] font-semibold text-navy">{buy.value.toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between rounded-xl bg-navy px-4 py-3 text-white">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-mint" />
                <span className="text-[10px] text-white/75">Sold-out correction on</span>
              </div>
              <span className="font-mono text-[10px] font-semibold text-mint">P10 · P50 · P90</span>
            </div>
          </div>
        </div>
      </div>

      <div className="float-slow absolute -bottom-6 -left-4 hidden items-center gap-3 rounded-2xl border border-white/12 bg-navy-soft/95 px-4 py-3 text-white shadow-xl backdrop-blur sm:flex">
        <span className="grid size-9 place-items-center rounded-xl bg-mint/15 text-mint">
          <CircleDollarSign className="size-4" />
        </span>
        <div>
          <p className="text-[10px] text-white/65">Optimization guardrail</p>
          <p className="mt-0.5 text-xs font-semibold">Budget protected</p>
        </div>
      </div>
      <div className="float-slow absolute -right-3 top-16 hidden items-center gap-2 rounded-full border border-white/12 bg-white px-3 py-2 text-[10px] font-semibold text-navy shadow-xl [animation-delay:1.2s] md:flex">
        <span className="pulse-soft size-2 rounded-full bg-mint" />
        Forecast ready
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-full bg-mint px-5 py-3 text-sm font-semibold text-navy shadow-lg transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <section id="top" className="relative overflow-hidden bg-navy pt-[76px] text-white">
          <div className="hero-grid pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute -right-40 -top-52 size-[660px] rounded-full bg-navy-soft/80" />
          <div className="pointer-events-none absolute -bottom-64 -left-52 size-[620px] rounded-full border-[80px] border-navy-soft/35" />
          <div className="pointer-events-none absolute right-[12%] top-40 size-3 rounded-full bg-mint/70 blur-[1px]" />

          <div className="relative mx-auto grid max-w-[1240px] items-center gap-16 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:py-28">
            <div>
              <div className="mb-7 flex items-center gap-3 text-[10px] font-semibold tracking-[0.2em] text-mint uppercase sm:text-[11px]">
                <span className="h-px w-8 bg-mint" />
                TBO Hackathon 2026
                <span className="text-white/25">/</span>
                Inventory optimization
              </div>
              <h1 className="text-balance text-[clamp(2.8rem,5.2vw,4.65rem)] leading-[1.03] font-semibold tracking-[-0.055em]">
                Buy the right inventory.
                <br />
                At the <span className="text-mint">right time.</span>
                <br />
                Within budget.
              </h1>
              <p className="mt-7 max-w-[520px] text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
                Demand forecast + budget optimizer + risk control, in one tool. Built for teams that would rather buy with evidence than instinct.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#dashboard"
                  className={buttonVariants({
                    className:
                      "h-12 rounded-full bg-amber px-6 text-sm font-semibold text-navy shadow-[0_12px_30px_rgb(247_183_51/0.16)] hover:bg-amber/90",
                  })}
                >
                  See it in action
                  <ArrowUpRight className="size-4" />
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium text-white/75 transition-colors hover:bg-white/5 hover:text-white"
                >
                  How it works
                  <ArrowRight className="size-4" />
                </a>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-white/48">
                {["Sold-out corrected", "Budget constrained", "Risk priced in"].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <Check className="size-3.5 text-mint" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <HeroPreview />
          </div>

          <div className="relative border-t border-white/8">
            <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-y-5 px-5 py-6 sm:grid-cols-5 sm:px-8">
              {["Ingest", "Forecast", "Fix sold-outs", "Optimize", "Price & time"].map((item, index) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-mint">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-xs font-medium text-white/65">{item}</span>
                  {index < 4 && <ChevronRight className="ml-auto hidden size-3.5 text-white/20 sm:block" />}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="max-w-[760px]">
              <p className="text-xs font-semibold tracking-[0.18em] text-mint-dark uppercase">The inventory gap</p>
              <h2 className="text-balance mt-4 text-3xl leading-tight font-semibold tracking-[-0.04em] text-navy sm:text-[44px]">
                Buying inventory is a bet. We make it a smart one.
              </h2>
              <p className="mt-5 max-w-[640px] text-base leading-7 text-muted-foreground">
                Demand forecast + budget optimizer + risk control, in one decision layer.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {problems.map((problem, index) => (
                <Card
                  key={problem.title}
                  className="group rounded-2xl border-border bg-white py-0 shadow-none transition-all duration-300 hover:-translate-y-1 hover:border-mint/40 hover:shadow-[0_18px_50px_rgb(16_36_58/0.07)]"
                >
                  <CardContent className="p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-2xl bg-amber/12 text-amber-dark">
                        <problem.icon className="size-5" />
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">0{index + 1}</span>
                    </div>
                    <p className="mt-7 text-[10px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                      {problem.label}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold tracking-[-0.025em] text-navy">{problem.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{problem.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-y border-border bg-paper py-20 sm:py-28">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-[690px]">
                <p className="text-xs font-semibold tracking-[0.18em] text-mint-dark uppercase">From signal to purchase order</p>
                <h2 className="text-balance mt-4 text-3xl leading-tight font-semibold tracking-[-0.04em] text-navy sm:text-[44px]">
                  Five steps. One smarter buying decision.
                </h2>
              </div>
              <p className="max-w-[360px] text-sm leading-6 text-muted-foreground">
                PreBuy connects the demand signal, the financial constraint and the supplier risk before recommending a buy.
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map((step, index) => (
                <div key={step.title} className="relative">
                  <div
                    className={cn(
                      "h-full rounded-2xl border p-5 transition-transform duration-300 hover:-translate-y-1",
                      index === 2
                        ? "border-navy bg-navy text-white shadow-[0_18px_45px_rgb(16_36_58/0.16)]"
                        : "border-border bg-white text-navy",
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          "grid size-9 place-items-center rounded-full font-mono text-xs font-semibold",
                          index === 2 ? "bg-amber text-navy" : "bg-mint-pale text-mint-dark",
                        )}
                      >
                        {index + 1}
                      </span>
                      <step.icon className={cn("size-4", index === 2 ? "text-mint" : "text-slate-300")} />
                    </div>
                    <h3 className="mt-7 text-base font-semibold tracking-[-0.02em]">{step.title}</h3>
                    <p className={cn("mt-2 text-xs leading-5", index === 2 ? "text-white/60" : "text-muted-foreground")}>
                      {step.description}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <ChevronRight className="absolute top-1/2 -right-3 z-10 hidden size-5 -translate-y-1/2 rounded-full bg-paper text-slate-300 lg:block" />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-5 rounded-2xl bg-mint px-6 py-6 text-navy sm:flex-row sm:items-center sm:px-8 sm:py-7">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy text-mint">
                <Sparkles className="size-5" />
              </span>
              <div>
                <p className="text-lg font-semibold tracking-[-0.025em]">
                  Our edge: <span className="font-normal">we correct for sold-out demand and price in supplier contract risk.</span>
                </p>
                <p className="mt-1.5 text-sm text-navy/80">Better inputs. Clearer constraints. More defensible buys.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="dashboard" className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-[740px]">
                <p className="text-xs font-semibold tracking-[0.18em] text-mint-dark uppercase">Interactive prototype</p>
                <h2 id="dashboard-title" tabIndex={-1} className="text-balance mt-4 text-3xl leading-tight font-semibold tracking-[-0.04em] text-navy outline-none sm:text-[44px]">
                  One dashboard. A ranked buy list in rupees.
                </h2>
              </div>
              <div className="flex items-center gap-3 rounded-full border border-border bg-paper px-4 py-2.5 text-xs text-muted-foreground">
                <span className="pulse-soft size-2 rounded-full bg-mint" />
                Explore illustrative budget &amp; risk scenarios
              </div>
            </div>
            <div className="mt-12">
              <InventoryDemo />
            </div>
          </div>
        </section>

        <section id="method" className="border-y border-border bg-paper py-20 sm:py-28">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-mint-dark uppercase">Method & stack</p>
              <h2 className="text-balance mt-4 text-3xl leading-tight font-semibold tracking-[-0.04em] text-navy sm:text-[42px]">
                Built to be tested, not just demoed.
              </h2>
              <p className="mt-5 max-w-[520px] text-base leading-7 text-muted-foreground">
                The prototype combines demand modeling with constrained optimization, then makes the recommendation easy to inspect.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  { icon: Code2, title: "Python", detail: "Data & model layer" },
                  { icon: BarChart3, title: "Prophet / XGBoost", detail: "Demand forecasting" },
                  { icon: Settings2, title: "OR-Tools", detail: "Budget optimization" },
                  { icon: Sparkles, title: "Streamlit", detail: "Analyst workflow" },
                ].map((item) => (
                  <div key={item.title} className="flex items-center gap-3 rounded-2xl border border-border bg-white p-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mint-pale text-mint-dark">
                      <item.icon className="size-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy">{item.title}</p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-dashed border-mint/40 bg-mint-pale/50 p-4">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-mint-dark" />
                <p className="text-xs leading-5 text-navy/70">
                  Profit, sold-out and dead-stock improvements remain backtest targets until validated on historical data.
                </p>
              </div>
            </div>

            <div className="rounded-[28px] border border-border bg-white p-6 shadow-[0_20px_60px_rgb(16_36_58/0.05)] sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-mint-dark uppercase">Roadmap</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-navy">One decision layer, more inventory.</h3>
                </div>
                <Badge variant="secondary" className="rounded-full bg-paper text-muted-foreground">2026</Badge>
              </div>

              <div className="mt-8 space-y-3">
                {[
                  { icon: Hotel, title: "Hotels", detail: "Current prototype", status: "Now", active: true },
                  { icon: Plane, title: "Flights", detail: "Extend the forecasting and buy workflow", status: "Next", active: false },
                  { icon: Plug, title: "Supplier hooks", detail: "Connect contract and availability signals", status: "Planned", active: false },
                ].map((item, index) => (
                  <div key={item.title} className="relative">
                    <div
                      className={cn(
                        "flex items-center gap-4 rounded-2xl border p-4",
                        item.active ? "border-mint/40 bg-mint-pale/55" : "border-border bg-paper/50",
                      )}
                    >
                      <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl", item.active ? "bg-mint text-navy" : "bg-white text-slate-400 ring-1 ring-border")}>
                        <item.icon className="size-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-navy">{item.title}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{item.detail}</p>
                      </div>
                      <span className={cn("rounded-full px-2.5 py-1 text-[10px] font-semibold", item.active ? "bg-navy text-white" : "bg-white text-muted-foreground ring-1 ring-border")}>
                        {item.status}
                      </span>
                    </div>
                    {index < 2 && (
                      <div className="ml-[38px] flex h-3 items-center">
                        <span className="h-3 w-px bg-border" />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-border pt-6">
                <p className="text-xs font-semibold text-navy">What the backtest must prove</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {["Higher profit", "Fewer sold-outs", "Less dead stock"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-[11px] text-muted-foreground">
                      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-mint-pale text-mint-dark">
                        <Check className="size-3" />
                      </span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="bg-white py-20 sm:py-28">
          <div className="mx-auto grid max-w-[1240px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-mint-dark uppercase">FAQ</p>
              <h2 className="text-balance mt-4 text-3xl leading-tight font-semibold tracking-[-0.04em] text-navy sm:text-[42px]">
                A few things worth knowing.
              </h2>
              <p className="mt-5 max-w-[360px] text-sm leading-6 text-muted-foreground">
                What the prototype does today, what it still needs to prove, and where it goes next.
              </p>
              <ProductTour
                label="Take the product tour"
                variant="secondary"
                className="mt-7 bg-paper text-navy hover:bg-muted"
              />
            </div>

            <Accordion defaultValue={["live-data"]} className="border-t border-border">
              {faqs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id} className="border-border">
                  <AccordionTrigger className="gap-5 py-5 text-[15px] font-semibold text-navy hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pr-8 text-sm leading-7 text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-28">
          <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="pointer-events-none absolute -bottom-72 -left-40 size-[620px] rounded-full border-[90px] border-navy-soft/50" />
          <div className="pointer-events-none absolute -top-64 right-[-160px] size-[640px] rounded-full bg-navy-soft/70" />
          <div className="relative mx-auto max-w-[900px] px-5 text-center sm:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/8 px-4 py-2 text-[10px] font-semibold tracking-[0.16em] text-mint uppercase">
              <Sparkles className="size-3.5" />
              Ready for a smarter buy?
            </span>
            <h2 className="text-balance mx-auto mt-6 max-w-[800px] text-4xl leading-[1.08] font-semibold tracking-[-0.05em] sm:text-6xl">
              Make your next inventory decision a confident one.
            </h2>
            <p className="mx-auto mt-6 max-w-[620px] text-base leading-7 text-white/60">
              Explore the ranked buy list, tune the budget and risk appetite, and see how a clearer plan takes shape.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#dashboard"
                className={buttonVariants({
                  className:
                    "h-12 rounded-full bg-amber px-6 text-sm font-semibold text-navy hover:bg-amber/90",
                })}
              >
                Explore the demo
                <ArrowUpRight className="size-4" />
              </a>
              <ProductTour
                label="Product tour"
                className="border-white/15 bg-white/5 px-6 text-white hover:bg-white/10"
              />
            </div>
            <p className="mt-8 text-sm font-semibold text-white">Thank you — Team Infinix</p>
            <p className="mt-2 text-xs text-white/65">TBO Hackathon 2026 · Interactive prototype</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/8 bg-navy-deep text-white">
        <div className="mx-auto max-w-[1240px] px-5 py-10 sm:px-8">
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
            <div>
              <BrandMark inverted />
              <p className="mt-3 text-xs text-white/70">Demand forecast + budget optimizer + risk control.</p>
            </div>
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/70">
              <a href="#how-it-works" className="hover:text-white">How it works</a>
              <a href="#dashboard" className="hover:text-white">Dashboard</a>
              <a href="#method" className="hover:text-white">Method</a>
              <a href="#faq" className="hover:text-white">FAQ</a>
            </nav>
          </div>
          <div className="mt-9 flex flex-col justify-between gap-2 border-t border-white/8 pt-6 text-[10px] text-white/65 sm:flex-row">
            <p>© 2026 Team Infinix. TBO Hackathon 2026.</p>
            <p>Interactive prototype · Illustrative data only</p>
          </div>
        </div>
      </footer>
    </>
  );
}
