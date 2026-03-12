"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, RefreshCw, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DashboardBackground } from "@/components/dashboard/dashboard-background"
import { StepProgress } from "@/components/new-film/step-progress"
import { SceneSelector } from "@/components/new-film/scene-selector"
import { AgentDebate } from "@/components/new-film/agent-debate"
import { ParameterBoard } from "@/components/new-film/parameter-board"

export default function PlanningPage() {
  const [selectedScene, setSelectedScene] = useState(0)
  const [isRegenerating, setIsRegenerating] = useState(false)
  const [isApproved, setIsApproved] = useState(false)

  const handleRegenerate = () => {
    setIsRegenerating(true)
    setIsApproved(false)
    setTimeout(() => setIsRegenerating(false), 2000)
  }

  const handleApprove = () => {
    setIsApproved(true)
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <DashboardBackground />
      
      <div className="relative z-10">
        {/* Step Progress */}
        <div className="border-b border-border bg-card/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <StepProgress currentStep={5} />
          </div>
        </div>

        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">AI Crew Planning</h1>
          <p className="text-muted-foreground">
            Your AI film crew is debating the cinematic parameters for each scene.
          </p>
        </div>

        {/* Main Content - Three Column Layout */}
        <div className="max-w-7xl mx-auto px-4 pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Panel - Scene Selector */}
            <div className="lg:col-span-2">
              <SceneSelector 
                selectedScene={selectedScene} 
                onSelectScene={setSelectedScene} 
              />
            </div>

            {/* Center Panel - Agent Debate */}
            <div className="lg:col-span-6">
              <AgentDebate 
                sceneIndex={selectedScene} 
                isRegenerating={isRegenerating}
              />
              
              {/* Action Buttons */}
              <div className="flex gap-3 mt-4">
                <Button
                  variant="outline"
                  onClick={handleRegenerate}
                  disabled={isRegenerating}
                  className="border-border hover:bg-secondary"
                >
                  <RefreshCw className={`h-4 w-4 mr-2 ${isRegenerating ? 'animate-spin' : ''}`} />
                  Regenerate Discussion
                </Button>
                <Button
                  onClick={handleApprove}
                  disabled={isApproved}
                  className={`${isApproved ? 'bg-[#4ECDC4] hover:bg-[#4ECDC4]' : 'bg-primary hover:bg-primary/90'} text-primary-foreground`}
                >
                  {isApproved ? (
                    <>
                      <Check className="h-4 w-4 mr-2" />
                      Plan Approved
                    </>
                  ) : (
                    'Approve Plan'
                  )}
                </Button>
              </div>
            </div>

            {/* Right Panel - Parameter Board */}
            <div className="lg:col-span-4">
              <ParameterBoard sceneIndex={selectedScene} />
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-md border-t border-border z-20">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <Button variant="outline" className="border-border hover:bg-secondary" asChild>
              <Link href="/new-film/scenes">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Link>
            </Button>
            <Button 
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(69,183,209,0.3)]"
              asChild
            >
              <Link href="/new-film/cast-sheet">
                Continue to Cast Sheet
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
