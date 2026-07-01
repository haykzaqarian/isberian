"use client"

import { useCallback, useState } from "react"
import { Wand2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getRugById } from "@/lib/rugs"
import type { GeneratePreviewResponse, RoomSizeCategory } from "@/lib/types"
import { RoomUploader } from "./room-uploader"
import { RugGrid } from "./rug-grid"
import { RoomSizeSelect } from "./room-size-select"
import { PreviewResult } from "./preview-result"

type Status = "idle" | "loading" | "done" | "error"

function getEndpoint(): string {
  const base = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000").replace(
    /\/$/,
    "",
  )
  return `${base}/generate-preview`
}

export function RugVisualizer() {
  const [roomFile, setRoomFile] = useState<File | null>(null)
  const [roomPreviewUrl, setRoomPreviewUrl] = useState<string | null>(null)
  const [selectedRugId, setSelectedRugId] = useState<string | null>(null)
  const [roomSize, setRoomSize] = useState<RoomSizeCategory | "">("")
  const [status, setStatus] = useState<Status>("idle")
  const [resultUrl, setResultUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const selectedRug = selectedRugId ? getRugById(selectedRugId) : undefined
  const canGenerate = Boolean(roomFile && selectedRugId) && status !== "loading"

  const handleSelectRoom = useCallback((file: File, previewUrl: string) => {
    setRoomFile(file)
    setRoomPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev)
      return previewUrl
    })
  }, [])

  const handleClearRoom = useCallback(() => {
    setRoomPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev)
      return null
    })
    setRoomFile(null)
  }, [])

  const generate = useCallback(async () => {
    if (!roomFile || !selectedRugId) return
    setStatus("loading")
    setError(null)

    try {
      const formData = new FormData()
      formData.append("roomImage", roomFile)
      formData.append("rugId", selectedRugId)
      if (roomSize) formData.append("roomSize", roomSize)

      const res = await fetch(getEndpoint(), { method: "POST", body: formData })

      if (!res.ok) {
        let message = `Request failed (${res.status}).`
        try {
          const body = (await res.json()) as { message?: string }
          if (body?.message) message = body.message
        } catch {
          // ignore body parse errors
        }
        throw new Error(message)
      }

      const data = (await res.json()) as GeneratePreviewResponse
      if (!data?.image) throw new Error("The server returned an empty result.")

      setResultUrl(data.image)
      setStatus("done")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error. Please try again.")
      setStatus("error")
    }
  }, [roomFile, selectedRugId, roomSize])

  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-6 py-12 lg:grid-cols-[1fr_1.1fr] lg:py-16">
      {/* Controls */}
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <StepHeader step={1} title="Upload your room" />
          <RoomUploader
            previewUrl={roomPreviewUrl}
            onSelect={handleSelectRoom}
            onClear={handleClearRoom}
          />
        </div>

        <div className="flex flex-col gap-3">
          <StepHeader step={2} title="Choose a rug" />
          <RugGrid selectedRugId={selectedRugId} onSelect={setSelectedRugId} />
          {selectedRug ? (
            <p className="text-xs text-muted-foreground">
              Selected: <span className="font-medium text-foreground">{selectedRug.name}</span> —
              true size {selectedRug.width} × {selectedRug.length} {selectedRug.unit}.
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-3">
          <StepHeader step={3} title="Add a hint (optional)" />
          <RoomSizeSelect value={roomSize} onChange={setRoomSize} />
        </div>

        <div className="flex flex-col gap-2">
          <Button type="button" size="lg" disabled={!canGenerate} onClick={generate}>
            <Wand2 aria-hidden="true" />
            {status === "loading" ? "Generating…" : "Generate Preview"}
          </Button>
          {!roomFile || !selectedRugId ? (
            <p className="text-xs text-muted-foreground">
              Upload a room photo and select a rug to enable preview generation.
            </p>
          ) : null}
        </div>
      </div>

      {/* Result */}
      <div className="lg:sticky lg:top-8 lg:self-start">
        <PreviewResult
          status={status}
          originalUrl={roomPreviewUrl}
          resultUrl={resultUrl}
          error={error}
          rugName={selectedRug?.name}
          onRegenerate={generate}
        />
      </div>
    </section>
  )
}

function StepHeader({ step, title }: { step: number; title: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex size-6 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
        {step}
      </span>
      <h2 className="font-serif text-xl font-semibold text-foreground">{title}</h2>
    </div>
  )
}
