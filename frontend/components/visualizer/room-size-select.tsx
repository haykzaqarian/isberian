"use client"

import { ChevronDown } from "lucide-react"
import { ROOM_SIZE_OPTIONS } from "@/lib/rugs"
import type { RoomSizeCategory } from "@/lib/types"

interface RoomSizeSelectProps {
  value: RoomSizeCategory | ""
  onChange: (value: RoomSizeCategory | "") => void
}

export function RoomSizeSelect({ value, onChange }: RoomSizeSelectProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor="room-size" className="text-sm font-medium text-foreground">
        Room size <span className="text-muted-foreground">(optional)</span>
      </label>
      <div className="relative">
        <select
          id="room-size"
          value={value}
          onChange={(e) => onChange(e.target.value as RoomSizeCategory | "")}
          className="h-10 w-full appearance-none rounded-lg border border-input bg-card pl-3 pr-9 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
        >
          <option value="">No preference</option>
          {ROOM_SIZE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label} ({option.hint})
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
      </div>
      <p className="text-xs text-muted-foreground">
        Helps the AI judge scale. The rug&apos;s true dimensions are always respected.
      </p>
    </div>
  )
}
