"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DashboardBackground } from "@/components/dashboard/dashboard-background"
import { StepProgress } from "@/components/new-film/step-progress"
import { SceneList } from "@/components/new-film/scene-list"
import { StoryStructurePanel } from "@/components/new-film/story-structure-panel"

const initialScenes = [
  {
    id: "1",
    number: 1,
    title: "Rainy City Introduction",
    description: "Detective Marcus walks through a rain soaked street filled with neon reflections.",
    duration: 15,
    structure: "opening" as const,
  },
  {
    id: "2",
    number: 2,
    title: "Bar Interior",
    description: "Marcus enters a dim bar and spots Viktor sitting alone under a flickering light.",
    duration: 20,
    structure: "rising" as const,
  },
  {
    id: "3",
    number: 3,
    title: "The Interrogation",
    description: "Marcus questions Viktor while thunder rumbles outside.",
    duration: 30,
    structure: "confrontation" as const,
  },
  {
    id: "4",
    number: 4,
    title: "The Revelation",
    description: "Viktor finally reveals the truth that changes everything.",
    duration: 20,
    structure: "resolution" as const,
  },
]

export default function ScenesPage() {
  const [scenes, setScenes] = useState(initialScenes)

  const handleReorder = (newScenes: typeof scenes) => {
    setScenes(newScenes.map((scene, index) => ({ ...scene, number: index + 1 })))
  }

  const handleAddScene = () => {
    const newScene = {
      id: `${Date.now()}`,
      number: scenes.length + 1,
      title: "New Scene",
      description: "Describe what happens in this scene...",
      duration: 15,
      structure: "rising" as const,
    }
    setScenes([...scenes, newScene])
  }

  const handleDeleteScene = (id: string) => {
    setScenes(scenes.filter((s) => s.id !== id).map((scene, index) => ({ ...scene, number: index + 1 })))
  }

  const handleDuplicateScene = (id: string) => {
    const sceneIndex = scenes.findIndex((s) => s.id === id)
    if (sceneIndex === -1) return
    const scene = scenes[sceneIndex]
    const newScene = {
      ...scene,
      id: `${Date.now()}`,
      title: `${scene.title} (Copy)`,
    }
    const newScenes = [...scenes]
    newScenes.splice(sceneIndex + 1, 0, newScene)
    setScenes(newScenes.map((s, index) => ({ ...s, number: index + 1 })))
  }

  const handleEditScene = (id: string, updates: Partial<typeof scenes[0]>) => {
    setScenes(scenes.map((s) => (s.id === id ? { ...s, ...updates } : s)))
  }

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <DashboardBackground />

      <div className="relative z-10">
        {/* Progress Bar */}
        <div className="border-b border-border bg-card/50 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-6 py-4">
            <StepProgress currentStep={4} />
          </div>
        </div>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-6 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Scene Breakdown</h1>
            <p className="text-muted-foreground">
              The AI has analyzed your story and created a scene structure.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Scene List */}
            <div className="lg:col-span-2 space-y-4">
              <SceneList
                scenes={scenes}
                onReorder={handleReorder}
                onDelete={handleDeleteScene}
                onDuplicate={handleDuplicateScene}
                onEdit={handleEditScene}
              />

              {/* Add Scene Button */}
              <Button
                variant="outline"
                className="w-full border-dashed border-border hover:border-primary hover:bg-primary/5 gap-2"
                onClick={handleAddScene}
              >
                <Plus className="h-4 w-4" />
                Add Scene
              </Button>
            </div>

            {/* Story Structure Panel */}
            <div className="lg:col-span-1">
              <StoryStructurePanel scenes={scenes} />
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="flex items-center justify-between mt-12 pt-6 border-t border-border">
            <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground" asChild>
              <Link href="/new-film/style">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Link>
            </Button>

            <Button
              className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 shadow-[0_0_20px_rgba(69,183,209,0.3)]"
              asChild
            >
              <Link href="/new-film/planning">
                Continue to AI Planning
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </main>
      </div>
    </div>
  )
}
