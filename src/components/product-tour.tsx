"use client";

import { useRef, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronLeft,
  ChevronRight,
  Database,
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: Database,
    label: "Ingest",
    title: "Start with the signals that matter.",
    description:
      "Bookings, searches, events, weather and availability come together in one demand view.",
  },
  {
    icon: BarChart3,
    label: "Forecast",
    title: "See the range, not just a point.",
    description:
      "P10, P50 and P90 forecasts reveal downside, expected demand and upside before you commit budget.",
  },
  {
    icon: SlidersHorizontal,
    label: "Optimize",
    title: "Turn demand into a ranked buy list.",
    description:
      "The optimizer balances your budget and supplier risk to recommend what to buy, when and at what price.",
  },
];

export function ProductTour({
  label = "Product tour",
  className,
  variant = "outline",
}: {
  label?: string;
  className?: string;
  variant?: "outline" | "default" | "secondary" | "ghost";
}) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const navigateOnClose = useRef(false);
  const current = steps[step];
  const Icon = current.icon;

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) setStep(0);
  }

  function handleOpenChangeComplete(nextOpen: boolean) {
    if (nextOpen || !navigateOnClose.current) return;
    navigateOnClose.current = false;
    window.history.pushState(null, "", "#dashboard");

    const dashboard = document.getElementById("dashboard");
    const heading = document.getElementById("dashboard-title");
    heading?.focus({ preventScroll: true });
    dashboard?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  function openDashboard() {
    navigateOnClose.current = true;
    setOpen(false);
  }

  return (
    <>
      <Button
        variant={variant}
        onClick={() => setOpen(true)}
        className={cn("h-11 rounded-full px-5", className)}
      >
        {label}
        <ArrowUpRight className="size-4" />
      </Button>
      <Dialog
        open={open}
        onOpenChange={handleOpenChange}
        onOpenChangeComplete={handleOpenChangeComplete}
      >
        <DialogContent className="max-h-[calc(100dvh-2rem)] gap-6 overflow-y-auto rounded-3xl p-6 sm:max-w-[520px] sm:p-8">
          <DialogHeader className="pr-8">
            <span className="mb-2 text-xs font-semibold tracking-[0.18em] text-mint-dark uppercase">
              {String(step + 1).padStart(2, "0")} / {current.label}
            </span>
            <DialogTitle className="text-2xl leading-tight tracking-[-0.03em] text-navy">
              {current.title}
            </DialogTitle>
            <DialogDescription className="text-[15px] leading-7">
              {current.description}
            </DialogDescription>
          </DialogHeader>

          <div className="relative overflow-hidden rounded-2xl bg-navy p-6 text-white">
            <div className="hero-grid absolute inset-0 opacity-70" />
            <div className="relative flex items-center justify-between">
              <span className="grid size-12 place-items-center rounded-2xl bg-mint text-navy">
                <Icon className="size-6" />
              </span>
              <div className="flex gap-1.5">
                {steps.map((item, index) => (
                  <span
                    key={item.label}
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      index === step ? "w-7 bg-mint" : "w-3 bg-white/20",
                    )}
                  />
                ))}
              </div>
            </div>
            <div className="relative mt-8 grid grid-cols-3 gap-3 text-xs text-white/60">
              {steps.map((item, index) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span
                    className={cn(
                      "grid size-5 place-items-center rounded-full border text-[10px]",
                      index < step
                        ? "border-mint bg-mint text-navy"
                        : index === step
                          ? "border-mint text-mint"
                          : "border-white/20",
                    )}
                  >
                    {index < step ? <Check className="size-3" /> : index + 1}
                  </span>
                  {item.label}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <Button
              variant="ghost"
              className="rounded-full px-3 text-muted-foreground"
              disabled={step === 0}
              onClick={() => setStep((value) => Math.max(0, value - 1))}
            >
              <ChevronLeft className="size-4" />
              Back
            </Button>
            {step < steps.length - 1 ? (
              <Button
                className="rounded-full bg-navy px-5 text-white hover:bg-navy-soft"
                onClick={() => setStep((value) => Math.min(steps.length - 1, value + 1))}
              >
                Next
                <ChevronRight className="size-4" />
              </Button>
            ) : (
              <Button
                className="rounded-full bg-amber px-5 text-navy hover:bg-amber/90"
                onClick={openDashboard}
              >
                Try the dashboard
                <ArrowUpRight className="size-4" />
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
