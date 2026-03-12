"use client"

import Link from "next/link"
import { Clapperboard, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CreateNewFilm() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 lg:p-8">
      {/* Glow effect */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
            <Clapperboard className="h-7 w-7 text-primary animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-1">Create New Film</h2>
            <p className="text-muted-foreground text-sm max-w-md">
              Start a new cinematic storyboard project. Let the AI crew bring your vision to life.
            </p>
          </div>
        </div>
        
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 shrink-0" asChild>
          <Link href="/new-film">
            <Plus className="h-4 w-4" />
            New Film Project
          </Link>
        </Button>
      </div>
    </div>
  )
}
