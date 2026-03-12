"use client"

import { Camera, Clapperboard, Film, User } from "lucide-react"

interface StyleNote {
  role: string
  icon: React.ElementType
  color: string
  note: string
}

const genreStyles: Record<string, StyleNote[]> = {
  "crime-noir": [
    { role: "Director", icon: User, color: "#FF6B6B", note: "Focus on tension and character conflict." },
    { role: "Cinematographer", icon: Camera, color: "#45B7D1", note: "Low-key lighting with deep shadows." },
    { role: "Editor", icon: Film, color: "#4ECDC4", note: "Slow pacing to build suspense." },
  ],
  thriller: [
    { role: "Director", icon: User, color: "#FF6B6B", note: "Build escalating tension throughout." },
    { role: "Cinematographer", icon: Camera, color: "#45B7D1", note: "Dynamic angles and close-ups." },
    { role: "Editor", icon: Film, color: "#4ECDC4", note: "Quick cuts during intense moments." },
  ],
  drama: [
    { role: "Director", icon: User, color: "#FF6B6B", note: "Emphasize emotional beats." },
    { role: "Cinematographer", icon: Camera, color: "#45B7D1", note: "Soft natural lighting." },
    { role: "Editor", icon: Film, color: "#4ECDC4", note: "Let scenes breathe with longer takes." },
  ],
  "sci-fi": [
    { role: "Director", icon: User, color: "#FF6B6B", note: "Establish scale and wonder." },
    { role: "Cinematographer", icon: Camera, color: "#45B7D1", note: "Wide establishing shots, neon accents." },
    { role: "Editor", icon: Film, color: "#4ECDC4", note: "Smooth transitions between worlds." },
  ],
  comedy: [
    { role: "Director", icon: User, color: "#FF6B6B", note: "Time comedic beats precisely." },
    { role: "Cinematographer", icon: Camera, color: "#45B7D1", note: "Bright, even lighting." },
    { role: "Editor", icon: Film, color: "#4ECDC4", note: "Snappy cuts for punchlines." },
  ],
  horror: [
    { role: "Director", icon: User, color: "#FF6B6B", note: "Create dread through anticipation." },
    { role: "Cinematographer", icon: Camera, color: "#45B7D1", note: "Heavy shadows, limited visibility." },
    { role: "Editor", icon: Film, color: "#4ECDC4", note: "Silence before the scare." },
  ],
}

const defaultStyles: StyleNote[] = [
  { role: "Director", icon: User, color: "#FF6B6B", note: "Waiting for genre selection..." },
  { role: "Cinematographer", icon: Camera, color: "#45B7D1", note: "Waiting for genre selection..." },
  { role: "Editor", icon: Film, color: "#4ECDC4", note: "Waiting for genre selection..." },
]

interface CinematicStylePreviewProps {
  selectedGenre: string | null
}

export function CinematicStylePreview({ selectedGenre }: CinematicStylePreviewProps) {
  const styles = selectedGenre ? genreStyles[selectedGenre] || defaultStyles : defaultStyles

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Clapperboard className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">Cinematic Style Preview</h3>
          <p className="text-xs text-muted-foreground">How your AI crew adapts</p>
        </div>
      </div>

      <div className="space-y-4">
        {styles.map((style) => {
          const Icon = style.icon
          return (
            <div
              key={style.role}
              className={`p-3 rounded-xl bg-secondary/50 border border-border transition-all duration-300 ${
                selectedGenre ? "opacity-100" : "opacity-60"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${style.color}20` }}
                >
                  <Icon className="h-3.5 w-3.5" style={{ color: style.color }} />
                </div>
                <span className="text-xs font-medium text-foreground">{style.role}</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed pl-8">
                {style.note}
              </p>
            </div>
          )
        })}
      </div>

      {!selectedGenre && (
        <p className="text-xs text-muted-foreground text-center mt-4 pt-4 border-t border-border">
          Select a genre to see AI crew adaptations
        </p>
      )}
    </div>
  )
}
