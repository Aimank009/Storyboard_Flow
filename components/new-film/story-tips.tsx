"use client"

import { Lightbulb, MapPin, Users, Cloud, Zap } from "lucide-react"

const tips = [
  { icon: MapPin, text: "Describe the location", color: "#45B7D1" },
  { icon: Users, text: "Introduce main characters", color: "#FF6B6B" },
  { icon: Cloud, text: "Mention mood or atmosphere", color: "#4ECDC4" },
  { icon: Zap, text: "Include key action moments", color: "#F7DC6F" },
]

export function StoryTips() {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="h-4 w-4 text-[#F7DC6F]" />
        <h3 className="text-sm font-medium text-foreground">Story Tips</h3>
      </div>
      
      <div className="space-y-3">
        {tips.map((tip, index) => (
          <div
            key={index}
            className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
          >
            <tip.icon className="h-4 w-4 shrink-0" style={{ color: tip.color }} />
            <span className="text-xs text-muted-foreground">{tip.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
