"use client"

import { AlertTriangle, Download, ImageIcon, Loader2, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

type Status = "idle" | "loading" | "done" | "error"

interface PreviewResultProps {
  status: Status
  originalUrl: string | null
  resultUrl: string | null
  error: string | null
  rugName?: string
  onRegenerate: () => void
}

export function PreviewResult({
  status,
  originalUrl,
  resultUrl,
  error,
  rugName,
  onRegenerate,
}: PreviewResultProps) {
  if (status === "idle") {
    return (
      <div className="flex min-h-72 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-card/50 p-8 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-accent text-primary">
          <ImageIcon className="size-6" aria-hidden="true" />
        </span>
        <p className="text-sm font-medium text-foreground">Your preview will appear here</p>
        <p className="max-w-xs text-xs text-muted-foreground">
          Upload a room, choose a rug, then generate to see them combined.
        </p>
      </div>
    )
  }

  if (status === "loading") {
    return (
      <div className="flex min-h-72 flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card p-8 text-center">
        <Loader2 className="size-7 animate-spin text-primary" aria-hidden="true" />
        <p className="text-sm font-medium text-foreground">Placing your rug…</p>
        <p className="max-w-xs text-xs text-muted-foreground">
          The AI is matching scale, perspective, and lighting. This can take up to a minute.
        </p>
      </div>
    )
  }

  if (status === "error") {
    return (
      <div className="flex min-h-72 flex-col items-center justify-center gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-8 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <AlertTriangle className="size-6" aria-hidden="true" />
        </span>
        <p className="text-sm font-medium text-foreground">We couldn&apos;t generate the preview</p>
        <p role="alert" className="max-w-sm text-xs text-muted-foreground">
          {error ?? "Something went wrong. Please try again."}
        </p>
        <Button type="button" variant="outline" size="sm" onClick={onRegenerate} className="mt-1">
          <RotateCcw aria-hidden="true" />
          Try again
        </Button>
      </div>
    )
  }

  // done
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <figure className="flex flex-col gap-2">
          <figcaption className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Before
          </figcaption>
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={originalUrl || "/placeholder.svg"}
              alt="Your original room"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </figure>
        <figure className="flex flex-col gap-2">
          <figcaption className="text-xs font-medium uppercase tracking-wide text-primary">
            After {rugName ? `· ${rugName}` : ""}
          </figcaption>
          <div className="overflow-hidden rounded-xl border-2 border-primary/40 bg-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resultUrl || "/placeholder.svg"}
              alt="Room with the selected rug placed by AI"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </figure>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={onRegenerate}>
          <RotateCcw aria-hidden="true" />
          Regenerate
        </Button>
        {resultUrl ? (
          <Button type="button" variant="ghost" size="sm" render={<a href={resultUrl} download="rug-preview.png" />}>
            <Download aria-hidden="true" />
            Download
          </Button>
        ) : null}
      </div>
    </div>
  )
}
