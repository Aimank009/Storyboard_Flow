"use client"

import { User, Camera, Film } from "lucide-react"

const styleDirections: Record<string, {
  director: string
  cinematographer: string
  editor: string
}> = {
  "neo-noir": {
    director: "Emphasizing moral ambiguity through shadow and light interplay.",
    cinematographer: "Low-key lighting with strong contrast and Dutch angles.",
    editor: "Slow burns punctuated by sudden tension cuts.",
  },
  "cinematic-realism": {
    director: "Shot composition focuses on authentic human moments.",
    cinematographer: "Natural lighting with handheld and steady cam balance.",
    editor: "Invisible editing that serves the story flow.",
  },
  "cyberpunk": {
    director: "Framing technology's impact on human connection.",
    cinematographer: "Neon-soaked lighting with wide anamorphic lenses.",
    editor: "Fast-paced cuts with digital glitch transitions.",
  },
  "vintage-film": {
    director: "Classic storytelling with timeless visual language.",
    cinematographer: "Warm color grading with soft diffusion filters.",
    editor: "Traditional pacing with elegant scene transitions.",
  },
  "graphic-novel": {
    director: "Bold visual statements inspired by panel composition.",
    cinematographer: "High contrast with deliberate color pops.",
    editor: "Dynamic cuts that mirror comic panel flow.",
  },
  "minimalist-cinema": {
    director: "Letting negative space tell the story.",
    cinematographer: "Clean, symmetrical framing with muted tones.",
    editor: "Long takes with purposeful, sparse cuts.",
  },
}

const defaultDirection = {
  director: "Shot composition follows selected visual mood.",
  cinematographer: "Lighting and lens choices adapt to style.",
  editor: "Scene pacing adjusts to cinematic tone.",
}

interface VisualDirectionPreviewProps {
  selectedStyle: string | null
}

export function VisualDirectionPreview({ selectedStyle }: VisualDirectionPreviewProps) {
  const direction = selectedStyle ? styleDirections[selectedStyle] : defaultDirection

  const crewMembers = [
    {
      role: "Director",
      icon: User,
      color: "#FF6B6B",
      description: direction.director,
    },
    {
      role: "Cinematographer",
      icon: Camera,
      color: "#45B7D1",
      description: direction.cinematographer,
    },
    {
      role: "Editor",
      icon: Film,
      color: "#4ECDC4",
      description: direction.editor,
    },
  ]

  return (
    <div className="rounded-xl bg-card border border-border p-6 sticky top-6">
      <h3 className="text-lg font-semibold text-foreground mb-2">
        Visual Direction Preview
      </h3>
      <p className="text-sm text-muted-foreground mb-6">
        How the AI crew adapts to your selected style.
      </p>

      <div className="space-y-4">
        {crewMembers.map((member) => {
          const Icon = member.icon

          return (
            <div
              key={member.role}
              className="rounded-lg bg-secondary/50 p-4 transition-all duration-300"
              style={{
                borderLeft: `3px solid ${member.color}`,
              }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${member.color}20` }}
                >
                  <Icon className="h-4 w-4" style={{ color: member.color }} />
                </div>
                <span className="font-medium text-foreground">{member.role}</span>
              </div>
              <p className="text-sm text-muted-foreground pl-11">
                {member.description}
              </p>
            </div>
          )
        })}
      </div>

      {!selectedStyle && (
        <p className="text-xs text-muted-foreground text-center mt-6 italic">
          Select a style to see how the AI crew adapts.
        </p>
      )}
    </div>
  )
}
