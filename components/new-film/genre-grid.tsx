"use client"

import { Check } from "lucide-react"

interface Genre {
  id: string
  title: string
  description: string
  gradient: string
}

const genres: Genre[] = [
  {
    id: "crime-noir",
    title: "Crime / Noir",
    description: "Dark cinematic lighting and tense framing.",
    gradient: "from-slate-900 via-slate-800 to-zinc-900",
  },
  {
    id: "thriller",
    title: "Thriller",
    description: "High tension scenes and dramatic pacing.",
    gradient: "from-red-950 via-zinc-900 to-slate-900",
  },
  {
    id: "drama",
    title: "Drama",
    description: "Character-focused storytelling.",
    gradient: "from-amber-950 via-stone-900 to-neutral-900",
  },
  {
    id: "sci-fi",
    title: "Sci-Fi",
    description: "Wide cinematic environments and futuristic visuals.",
    gradient: "from-cyan-950 via-slate-900 to-blue-950",
  },
  {
    id: "comedy",
    title: "Comedy",
    description: "Light tone and expressive character framing.",
    gradient: "from-yellow-950 via-orange-950 to-amber-950",
  },
  {
    id: "horror",
    title: "Horror",
    description: "Dark atmosphere and suspenseful camera work.",
    gradient: "from-zinc-950 via-neutral-900 to-stone-950",
  },
]

interface GenreGridProps {
  selectedGenre: string | null
  onSelectGenre: (genre: string) => void
}

export function GenreGrid({ selectedGenre, onSelectGenre }: GenreGridProps) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {genres.map((genre) => {
        const isSelected = selectedGenre === genre.id

        return (
          <button
            key={genre.id}
            onClick={() => onSelectGenre(genre.id)}
            className="group relative text-left"
          >
            {/* Glow effect */}
            <div
              className={`absolute -inset-1 rounded-2xl blur-lg transition-opacity duration-300 ${
                isSelected
                  ? "opacity-100 bg-primary/30"
                  : "opacity-0 group-hover:opacity-50 bg-primary/20"
              }`}
            />

            {/* Card */}
            <div
              className={`relative rounded-xl border overflow-hidden transition-all duration-300 ${
                isSelected
                  ? "border-primary shadow-[0_0_20px_rgba(69,183,209,0.3)]"
                  : "border-border group-hover:border-primary/50"
              }`}
            >
              {/* Visual Preview */}
              <div
                className={`aspect-[4/3] bg-gradient-to-br ${genre.gradient} flex items-end p-4 transition-transform duration-500 group-hover:scale-105`}
              >
                {/* Film poster lines effect */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 left-4 right-4 h-px bg-white/30" />
                  <div className="absolute bottom-12 left-4 right-4 h-px bg-white/30" />
                  <div className="absolute top-4 bottom-12 left-4 w-px bg-white/30" />
                  <div className="absolute top-4 bottom-12 right-4 w-px bg-white/30" />
                </div>

                {/* Selected checkmark */}
                {isSelected && (
                  <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                    <Check className="h-4 w-4 text-primary-foreground" />
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4 bg-card">
                <h3 className="font-semibold text-foreground mb-1">
                  {genre.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {genre.description}
                </p>
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}
