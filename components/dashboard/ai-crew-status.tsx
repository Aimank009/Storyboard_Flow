"use client"

import { User, Camera, Film, Palette } from "lucide-react"

const crewMembers = [
  {
    name: "Director AI",
    status: "Ready",
    icon: User,
    color: "#FF6B6B",
  },
  {
    name: "Cinematographer AI",
    status: "Ready",
    icon: Camera,
    color: "#45B7D1",
  },
  {
    name: "Editor AI",
    status: "Ready",
    icon: Film,
    color: "#4ECDC4",
  },
  {
    name: "Production Designer AI",
    status: "Ready",
    icon: Palette,
    color: "#F7DC6F",
  },
]

export function AiCrewStatus() {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <h3 className="text-sm font-semibold text-foreground mb-4">AI Film Crew</h3>
      
      <div className="space-y-3">
        {crewMembers.map((member) => {
          const Icon = member.icon
          return (
            <div
              key={member.name}
              className="flex items-center gap-3 p-2 rounded-lg transition-all duration-200 hover:bg-secondary/50 group"
              style={{
                boxShadow: `inset 0 0 0 1px ${member.color}10`,
              }}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
                style={{
                  backgroundColor: `${member.color}15`,
                }}
              >
                <Icon className="h-4 w-4" style={{ color: member.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{member.name}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ backgroundColor: member.color }}
                />
                <span className="text-xs text-muted-foreground font-mono">{member.status}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
