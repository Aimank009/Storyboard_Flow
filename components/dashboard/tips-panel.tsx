"use client"

import { Lightbulb } from "lucide-react"

const tips = [
  "Start by creating a script.",
  "Choose genre and visual style.",
  "Let the AI crew plan your scene.",
  "Edit frames in the storyboard editor.",
]

export function TipsPanel() {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="h-4 w-4 text-[#F7DC6F]" />
        <h3 className="text-sm font-semibold text-foreground">Tips</h3>
      </div>
      
      <ul className="space-y-3">
        {tips.map((tip, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-0.5">
              <span className="text-xs font-mono text-muted-foreground">{index + 1}</span>
            </span>
            <p className="text-sm text-muted-foreground">{tip}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
