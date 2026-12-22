import { useEffect, useState } from "react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

type Mode = "home" | "office"

// Track positions in %: band = the range between both results.
const rows = [
  { label: "Absenteeism", note: "Insurance client", home: "8%", office: "16%", h: 40, o: 80 },
  { label: "Engagement", note: "", home: "41%", office: "30%", h: 82, o: 60 },
  { label: "Employee satisfaction", note: "eNPS", home: "+50%", office: "Baseline", h: 90, o: 60 },
  { label: "Attrition", note: "Retail, up to", home: "−63%", office: "Baseline", h: 33, o: 90 },
]

const options: { value: Mode; label: string }[] = [
  { value: "office", label: "Brick-and-mortar" },
  { value: "home", label: "HomeForce" },
]

const AUTOPLAY_MS = 3500

export default function ModelCompare() {
  const [mode, setMode] = useState<Mode>("home")
  // Auto-play flips the comparison until the visitor takes over; hover or focus only pauses it.
  const [stopped, setStopped] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (stopped || paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = setInterval(() => {
      if (!document.hidden) setMode((m) => (m === "home" ? "office" : "home"))
    }, AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [stopped, paused])

  const stop = () => setStopped(true)
  const home = mode === "home"
  const dot = home ? "bg-blue shadow-[0_0_0_5px_rgba(0,125,255,.15)]" : "bg-[#5F6B7D] shadow-[0_0_0_5px_rgba(95,107,125,.15)]"
  const move = "transition-[left,background-color,box-shadow] duration-700 ease-out-expo"

  return (
    <div
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={stop}
      onKeyDown={stop}
      className="rise flex min-w-0 flex-[1_1_440px] flex-col rounded-3xl border border-line bg-white px-5 pt-5 pb-5 text-navy shadow-[0_24px_48px_rgba(0,37,81,.10)] [animation-delay:.15s] sm:px-7 sm:pt-7"
    >
      <ToggleGroup
        type="single"
        value={mode}
        onValueChange={(v) => v && setMode(v as Mode)}
        aria-label="Compare delivery models"
        className="mb-2.5 w-full gap-1 rounded-full bg-muted p-1"
      >
        {options.map((o) => (
          <ToggleGroupItem
            key={o.value}
            value={o.value}
            className="min-h-11 flex-1 rounded-full! px-3 text-[15px] font-semibold text-ink-3 transition-colors duration-500 hover:bg-transparent hover:text-navy focus-visible:ring-ring data-[state=on]:bg-navy data-[state=on]:text-white sm:px-5"
          >
            {o.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      {rows.map((r) => {
        const p = home ? r.h : r.o
        const g = home ? r.o : r.h
        return (
          <div key={r.label} className="group flex flex-col gap-2.5 border-t border-muted py-4.5">
            <div className="flex items-baseline justify-between gap-3">
              <span className="min-w-0">
                <span className="text-base font-semibold transition-colors group-hover:text-blue">{r.label}</span>{" "}
                {r.note && <span className="text-[13px] font-medium text-ink-4">{r.note}</span>}
              </span>
              <span className="shrink-0 font-display text-[26px] leading-none font-bold tracking-[-0.02em] tabular-nums sm:text-[30px]">
                {home ? r.home : r.office}
              </span>
            </div>
            <div aria-hidden="true" className="relative h-4">
              <span className="absolute inset-x-0 top-[7px] h-0.5 rounded-[1px] bg-[#E4EAF2]" />
              <span
                className="absolute top-[7px] h-0.5 bg-blue-soft"
                style={{ left: `${Math.min(r.h, r.o)}%`, width: `${Math.abs(r.h - r.o)}%` }}
              />
              <span
                className={cn("absolute top-0.5 -ml-1.5 size-3 rounded-full border-2 border-[#9DB4D1] bg-white", move)}
                style={{ left: `${g}%` }}
              />
              <span className={cn("absolute top-0 -ml-2 size-4 rounded-full", dot, move)} style={{ left: `${p}%` }} />
            </div>
          </div>
        )
      })}

      <div aria-live={stopped ? "polite" : "off"} className="flex flex-wrap gap-x-5 gap-y-1.5 pt-1 text-[13px] font-medium text-ink-3">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className={cn("size-3 rounded-full transition-colors duration-500", home ? "bg-blue" : "bg-[#5F6B7D]")} />
          {home ? "HomeForce" : "Brick-and-mortar"}
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="size-3 rounded-full border-2 border-[#9DB4D1]" />
          {home ? "Brick-and-mortar" : "HomeForce"}
        </span>
      </div>
    </div>
  )
}
