"use client"

import { Film } from "lucide-react"

const scenes = [
  { id: 1, title: "Rainy City Introduction" },
  { id: 2, title: "Bar Interior" },
  { id: 3, title: "The Interrogation" },
  { id: 4, title: "The Revelation" },
]

interface SceneSelectorProps {
  selectedScene: number
  onSelectScene: (index: number) => void
}

export function SceneSelector({ selectedScene, onSelectScene }: SceneSelectorProps) {
  return (
    <div className="bg-card rounded-xl border border-border p-4">
      <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">
        Scenes
      </h3>
      <div className="space-y-2">
        {scenes.map((scene, index) => (
          <button
            key={scene.id}
            onClick={() => onSelectScene(index)}
            className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
              selectedScene === index
                ? "bg-primary/10 border border-primary/50 shadow-[0_0_10px_rgba(69,183,209,0.2)]"
                : "bg-secondary/50 border border-transparent hover:bg-secondary hover:border-border"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                selectedScene === index ? "bg-primary/20" : "bg-muted"
              }`}>
                <Film className={`h-4 w-4 ${selectedScene === index ? "text-primary" : "text-muted-foreground"}`} />
              </div>
              <div>
                <p className={`text-xs font-mono ${selectedScene === index ? "text-primary" : "text-muted-foreground"}`}>
                  Scene {scene.id}
                </p>
                <p className={`text-sm font-medium ${selectedScene === index ? "text-foreground" : "text-muted-foreground"}`}>
                  {scene.title}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
