"use client"

import { useState } from "react"
import {
  Clapperboard,
  Users,
  Eye,
  Binoculars,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface PerspectiveModeProps {
  onPerspectiveChange: (perspective: PerspectiveMode) => void
}

export type PerspectiveMode = "director" | "audience" | "character-pov" | "observer"

const perspectives = [
  {
    id: "director",
    label: "Director View",
    description: "Full cinematic perspective with all visual elements",
    icon: Clapperboard,
    color: "bg-blue-500/10 border-blue-500/30 hover:border-blue-500/50",
    iconColor: "text-blue-400",
  },
  {
    id: "audience",
    label: "Audience View",
    description: "Theater-like perspective from the audience seats",
    icon: Users,
    color: "bg-amber-500/10 border-amber-500/30 hover:border-amber-500/50",
    iconColor: "text-amber-400",
  },
  {
    id: "character-pov",
    label: "Character POV",
    description: "First-person perspective from a character's eyes",
    icon: Eye,
    color: "bg-purple-500/10 border-purple-500/30 hover:border-purple-500/50",
    iconColor: "text-purple-400",
  },
  {
    id: "observer",
    label: "Observer POV",
    description: "Neutral third-person observer perspective",
    icon: Binoculars,
    color: "bg-cyan-500/10 border-cyan-500/30 hover:border-cyan-500/50",
    iconColor: "text-cyan-400",
  },
]

const characterList = [
  "Marcus Cole",
  "Viktor Ashford",
  "Elara Voss",
]

export function PerspectiveModePanel({
  onPerspectiveChange,
}: PerspectiveModeProps) {
  const [selectedPerspective, setSelectedPerspective] =
    useState<PerspectiveMode>("director")
  const [selectedCharacter, setSelectedCharacter] = useState(
    characterList[0]
  )
  const [isGenerating, setIsGenerating] = useState(false)

  const handlePerspectiveSelect = (perspective: PerspectiveMode) => {
    setSelectedPerspective(perspective)
    setIsGenerating(true)

    // Simulate perspective change
    setTimeout(() => {
      onPerspectiveChange(perspective)
      setIsGenerating(false)
    }, 800)
  }

  return (
    <div className="h-full w-80 bg-secondary/50 border-l border-border flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border/50">
        <h3 className="font-semibold text-foreground text-sm">
          Perspective Mode
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          Change the camera viewpoint
        </p>
      </div>

      {/* Perspectives Grid */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {perspectives.map((perspective) => {
          const Icon = perspective.icon
          const isSelected = selectedPerspective === perspective.id

          return (
            <button
              key={perspective.id}
              onClick={() =>
                handlePerspectiveSelect(perspective.id as PerspectiveMode)
              }
              disabled={isGenerating}
              className={`w-full p-3 rounded-lg border-2 transition-all duration-200 text-left ${
                perspective.color
              } ${
                isSelected
                  ? "border-foreground bg-primary/20"
                  : "border-transparent"
              } ${isGenerating ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              <div className="flex items-start gap-3">
                <Icon className={`h-5 w-5 flex-shrink-0 mt-0.5 ${perspective.iconColor}`} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-foreground">
                    {perspective.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {perspective.description}
                  </p>
                </div>
                {isSelected && (
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                )}
              </div>
            </button>
          )
        })}
      </div>

      {/* Character POV Selector */}
      {selectedPerspective === "character-pov" && (
        <div className="px-4 py-3 border-t border-border/50 space-y-2 bg-card/30">
          <label className="text-xs font-medium text-muted-foreground block">
            Select Character POV
          </label>
          <div className="space-y-2">
            {characterList.map((character) => (
              <button
                key={character}
                onClick={() => setSelectedCharacter(character)}
                className={`w-full px-3 py-2 rounded text-sm transition-colors ${
                  selectedCharacter === character
                    ? "bg-primary/30 text-primary border border-primary/50"
                    : "bg-secondary/50 text-muted-foreground hover:bg-secondary border border-transparent"
                }`}
              >
                POV: {character}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Active Perspective Display */}
      <div className="px-4 py-3 border-t border-border/50 bg-card/50">
        <div className="space-y-2">
          <div className="text-xs text-muted-foreground">
            <p className="font-medium text-foreground mb-1">Active Perspective</p>
            <div className="flex items-center gap-2 p-2 bg-secondary/50 rounded border border-border/50">
              {selectedPerspective === "director" && (
                <>
                  <Clapperboard className="h-4 w-4 text-blue-400" />
                  <span className="text-sm">Director View</span>
                </>
              )}
              {selectedPerspective === "audience" && (
                <>
                  <Users className="h-4 w-4 text-amber-400" />
                  <span className="text-sm">Audience View</span>
                </>
              )}
              {selectedPerspective === "character-pov" && (
                <>
                  <Eye className="h-4 w-4 text-purple-400" />
                  <span className="text-sm">{selectedCharacter}'s POV</span>
                </>
              )}
              {selectedPerspective === "observer" && (
                <>
                  <Binoculars className="h-4 w-4 text-cyan-400" />
                  <span className="text-sm">Observer POV</span>
                </>
              )}
            </div>
          </div>
        </div>

        {isGenerating && (
          <div className="mt-2 p-2 bg-amber-500/10 border border-amber-500/30 rounded flex items-center gap-2">
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" />
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: "0.1s" }} />
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: "0.2s" }} />
            </div>
            <span className="text-xs text-amber-300">Changing perspective...</span>
          </div>
        )}
      </div>
    </div>
  )
}
