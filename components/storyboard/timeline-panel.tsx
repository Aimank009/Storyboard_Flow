"use client"

import { useState } from "react"
import { GripVertical, Clock } from "lucide-react"
import type { Frame } from "@/app/new-film/storyboard/page"

interface TimelinePanelProps {
  frames: Frame[]
  selectedFrameId: string
  onSelectFrame: (id: string) => void
  onReorderFrames: (frames: Frame[]) => void
  onUpdateDuration: (frameId: string, duration: number) => void
}

export function TimelinePanel({
  frames,
  selectedFrameId,
  onSelectFrame,
  onReorderFrames,
  onUpdateDuration,
}: TimelinePanelProps) {
  const [draggedId, setDraggedId] = useState<string | null>(null)

  const totalDuration = frames.reduce((acc, f) => acc + f.duration, 0)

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
    <div className="h-[140px] border-t border-border bg-card/50 backdrop-blur-sm">
      {/* Timeline Header */}
      <div className="h-8 border-b border-border flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span className="text-xs font-medium text-foreground">Timeline</span>
        </div>
        <span className="text-xs font-mono text-muted-foreground">
          Total: {totalDuration}s
        </span>
      </div>

      {/* Timeline Track */}
      <div className="p-3 overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {frames.map((frame, index) => (
            <div
              key={frame.id}
              draggable
              onDragStart={(e) => handleDragStart(e, frame.id)}
              onDragOver={(e) => handleDragOver(e, frame.id)}
              onDragEnd={handleDragEnd}
              onClick={() => onSelectFrame(frame.id)}
              className={`group relative flex-shrink-0 rounded-lg border transition-all cursor-pointer ${
                selectedFrameId === frame.id
                  ? "border-primary bg-primary/10 shadow-[0_0_15px_rgba(69,183,209,0.2)]"
                  : "border-border bg-secondary/50 hover:border-primary/50"
              } ${draggedId === frame.id ? "opacity-50" : ""}`}
              style={{ width: `${frame.duration * 40}px`, minWidth: "100px" }}
            >
              {/* Drag Handle */}
              <div className="absolute left-1 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab">
                <GripVertical className="h-3 w-3 text-muted-foreground" />
              </div>

              {/* Clip Content */}
              <div className="p-2 pl-5 h-full flex flex-col justify-between">
                <div>
                  <p className="text-[10px] font-medium text-foreground truncate">
                    Frame {index + 1}
                  </p>
                  <p className="text-[9px] text-muted-foreground truncate">
                    {frame.title}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={frame.duration}
                    onChange={(e) =>
                      onUpdateDuration(frame.id, Math.max(1, Number(e.target.value)))
                    }
                    onClick={(e) => e.stopPropagation()}
                    className="w-8 h-4 text-[9px] font-mono bg-secondary border border-border rounded px-1 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <span className="text-[9px] text-muted-foreground">sec</span>
                </div>
              </div>

              {/* Resize Handle */}
              <div className="absolute right-0 top-0 bottom-0 w-1 bg-primary/50 opacity-0 group-hover:opacity-100 transition-opacity cursor-ew-resize rounded-r" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
