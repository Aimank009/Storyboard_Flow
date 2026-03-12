"use client"

import { cn } from "@/lib/utils"
import { Sparkles, Sun, Zap, Film, Layers, Minimize2 } from "lucide-react"

const styles = [
  {
    id: "neo-noir",
    name: "Neo Noir",
    description: "Dark lighting, deep shadows, dramatic contrast.",
    icon: Sparkles,
    gradient: "from-slate-900 via-zinc-800 to-neutral-900",
    accentColor: "#FF6B6B",
  },
  {
    id: "cinematic-realism",
    name: "Cinematic Realism",
    description: "Natural lighting and grounded camera framing.",
    icon: Sun,
    gradient: "from-amber-900/80 via-stone-800 to-zinc-900",
    accentColor: "#45B7D1",
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk",
    description: "Neon colors, futuristic environments.",
    icon: Zap,
    gradient: "from-fuchsia-900/80 via-violet-900 to-cyan-900/60",
    accentColor: "#4ECDC4",
  },
  {
    id: "vintage-film",
    name: "Vintage Film",
    description: "Warm tones, film grain and classic framing.",
    icon: Film,
    gradient: "from-orange-900/70 via-amber-800/60 to-yellow-900/50",
    accentColor: "#F7DC6F",
  },
  {
    id: "graphic-novel",
    name: "Graphic Novel",
    description: "High contrast visuals inspired by comic panels.",
    icon: Layers,
    gradient: "from-zinc-900 via-neutral-800 to-stone-900",
    accentColor: "#FF6B6B",
  },
  {
    id: "minimalist-cinema",
    name: "Minimalist Cinema",
    description: "Clean compositions and simple color palettes.",
    icon: Minimize2,
    gradient: "from-gray-800 via-slate-900 to-zinc-900",
    accentColor: "#45B7D1",
  },
]

interface StyleGridProps {
  selectedStyle: string | null
  onSelectStyle: (styleId: string) => void
}

export function StyleGrid({ selectedStyle, onSelectStyle }: StyleGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {styles.map((style) => {
        const isSelected = selectedStyle === style.id
        const Icon = style.icon

        return (
          <button
            key={style.id}
            onClick={() => onSelectStyle(style.id)}
            className={cn(
              "group relative rounded-xl overflow-hidden text-left transition-all duration-300",
              "border hover:scale-[1.02]",
              isSelected
                ? "border-primary shadow-[0_0_30px_rgba(69,183,209,0.3)]"
                : "border-border hover:border-primary/50"
            )}
          >
            {/* Gradient Preview Background */}
            <div className={cn(
              "absolute inset-0 bg-gradient-to-br opacity-80",
              style.gradient
            )} />

            {/* Mood Board Lines */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-1/3 left-0 right-0 h-px bg-white/30" />
              <div className="absolute top-2/3 left-0 right-0 h-px bg-white/30" />
              <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/30" />
              <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/30" />
            </div>

            {/* Content */}
            <div className="relative z-10 p-6 h-full min-h-[160px] flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${style.accentColor}20` }}
                >
                  <Icon className="h-5 w-5" style={{ color: style.accentColor }} />
                </div>
                {isSelected && (
                  <div 
                    className="w-3 h-3 rounded-full animate-pulse"
                    style={{ backgroundColor: style.accentColor }}
                  />
                )}
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {style.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {style.description}
                </p>
              </div>
            </div>

            {/* Selected Glow */}
            {isSelected && (
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  boxShadow: `inset 0 0 30px ${style.accentColor}20`
                }}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
