import { Hero } from "@/components/visualizer/hero"
import { RugVisualizer } from "@/components/visualizer/rug-visualizer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="font-serif text-lg font-semibold tracking-tight text-foreground">
            Hearth &amp; Weave
          </span>
          <nav aria-label="Primary" className="hidden gap-6 text-sm text-muted-foreground sm:flex">
            <span className="font-medium text-foreground">Visualizer</span>
            <span>Catalog</span>
            <span>About</span>
          </nav>
        </div>
      </header>

      <Hero />
      <RugVisualizer />

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-8 text-center text-xs text-muted-foreground">
          Hearth &amp; Weave — AI rug visualizer demo. Previews are AI-generated approximations.
        </div>
      </footer>
    </main>
  )
}
