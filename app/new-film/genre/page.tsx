"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DashboardBackground } from "@/components/dashboard/dashboard-background"
import { StepProgress } from "@/components/new-film/step-progress"
import { GenreGrid } from "@/components/new-film/genre-grid"
import { CinematicStylePreview } from "@/components/new-film/cinematic-style-preview"

export default function GenrePage() {
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <DashboardBackground />

      <div className="relative z-10">
        {/* Top Progress Bar */}
        <div className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border py-4">
          <StepProgress currentStep={2} />
        </div>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8 max-w-7xl">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3 text-balance">
              Choose Film Genre
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-balance">
              Select the genre that best fits your story. This will guide the AI crew&apos;s cinematic decisions.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-[1fr_300px] gap-8">
            {/* Genre Grid */}
            <div>
              <GenreGrid
                selectedGenre={selectedGenre}
                onSelectGenre={setSelectedGenre}
              />
            </div>

            {/* Side Panel */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <CinematicStylePreview selectedGenre={selectedGenre} />
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="flex items-center justify-between mt-12 pt-6 border-t border-border">
            <Button
              variant="outline"
              className="gap-2 border-border hover:bg-secondary"
              asChild
            >
              <Link href="/new-film">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Link>
            </Button>

            <Button
              className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 shadow-[0_0_20px_rgba(69,183,209,0.3)] hover:shadow-[0_0_30px_rgba(69,183,209,0.4)] transition-all"
              disabled={!selectedGenre}
              asChild
            >
              <Link href="/new-film/style">
                Continue to Style
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </main>
      </div>
    </div>
  )
}
