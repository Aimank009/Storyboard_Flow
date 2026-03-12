"use client"

import { User, Camera, Scissors, Palette } from "lucide-react"

const crewMembers = [
  { name: "Director", icon: User, color: "#FF6B6B" },
  { name: "Cinematographer", icon: Camera, color: "#45B7D1" },
  { name: "Editor", icon: Scissors, color: "#4ECDC4" },
  { name: "Designer", icon: Palette, color: "#F7DC6F" },
]

export function AiCrewReady() {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <h3 className="text-xs font-medium text-muted-foreground mb-4 text-center">
        AI Film Crew Ready
      </h3>
      
      <div className="space-y-3">
        {crewMembers.map((member) => (
          <div
            key={member.name}
            className="flex flex-col items-center gap-2 p-3 rounded-xl bg-secondary/50"
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${member.color}20` }}
            >
              <member.icon className="h-4 w-4" style={{ color: member.color }} />
            </div>
            <span className="text-xs text-muted-foreground">{member.name}</span>
            <div className="flex items-center gap-1">
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: member.color }}
              />
              <span className="text-[10px] text-muted-foreground font-mono">Ready</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
