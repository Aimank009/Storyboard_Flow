"use client"

import { useState } from "react"
import {
  Move3d,
  Lightbulb,
  Box,
  Layers,
  Users,
  Cloud,
  Music,
  Shuffle,
  Eye,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ManipulationToolbarProps {
  selectedTool: string | null
  onSelectTool: (tool: string | null) => void
}

const tools = [
  {
    id: "camera",
    label: "Camera Path",
    icon: Move3d,
    description: "Draw camera motion paths",
    color: "text-blue-400",
  },
  {
    id: "props",
    label: "Props",
    icon: Box,
    description: "Place scene props",
    color: "text-amber-400",
  },
  {
    id: "lighting",
    label: "Lighting",
    icon: Lightbulb,
    description: "Place and adjust lights",
    color: "text-yellow-400",
  },
  {
    id: "depth",
    label: "Depth Layers",
    icon: Layers,
    description: "Edit depth and focus",
    color: "text-purple-400",
  },
  {
    id: "performance",
    label: "Character Performance",
    icon: Users,
    description: "Actor gestures and movements",
    color: "text-cyan-400",
  },
  {
    id: "environment",
    label: "Scene Atmosphere",
    icon: Cloud,
    description: "Weather and environment effects",
    color: "text-blue-300",
  },
  {
    id: "audio",
    label: "Audio Generator",
    icon: Music,
    description: "Generate ambient, foley, voice, and music",
    color: "text-purple-400",
  },
  {
    id: "remix",
    label: "Scene Remix",
    icon: Shuffle,
    description: "Generate alternate scene versions",
    color: "text-emerald-400",
  },
  {
    id: "perspective",
    label: "Perspective Mode",
    icon: Eye,
    description: "Change camera viewpoint",
    color: "text-rose-400",
  },
]

export function ManipulationToolbar({
  selectedTool,
  onSelectTool,
}: ManipulationToolbarProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-2">
      {/* Expanded Tool Panel */}
      {isExpanded && (
        <div className="bg-card/95 backdrop-blur-sm border border-border rounded-lg p-3 shadow-xl min-w-[200px]">
          <h3 className="text-xs font-semibold text-foreground mb-3">
            Direct Manipulation
          </h3>
          <div className="space-y-2">
            {tools.map((tool) => {
              const Icon = tool.icon
              return (
                <button
                  key={tool.id}
                  onClick={() => onSelectTool(selectedTool === tool.id ? null : tool.id)}
                  className={cn(
                    "w-full flex items-start gap-3 p-2 rounded-md transition-all text-left",
                    selectedTool === tool.id
                      ? "bg-primary/20 border border-primary/50"
                      : "hover:bg-secondary/50 border border-transparent"
                  )}
                >
                  <Icon className={cn("h-4 w-4 mt-0.5 flex-shrink-0", tool.color)} />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-foreground">
                      {tool.label}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {tool.description}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Close Button */}
          <button
            onClick={() => setIsExpanded(false)}
            className="w-full mt-3 px-2 py-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Close
          </button>
        </div>
      )}

      {/* Collapsed Toolbar */}
      {!isExpanded && (
        <div className="flex flex-col gap-2">
          {tools.map((tool) => {
            const Icon = tool.icon
            return (
              <Button
                key={tool.id}
                variant="ghost"
                size="icon-lg"
                onClick={() => onSelectTool(selectedTool === tool.id ? null : tool.id)}
                className={cn(
                  "transition-all",
                  selectedTool === tool.id
                    ? "bg-primary/20 border border-primary/50 hover:bg-primary/30"
                    : "bg-card/50 hover:bg-card/80 border border-border/50"
                )}
                title={tool.label}
              >
                <Icon className={cn("h-5 w-5", tool.color)} />
              </Button>
            )
          })}

          {/* Expand Button */}
          <Button
            variant="ghost"
            size="icon-lg"
            onClick={() => setIsExpanded(true)}
            className="mt-2 bg-card/50 hover:bg-card/80 border border-border/50"
            title="Show tool details"
          >
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </Button>
        </div>
      )}
    </div>
  )
}
