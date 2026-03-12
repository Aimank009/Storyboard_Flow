"use client"

import { Film } from "lucide-react"

const projects = [
  {
    title: "Neon Shadows",
    genre: "Sci-Fi Noir",
    gradient: "from-[#45B7D1]/20 to-[#4ECDC4]/20",
  },
  {
    title: "The Last Garden",
    genre: "Drama",
    gradient: "from-[#4ECDC4]/20 to-[#F7DC6F]/20",
  },
  {
    title: "Midnight Express",
    genre: "Thriller",
    gradient: "from-[#FF6B6B]/20 to-[#45B7D1]/20",
  },
  {
    title: "Starfall",
    genre: "Fantasy",
    gradient: "from-[#9b87f5]/20 to-[#FF6B6B]/20",
  },
  {
    title: "Urban Pulse",
    genre: "Documentary",
    gradient: "from-[#F7DC6F]/20 to-[#4ECDC4]/20",
  },
  {
    title: "Echo Chamber",
    genre: "Horror",
    gradient: "from-[#FF6B6B]/20 to-[#9b87f5]/20",
  },
]

export function ShowreelSection() {
  return (
    <section id="examples" className="py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Community Showreel
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Explore films created by our community using AI Film Studio.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative rounded-xl bg-card border border-border overflow-hidden cursor-pointer transition-all duration-300 hover:border-primary/30"
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-[0_0_40px_rgba(69,183,209,0.15)]" />
              
              {/* Thumbnail */}
              <div className={`aspect-video bg-gradient-to-br ${project.gradient} flex items-center justify-center transition-transform duration-500 group-hover:scale-105`}>
                <Film className="h-12 w-12 text-muted-foreground/30" />
              </div>
              
              {/* Info */}
              <div className="p-4">
                <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <span className="inline-block px-2 py-0.5 text-xs font-mono text-muted-foreground bg-secondary rounded">
                  {project.genre}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
