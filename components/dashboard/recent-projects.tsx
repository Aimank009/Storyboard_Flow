"use client"

import { MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    id: 1,
    title: "Neon District",
    genre: "Sci-Fi",
    lastEdited: "2 hours ago",
    gradient: "from-[#45B7D1] to-[#4ECDC4]",
  },
  {
    id: 2,
    title: "Silent Echo",
    genre: "Thriller",
    lastEdited: "Yesterday",
    gradient: "from-[#FF6B6B] to-[#F7DC6F]",
  },
  {
    id: 3,
    title: "The Last Letter",
    genre: "Drama",
    lastEdited: "3 days ago",
    gradient: "from-[#4ECDC4] to-[#45B7D1]",
  },
]

export function RecentProjects() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Recent Projects</h3>
        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
          View All
        </Button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="group relative rounded-xl border border-border bg-card overflow-hidden cursor-pointer transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
          >
            {/* Thumbnail */}
            <div className={`aspect-video bg-gradient-to-br ${project.gradient} opacity-80 group-hover:opacity-100 transition-all duration-300 group-hover:scale-105`}>
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-background/20 backdrop-blur-sm flex items-center justify-center">
                  <div className="w-0 h-0 border-l-[10px] border-l-white border-y-[6px] border-y-transparent ml-1" />
                </div>
              </div>
            </div>
            
            {/* Content */}
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">{project.lastEdited}</p>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-secondary text-xs font-mono text-muted-foreground">
                  {project.genre}
                </span>
              </div>
            </div>

            {/* Hover glow */}
            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-primary/20" />
          </div>
        ))}
      </div>
    </div>
  )
}
