"use client"

import { Check } from "lucide-react"
import { RUGS, formatRugSize } from "@/lib/rugs"
import { cn } from "@/lib/utils"

interface RugGridProps {
  selectedRugId: string | null
  onSelect: (rugId: string) => void
}

export function RugGrid({ selectedRugId, onSelect }: RugGridProps) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {RUGS.map((rug) => {
        const isSelected = rug.id === selectedRugId
        return (
          <li key={rug.id}>
            <button
              type="button"
              onClick={() => onSelect(rug.id)}
              aria-pressed={isSelected}
              className={cn(
                "group flex w-full flex-col overflow-hidden rounded-xl border bg-card text-left transition-all",
                isSelected
                  ? "border-primary ring-2 ring-primary/30"
                  : "border-border hover:border-primary/50 hover:shadow-sm",
              )}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={rug.image || "/placeholder.svg"}
                  alt={`${rug.name} rug`}
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute left-2 top-2 rounded-md bg-background/85 px-1.5 py-0.5 text-[11px] font-medium text-foreground backdrop-blur">
                  {formatRugSize(rug)}
                </span>
                {isSelected ? (
                  <span className="absolute right-2 top-2 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                ) : null}
              </div>
              <div className="flex flex-col gap-0.5 px-3 py-2.5">
                <span className="text-sm font-medium text-foreground">{rug.name}</span>
                <span className="text-xs text-muted-foreground">
                  ${rug.price.toLocaleString()}
                </span>
              </div>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
