"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DashboardBackground } from "@/components/dashboard/dashboard-background"
import { StepProgress } from "@/components/new-film/step-progress"
import { StyleGrid } from "@/components/new-film/style-grid"
import { VisualDirectionPreview } from "@/components/new-film/visual-direction-preview"

export default function StyleSelectionPage() {
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <DashboardBackground />
      
      <div className="relative z-10">
        {/* Progress Bar */}
        <div className="border-b border-border bg-card/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <StepProgress currentStep={3} />
          </div>
        </div>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-6 py-8">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Choose Visual Style
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Select the cinematic style that will guide lighting, color palette and camera language.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Style Grid - Takes 2 columns */}
            <div className="lg:col-span-2">
              <StyleGrid 
                selectedStyle={selectedStyle} 
                onSelectStyle={setSelectedStyle} 
              />
            </div>

            {/* Visual Direction Preview - Takes 1 column */}
            <div className="lg:col-span-1">
              <VisualDirectionPreview selectedStyle={selectedStyle} />
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="flex items-center justify-between mt-12 pt-6 border-t border-border">
            <Button variant="ghost" className="gap-2" asChild>
              <Link href="/new-film/genre">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Link>
            </Button>

            <Button 
              className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 shadow-[0_0_20px_rgba(69,183,209,0.3)]"
              disabled={!selectedStyle}
              asChild={!!selectedStyle}
            >
              {selectedStyle ? (
                <Link href="/new-film/scenes">
                  Continue to Scenes
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <>
                  Continue to Scenes
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </main>
      </div>
    </div>
  )
}
