import { Ruler, Sparkles, Wand2 } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-secondary/40">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 py-16 text-center md:py-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
          AI Room Preview
        </span>
        <h1 className="text-balance font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-6xl">
          See the rug in your room before you buy
        </h1>
        <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          Upload a photo of your space, pick a rug from our catalog, and our AI places it on
          your floor at its true real-world size — so what you see is what you get.
        </p>
        <ul className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
          <li className="inline-flex items-center gap-2">
            <Ruler className="size-4 text-primary" aria-hidden="true" />
            True-to-scale dimensions
          </li>
          <li className="inline-flex items-center gap-2">
            <Wand2 className="size-4 text-primary" aria-hidden="true" />
            Realistic lighting &amp; perspective
          </li>
          <li className="inline-flex items-center gap-2">
            <Sparkles className="size-4 text-primary" aria-hidden="true" />
            No distortion, ever
          </li>
        </ul>
      </div>
    </section>
  )
}
