"use client"

interface Scene {
  id: string
  number: number
  title: string
  description: string
  duration: number
  structure: "opening" | "rising" | "confrontation" | "resolution"
}

interface StoryStructurePanelProps {
  scenes: Scene[]
}

const structureSteps = [
  {
    id: "opening",
    label: "Opening",
    description: "Establish the world and characters",
    color: "#45B7D1",
  },
  {
    id: "rising",
    label: "Rising Tension",
    description: "Build conflict and stakes",
    color: "#4ECDC4",
  },
  {
    id: "confrontation",
    label: "Confrontation",
    description: "Peak dramatic moment",
    color: "#FF6B6B",
  },
  {
    id: "resolution",
    label: "Resolution",
    description: "Conclude the narrative",
    color: "#F7DC6F",
  },
]

export function StoryStructurePanel({ scenes }: StoryStructurePanelProps) {
  const getScenesByStructure = (structureId: string) => {
    return scenes.filter((s) => s.structure === structureId)
  }

  return (
    <div className="rounded-xl bg-card border border-border p-5 sticky top-24">
      <h3 className="font-semibold text-foreground mb-4">Story Structure</h3>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-[11px] top-3 bottom-3 w-0.5 bg-border" />

        <div className="space-y-6">
          {structureSteps.map((step, index) => {
            const matchingScenes = getScenesByStructure(step.id)
            const hasScenes = matchingScenes.length > 0

            return (
              <div key={step.id} className="relative pl-8">
                {/* Node */}
                <div
                  className={`absolute left-0 top-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    hasScenes
                      ? "border-transparent"
                      : "border-border bg-card"
                  }`}
                  style={{
                    backgroundColor: hasScenes ? step.color : undefined,
                    boxShadow: hasScenes ? `0 0 12px ${step.color}50` : undefined,
                  }}
                >
                  {hasScenes && (
                    <span className="text-[10px] font-bold text-background">
                      {matchingScenes.length}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div>
                  <p
                    className="font-medium text-sm transition-colors"
                    style={{ color: hasScenes ? step.color : undefined }}
                  >
                    {step.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>

                  {/* Matching scenes */}
                  {hasScenes && (
                    <div className="mt-2 space-y-1">
                      {matchingScenes.map((scene) => (
                        <div
                          key={scene.id}
                          className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground"
                        >
                          <span className="font-mono" style={{ color: step.color }}>
                            #{scene.number}
                          </span>{" "}
                          {scene.title}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Total Duration */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Total Duration</span>
          <span className="font-mono text-foreground">
            {scenes.reduce((acc, s) => acc + s.duration, 0)} seconds
          </span>
        </div>
        <div className="flex items-center justify-between text-sm mt-1">
          <span className="text-muted-foreground">Total Scenes</span>
          <span className="font-mono text-foreground">{scenes.length}</span>
        </div>
      </div>
    </div>
  )
}
