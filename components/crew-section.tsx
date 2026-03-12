"use client"

import { Clapperboard, Camera, Film, Palette, Play, Eye } from "lucide-react"

const crewMembers = [
  {
    icon: Clapperboard,
    title: "Director AI",
    description: "Plans storytelling and shot composition.",
    color: "#FF6B6B",
  },
  {
    icon: Camera,
    title: "Cinematographer AI",
    description: "Designs lighting, lenses and camera framing.",
    color: "#45B7D1",
  },
  {
    icon: Film,
    title: "Editor AI",
    description: "Controls pacing and scene rhythm.",
    color: "#4ECDC4",
  },
  {
    icon: Palette,
    title: "Production Designer AI",
    description: "Creates environments and visual world.",
    color: "#F7DC6F",
  },
  {
    icon: Play,
    title: "Animatic Timeline",
    description: "Edit storyboard frames into cinematic previews.",
    color: "#9b87f5",
  },
  {
    icon: Eye,
    title: "POV Perspective Mode",
    description: "Watch scenes from character viewpoints.",
    color: "#FF8C42",
  },
]

export function CrewSection() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Your AI Film Crew
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            A complete production team powered by AI, ready to bring your vision to life.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {crewMembers.map((member) => (
            <div
              key={member.title}
              className="group relative rounded-xl bg-card border border-border p-6 transition-all duration-300 hover:border-opacity-50"
              style={{
                ["--glow-color" as string]: member.color,
              }}
            >
              {/* Hover glow effect */}
              <div 
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  boxShadow: `0 0 40px ${member.color}15, inset 0 0 40px ${member.color}05`,
                }}
              />
              
              <div className="relative">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${member.color}15` }}
                >
                  <member.icon className="h-6 w-6" style={{ color: member.color }} />
                </div>
                
                <h3 className="text-lg font-semibold text-foreground mb-2">{member.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{member.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
