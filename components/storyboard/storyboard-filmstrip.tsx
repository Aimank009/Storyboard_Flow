"use client"

import { useState } from "react"
import { Plus, GripVertical, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Frame } from "@/app/new-film/storyboard/page"

interface StoryboardFilmstripProps {
  frames: Frame[]
  selectedFrameId: string
  onSelectFrame: (id: string) => void
  onReorderFrames: (frames: Frame[]) => void
  onAddFrame: () => void
}

export function StoryboardFilmstrip({
  frames,
  selectedFrameId,
  onSelectFrame,
  onReorderFrames,
  onAddFrame,
}: StoryboardFilmstripProps) {
  const [draggedId, setDraggedId] = useState<string | null>(null)

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedId(id)
    e.dataTransfer.effectAllowed = "move"
  }

  const handleDragOver = (e: React.DragEvent, targetId: string) => {
    e.preventDefault()
    if (!draggedId || draggedId === targetId) return

    const draggedIndex = frames.findIndex((f) => f.id === draggedId)
    const targetIndex = frames.findIndex((f) => f.id === targetId)

    if (draggedIndex === -1 || targetIndex === -1) return

    const newFrames = [...frames]
    const [draggedFrame] = newFrames.splice(draggedIndex, 1)
    newFrames.splice(targetIndex, 0, draggedFrame)
    onReorderFrames(newFrames)
  }

  const handleDragEnd = () => {
    setDraggedId(null)
  }

  return (
    <div className="w-[200px] border-r border-border bg-card/50 backdrop-blur-sm flex flex-col">
      <div className="p-3 border-b border-border">
        <h3 className="text-sm font-medium text-foreground">Storyboard</h3>
        <p className="text-xs text-muted-foreground">{frames.length} frames</p>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {frames.map((frame, index) => (
          <div
            key={frame.id}
            draggable
            onDragStart={(e) => handleDragStart(e, frame.id)}
            onDragOver={(e) => handleDragOver(e, frame.id)}
            onDragEnd={handleDragEnd}
            onClick={() => onSelectFrame(frame.id)}
            className={`group relative rounded-lg border transition-all cursor-pointer ${
              selectedFrameId === frame.id
                ? "border-primary bg-primary/10 shadow-[0_0_15px_rgba(69,183,209,0.2)]"
                : "border-border bg-secondary/50 hover:border-primary/50"
            } ${draggedId === frame.id ? "opacity-50" : ""}`}
          >
            {/* Drag Handle */}
            <div className="absolute left-1 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab">
              <GripVertical className="h-4 w-4 text-muted-foreground" />
            </div>

            {/* Thumbnail */}
            <div className="aspect-video bg-secondary rounded-t-lg flex items-center justify-center overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-muted to-secondary flex items-center justify-center">
                <ImageIcon className="h-6 w-6 text-muted-foreground/50" />
              </div>
            </div>

            {/* Info */}
            <div className="p-2">
              <p className="text-xs font-medium text-foreground truncate">{frame.title}</p>
              <p className="text-[10px] text-muted-foreground font-mono">
                {frame.scene} • Frame {index + 1}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Add Frame Button */}
      <div className="p-2 border-t border-border">
        <Button
          variant="outline"
          className="w-full gap-2 border-dashed border-border hover:border-primary hover:bg-primary/5"
          onClick={onAddFrame}
        >
          <Plus className="h-4 w-4" />
          Add Frame
        </Button>
      </div>
    </div>
  )
}
