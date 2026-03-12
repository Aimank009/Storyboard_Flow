"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown, Film, Play, Download, ArrowLeft } from "lucide-react"

interface WorkspaceHeaderProps {
  projectName: string
}

export function WorkspaceHeader({ projectName }: WorkspaceHeaderProps) {
  return (
    <header className="relative z-10 h-14 border-b border-border bg-card/80 backdrop-blur-md flex items-center justify-between px-4">
      {/* Left - Project Name */}
      <div className="flex items-center gap-3">
        <Link href="/new-film/planning">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex items-center gap-2">
          <Film className="h-5 w-5 text-primary" />
          <span className="font-medium text-foreground">{projectName}</span>
        </div>
      </div>

      {/* Center - Scene Selector */}
      <div className="absolute left-1/2 -translate-x-1/2">
        <Button variant="outline" className="gap-2 bg-secondary/50 border-border">
          <span className="text-sm">Scene 1 - Rainy City</span>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </Button>
      </div>

      {/* Right - Actions */}
      <div className="flex items-center gap-2">
        <Button variant="outline" className="gap-2 bg-secondary/50 border-border" asChild>
          <Link href="/new-film/animatic">
            <Play className="h-4 w-4" />
            <span>Preview Animatic</span>
          </Link>
        </Button>
        <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
          <Download className="h-4 w-4" />
          <span>Export</span>
        </Button>
      </div>
    </header>
  )
}
