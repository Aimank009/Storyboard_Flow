"use client"

import { LayoutGrid, Clock, Play, Download } from "lucide-react"

const actions = [
  {
    label: "Create Storyboard",
    icon: LayoutGrid,
    color: "#45B7D1",
  },
  {
    label: "Open Timeline Editor",
    icon: Clock,
    color: "#4ECDC4",
  },
  {
    label: "Generate Animatic",
    icon: Play,
    color: "#FF6B6B",
  },
  {
    label: "Export Project",
    icon: Download,
    color: "#F7DC6F",
  },
]

export function QuickActions() {
  return (
    <div>
      <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {actions.map((action) => {
          const Icon = action.icon
          return (
            <button
              key={action.label}
              className="group flex flex-col items-center gap-3 p-4 rounded-xl border border-border bg-card transition-all duration-200 hover:border-primary/30 hover:bg-secondary/50"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 group-hover:scale-110"
                style={{
                  backgroundColor: `${action.color}15`,
                }}
              >
                <Icon className="h-5 w-5" style={{ color: action.color }} />
              </div>
              <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors text-center">
                {action.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
