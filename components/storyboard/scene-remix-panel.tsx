"use client"

import { useState } from "react"
import { Shuffle, Swords, Volume2, Heart, Loader2, Check, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface SceneRemixPanelProps {
  currentScene: string
  onRemixGenerate: (remixType: string) => void
}

const remixOptions = [
  {
    id: "aggressive",
    label: "Aggressive Confrontation",
    description: "High tension, raised voices, physical intensity",
    icon: Swords,
    color: "text-red-400",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/30",
    hoverBg: "hover:bg-red-500/20",
  },
  {
    id: "quiet",
    label: "Quiet Tension",
    description: "Subtle unease, meaningful pauses, restrained emotion",
    icon: Volume2,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/30",
    hoverBg: "hover:bg-blue-500/20",
  },
  {
    id: "emotional",
    label: "Emotional Dialogue",
    description: "Vulnerability, deep connection, heartfelt exchanges",
    icon: Heart,
    color: "text-pink-400",
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/30",
    hoverBg: "hover:bg-pink-500/20",
  },
]

export function SceneRemixPanel({
  currentScene,
  onRemixGenerate,
}: SceneRemixPanelProps) {
  const [selectedRemix, setSelectedRemix] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedRemixes, setGeneratedRemixes] = useState<string[]>([])

  const handleGenerate = async () => {
    if (!selectedRemix) return

    setIsGenerating(true)

    // Simulate generation time
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setGeneratedRemixes((prev) => [...prev, selectedRemix])
    onRemixGenerate(selectedRemix)
    setIsGenerating(false)
  }

  const handleReset = () => {
    setSelectedRemix(null)
    setGeneratedRemixes([])
  }

  return (
    <div className="w-80 bg-card/50 backdrop-blur-sm border-l border-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2 mb-1">
          <Shuffle className="h-5 w-5 text-primary" />
          <h2 className="text-sm font-semibold text-foreground">Scene Remix</h2>
        </div>
        <p className="text-xs text-muted-foreground">
          Generate alternate versions of your scene
        </p>
      </div>

      {/* Current Scene */}
      <div className="p-4 border-b border-border">
        <div className="text-xs text-muted-foreground mb-1">Current Scene</div>
        <div className="text-sm font-medium text-foreground">{currentScene}</div>
      </div>

      {/* Remix Options */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider">
          Remix Options
        </div>

        <div className="space-y-3">
          {remixOptions.map((option) => {
            const Icon = option.icon
            const isSelected = selectedRemix === option.id
            const isGenerated = generatedRemixes.includes(option.id)

            return (
              <button
                key={option.id}
                onClick={() => setSelectedRemix(option.id)}
                disabled={isGenerating}
                className={cn(
                  "w-full p-4 rounded-lg border transition-all text-left relative",
                  option.bgColor,
                  option.borderColor,
                  option.hoverBg,
                  isSelected && "ring-2 ring-primary ring-offset-2 ring-offset-background",
                  isGenerating && "opacity-50 cursor-not-allowed"
                )}
              >
                {isGenerated && (
                  <div className="absolute top-2 right-2">
                    <Check className="h-4 w-4 text-green-400" />
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <div className={cn("p-2 rounded-md", option.bgColor)}>
                    <Icon className={cn("h-5 w-5", option.color)} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-foreground mb-1">
                      {option.label}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {option.description}
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Generation Preview */}
        {selectedRemix && (
          <div className="mt-6 p-4 rounded-lg bg-secondary/30 border border-border">
            <div className="text-xs font-medium text-muted-foreground mb-2">
              Preview Changes
            </div>
            <div className="text-xs text-foreground space-y-1">
              {selectedRemix === "aggressive" && (
                <>
                  <p>- Increase camera movement intensity</p>
                  <p>- Add sharp cuts between angles</p>
                  <p>- Intensify character expressions</p>
                  <p>- Adjust lighting for higher contrast</p>
                </>
              )}
              {selectedRemix === "quiet" && (
                <>
                  <p>- Slow down frame transitions</p>
                  <p>- Add longer pauses between shots</p>
                  <p>- Soften character expressions</p>
                  <p>- Reduce camera movement</p>
                </>
              )}
              {selectedRemix === "emotional" && (
                <>
                  <p>- Focus on close-up shots</p>
                  <p>- Add reaction shots</p>
                  <p>- Warm up color grading</p>
                  <p>- Extend emotional beats</p>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Generated History */}
      {generatedRemixes.length > 0 && (
        <div className="p-4 border-t border-border">
          <div className="text-xs font-medium text-muted-foreground mb-2">
            Generated Remixes
          </div>
          <div className="flex flex-wrap gap-2">
            {generatedRemixes.map((remixId) => {
              const remix = remixOptions.find((r) => r.id === remixId)
              if (!remix) return null
              return (
                <div
                  key={remixId}
                  className={cn(
                    "px-2 py-1 rounded text-xs font-medium",
                    remix.bgColor,
                    remix.color
                  )}
                >
                  {remix.label}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="p-4 border-t border-border space-y-2">
        <Button
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          disabled={!selectedRemix || isGenerating}
          onClick={handleGenerate}
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Generating Remix...
            </>
          ) : (
            <>
              <Shuffle className="h-4 w-4 mr-2" />
              Generate Remix
            </>
          )}
        </Button>

        {generatedRemixes.length > 0 && (
          <Button
            variant="outline"
            className="w-full"
            onClick={handleReset}
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset to Original
          </Button>
        )}
      </div>
    </div>
  )
}
