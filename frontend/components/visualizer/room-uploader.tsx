"use client"

import { useCallback, useRef, useState } from "react"
import { ImageUp, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
const ACCEPTED = ["image/jpeg", "image/png", "image/webp"]

interface RoomUploaderProps {
  previewUrl: string | null
  onSelect: (file: File, previewUrl: string) => void
  onClear: () => void
}

export function RoomUploader({ previewUrl, onSelect, onClear }: RoomUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFile = useCallback(
    (file: File | undefined) => {
      setError(null)
      if (!file) return
      if (!ACCEPTED.includes(file.type)) {
        setError("Please upload a JPG, PNG, or WebP image.")
        return
      }
      if (file.size > MAX_FILE_SIZE) {
        setError("Image is too large. Maximum size is 10MB.")
        return
      }
      onSelect(file, URL.createObjectURL(file))
    },
    [onSelect],
  )

  return (
    <div className="flex flex-col gap-2">
      {previewUrl ? (
        <div className="group relative overflow-hidden rounded-xl border border-border bg-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewUrl || "/placeholder.svg"}
            alt="Your uploaded room"
            className="aspect-[4/3] w-full object-cover"
          />
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onClear}
            className="absolute right-3 top-3 shadow-sm"
          >
            <X aria-hidden="true" />
            Replace
          </Button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault()
            setIsDragging(true)
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault()
            setIsDragging(false)
            handleFile(e.dataTransfer.files?.[0])
          }}
          className={cn(
            "flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border bg-card/60 px-6 text-center transition-colors hover:border-primary/60 hover:bg-accent/40",
            isDragging && "border-primary bg-accent/60",
          )}
        >
          <span className="flex size-12 items-center justify-center rounded-full bg-accent text-primary">
            <ImageUp className="size-6" aria-hidden="true" />
          </span>
          <span className="text-sm font-medium text-foreground">
            Drag &amp; drop a room photo
          </span>
          <span className="text-xs text-muted-foreground">
            or click to browse — JPG, PNG or WebP, up to 10MB
          </span>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED.join(",")}
        className="sr-only"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}
