"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardBackground } from "@/components/dashboard/dashboard-background"
import { StepProgress } from "@/components/new-film/step-progress"
import { ShotCoveragePanel } from "@/components/new-film/shot-coverage-panel"

interface Scene {
  id: string
  number: number
  title: string
  description: string
}

interface Shot {
  id: string
  name: string
  enabled: boolean
  isCustom?: boolean
}

const exampleScenes: Scene[] = [
  {
    id: "1",
    number: 1,
    title: "Rainy City Introduction",
    description: "Marcus arrives at a rain-soaked street, the city lights reflecting off wet pavement.",
  },
  {
    id: "2",
    number: 2,
    title: "Bar Interior",
    description: "Interior of a dimly lit bar where the first confrontation takes place.",
  },
  {
    id: "3",
    number: 3,
    title: "Interrogation",
    description: "Intense questioning scene with Viktor revealing crucial information.",
  },
]

const defaultShots: Shot[] = [
  { id: "1", name: "Establishing Shot", enabled: true },
  { id: "2", name: "Two Shot", enabled: true },
  { id: "3", name: "Over Shoulder Marcus", enabled: true },
  { id: "4", name: "Over Shoulder Viktor", enabled: true },
  { id: "5", name: "Close Up Marcus", enabled: false },
  { id: "6", name: "Close Up Viktor", enabled: false },
  { id: "7", name: "Reaction Shot", enabled: false },
  { id: "8", name: "Insert Shot", enabled: false },
]

export default function SceneCoveragePlannerPage() {
  const [scenes] = useState<Scene[]>(exampleScenes)
  const [selectedSceneId, setSelectedSceneId] = useState<string>("1")
  const [shots, setShots] = useState<Shot[]>(defaultShots)

  const selectedScene = scenes.find((s) => s.id === selectedSceneId) || scenes[0]

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <DashboardBackground />

      <div className="relative z-10">
        {/* Step Progress */}
        <div className="border-b border-border bg-card/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <StepProgress currentStep={7} />
          </div>
        </div>

        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Scene Coverage Planner</h1>
          <p className="text-muted-foreground">
            Define the shots needed to cover the scene.
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Scene Selector and Shot Coverage */}
            <div className="lg:col-span-2 space-y-6">
              {/* Scene Selector */}
              <Card className="border-border bg-card/40">
                <CardHeader>
                  <CardTitle>Select Scene</CardTitle>
                  <CardDescription>Choose which scene to define shot coverage for</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-2">
                    {scenes.map((scene) => (
                      <button
                        key={scene.id}
                        onClick={() => setSelectedSceneId(scene.id)}
                        className={`text-left p-4 rounded-lg border-2 transition-all ${selectedSceneId === scene.id
                            ? "border-primary bg-primary/10"
                            : "border-border bg-secondary/30 hover:border-primary/50 hover:bg-secondary/50"
                          }`}
                      >
                        <div className="font-semibold text-foreground">
                          Scene {scene.number} — {scene.title}
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">
                          {scene.description}
                        </div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Current Scene Details */}
              <Card className="border-border bg-card/40">
                <CardHeader>
                  <CardTitle>Scene {selectedScene.number}: {selectedScene.title}</CardTitle>
                  <CardDescription>Define shot coverage for this scene</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">
                        Description
                      </label>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {selectedScene.description}
                      </p>
                    </div>

                    <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                      <div className="text-sm font-medium text-primary mb-2">
                        Coverage Summary
                      </div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <div>
                          Total Shots: <span className="text-foreground font-medium">{shots.length}</span>
                        </div>
                        <div>
                          Enabled Shots: <span className="text-foreground font-medium">{shots.filter(s => s.enabled).length}</span>
                        </div>
                        <div className="text-xs text-muted-foreground mt-2">
                          Adjust shot selections on the right panel to customize your coverage approach.
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Shot Coverage Panel */}
            <div className="lg:col-span-1">
              <div className="sticky top-20">
                <ShotCoveragePanel shots={shots} onShotsChange={setShots} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-md border-t border-border z-20">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <Button variant="outline" className="border-border hover:bg-secondary" asChild>
              <Link href="/new-film/cast-sheet">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Cast Sheet
              </Link>
            </Button>
            <Button
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(69,183,209,0.3)]"
              asChild
            >
              <Link href="/new-film/storyboard">
                Generate Storyboard
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
