"use client"

import { Sparkles } from "lucide-react"

interface ExampleIdeasProps {
  onSelect: (example: string) => void
}

const examples = [
  "Detective interrogates suspect in a rainy bar.",
  "A pilot discovers a silent spaceship drifting in deep space.",
  "Two friends argue on a rooftop at sunset.",
]

export function ExampleIdeas({ onSelect }: ExampleIdeasProps) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="h-4 w-4 text-primary" />
        <span className="text-xs text-muted-foreground">Example story ideas</span>
      </div>
      
      <div className="flex flex-wrap gap-3">
        {examples.map((example, index) => (
          <button
            key={index}
            onClick={() => onSelect(example)}
            className="px-4 py-2.5 rounded-xl bg-card border border-border text-xs text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-primary/5 transition-all hover:shadow-[0_0_15px_rgba(69,183,209,0.15)]"
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  )
}
