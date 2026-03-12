"use client"

import { DashboardBackground } from "@/components/dashboard/dashboard-background"
import { StepProgress } from "@/components/new-film/step-progress"
import { ScriptInput } from "@/components/new-film/script-input"
import { StoryTips } from "@/components/new-film/story-tips"
import { ExampleIdeas } from "@/components/new-film/example-ideas"
import { AiCrewReady } from "@/components/new-film/ai-crew-ready"
import { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function NewFilmPage() {
  const [script, setScript] = useState("")

  const handleExampleClick = (example: string) => {
    setScript(example)
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <DashboardBackground />
      
      {/* Back button */}
      <div className="fixed top-6 left-6 z-50">
        <Link 
          href="/dashboard" 
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>
      
      <main className="relative z-10 px-6 py-12 max-w-6xl mx-auto">
        {/* Step Progress */}
        <StepProgress currentStep={1} />
        
        {/* Header */}
        <div className="text-center mt-10 mb-10">
          <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-3 text-balance">
            Create a New Film
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-balance">
            Describe your story idea or paste a script to begin creating your cinematic storyboard.
          </p>
        </div>
        
        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left side - AI Crew Ready */}
          <div className="lg:col-span-2 order-3 lg:order-1">
            <AiCrewReady />
          </div>
          
          {/* Center - Script Input */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <ScriptInput value={script} onChange={setScript} />
            
            {/* Example Ideas */}
            <div className="mt-6">
              <ExampleIdeas onSelect={handleExampleClick} />
            </div>
          </div>
          
          {/* Right side - Story Tips */}
          <div className="lg:col-span-3 order-2 lg:order-3">
            <StoryTips />
          </div>
        </div>
      </main>
    </div>
  )
}
