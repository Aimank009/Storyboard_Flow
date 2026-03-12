"use client"

import { useState } from "react"
import { Copy, GripVertical, Pencil, Trash2, Clock, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

interface Scene {
  id: string
  number: number
  title: string
  description: string
  duration: number
  structure: "opening" | "rising" | "confrontation" | "resolution"
}

interface SceneListProps {
  scenes: Scene[]
  onReorder: (scenes: Scene[]) => void
  onDelete: (id: string) => void
  onDuplicate: (id: string) => void
  onEdit: (id: string, updates: Partial<Scene>) => void
}

export function SceneList({ scenes, onReorder, onDelete, onDuplicate, onEdit }: SceneListProps) {
  const [draggedId, setDraggedId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState({ title: "", description: "", duration: 15 })

  const handleDragStart = (id: string) => {
    setDraggedId(id)
  }

  const handleDragOver = (e: React.DragEvent, targetId: string) => {
    e.preventDefault()
    if (!draggedId || draggedId === targetId) return

    const draggedIndex = scenes.findIndex((s) => s.id === draggedId)
    const targetIndex = scenes.findIndex((s) => s.id === targetId)

    if (draggedIndex === -1 || targetIndex === -1) return

    const newScenes = [...scenes]
    const [removed] = newScenes.splice(draggedIndex, 1)
    newScenes.splice(targetIndex, 0, removed)
    onReorder(newScenes)
  }

  const handleDragEnd = () => {
    setDraggedId(null)
  }

  const startEditing = (scene: Scene) => {
    setEditingId(scene.id)
    setEditForm({ title: scene.title, description: scene.description, duration: scene.duration })
  }

  const saveEdit = (id: string) => {
    onEdit(id, editForm)
    setEditingId(null)
  }

  const cancelEdit = () => {
    setEditingId(null)
  }

  return (
    <div className="space-y-3">
      {scenes.map((scene) => (
        <div
          key={scene.id}
          draggable
          onDragStart={() => handleDragStart(scene.id)}
          onDragOver={(e) => handleDragOver(e, scene.id)}
          onDragEnd={handleDragEnd}
          className={`group relative rounded-xl bg-card border border-border p-4 transition-all duration-200 hover:border-primary/30 hover:shadow-[0_0_20px_rgba(69,183,209,0.1)] hover:-translate-y-0.5 cursor-grab active:cursor-grabbing ${
            draggedId === scene.id ? "opacity-50" : ""
          }`}
        >
          <div className="flex items-start gap-4">
            {/* Drag Handle */}
            <div className="flex-shrink-0 pt-1 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors">
              <GripVertical className="h-5 w-5" />
            </div>

            {/* Scene Number */}
            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <span className="text-lg font-bold text-primary font-mono">{scene.number}</span>
            </div>

            {/* Scene Content */}
            <div className="flex-1 min-w-0">
              {editingId === scene.id ? (
                <div className="space-y-3">
                  <Input
                    value={editForm.title}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    className="bg-secondary border-border"
                    placeholder="Scene title"
                  />
                  <Textarea
                    value={editForm.description}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                    className="bg-secondary border-border resize-none"
                    rows={2}
                    placeholder="Scene description"
                  />
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      value={editForm.duration}
                      onChange={(e) => setEditForm({ ...editForm, duration: parseInt(e.target.value) || 15 })}
                      className="bg-secondary border-border w-24"
                      min={5}
                      max={120}
                    />
                    <span className="text-sm text-muted-foreground">seconds</span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => saveEdit(scene.id)} className="gap-1">
                      <Check className="h-3 w-3" />
                      Save
                    </Button>
                    <Button size="sm" variant="ghost" onClick={cancelEdit} className="gap-1">
                      <X className="h-3 w-3" />
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="font-semibold text-foreground mb-1">{scene.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{scene.description}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span className="font-mono">{scene.duration} seconds</span>
                  </div>
                </>
              )}
            </div>

            {/* Action Buttons */}
            {editingId !== scene.id && (
              <div className="flex-shrink-0 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 text-muted-foreground hover:text-foreground"
                  onClick={() => startEditing(scene)}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 text-muted-foreground hover:text-foreground"
                  onClick={() => onDuplicate(scene.id)}
                >
                  <Copy className="h-3.5 w-3.5" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  onClick={() => onDelete(scene.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
