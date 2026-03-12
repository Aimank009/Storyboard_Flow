"use client"

import { useState } from "react"
import { Trash2, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Prop {
  id: string
  type: string
  x: number
  y: number
  isDragging?: boolean
}

const PROP_TYPES = ["Chair", "Lamp", "Glass", "Phone", "Table"]

interface PropPlacementToolProps {
  isActive: boolean
  onPropsChange: (props: Prop[]) => void
}

export function PropPlacementTool({ isActive, onPropsChange }: PropPlacementToolProps) {
  const [props, setProps] = useState<Prop[]>([])
  const [selectedPropType, setSelectedPropType] = useState<string>("Chair")
  const [draggedPropId, setDraggedPropId] = useState<string | null>(null)

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isActive) return

    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newProp: Prop = {
      id: `prop-${Date.now()}`,
      type: selectedPropType,
      x,
      y,
    }

    const updatedProps = [...props, newProp]
    setProps(updatedProps)
    onPropsChange(updatedProps)
  }

  const handlePropMouseDown = (
    e: React.MouseEvent<HTMLDivElement>,
    propId: string
  ) => {
    e.stopPropagation()
    setDraggedPropId(propId)
  }

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!draggedPropId || !isActive) return

    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    setProps(
      props.map((p) =>
        p.id === draggedPropId
          ? { ...p, x, y }
          : p
      )
    )
  }

  const handleCanvasMouseUp = () => {
    if (draggedPropId) {
      onPropsChange(props)
      setDraggedPropId(null)
    }
  }

  const handleRemoveProp = (propId: string) => {
    const updatedProps = props.filter((p) => p.id !== propId)
    setProps(updatedProps)
    onPropsChange(updatedProps)
  }

  const handleClearProps = () => {
    setProps([])
    onPropsChange([])
  }

  const getPropIcon = (type: string): string => {
    switch (type) {
      case "Chair":
        return "🪑"
      case "Lamp":
        return "💡"
      case "Glass":
        return "🥃"
      case "Phone":
        return "📱"
      case "Table":
        return "🪑"
      default:
        return "📦"
    }
  }

  return (
    <div
      onClick={handleCanvasClick}
      onMouseMove={handleCanvasMouseMove}
      onMouseUp={handleCanvasMouseUp}
      onMouseLeave={handleCanvasMouseUp}
      className="absolute inset-0 cursor-crosshair"
    >
      {/* Render props */}
      {props.map((prop) => (
        <div
          key={prop.id}
          onMouseDown={(e) => handlePropMouseDown(e, prop.id)}
          className={`absolute flex items-center justify-center w-12 h-12 rounded-lg border-2 cursor-move transition-all ${
            draggedPropId === prop.id
              ? "border-amber-400 bg-amber-500/20 shadow-[0_0_12px_rgba(251,191,36,0.4)]"
              : "border-amber-400/50 bg-amber-500/10 hover:border-amber-400 hover:bg-amber-500/20"
          }`}
          style={{
            left: `${prop.x - 24}px`,
            top: `${prop.y - 24}px`,
          }}
        >
          <div className="relative">
            <span className="text-xl">{getPropIcon(prop.type)}</span>
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleRemoveProp(prop.id)
              }}
              className="absolute -top-2 -right-2 bg-red-500/80 hover:bg-red-600 text-white rounded-full p-0.5 opacity-0 hover:opacity-100 transition-opacity"
              title="Remove prop"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        </div>
      ))}

      {/* Tool Controls - Bottom Left */}
      {isActive && (
        <div className="absolute bottom-4 left-4 flex flex-col gap-2 z-30">
          <div className="bg-card/80 backdrop-blur-sm border border-border rounded p-3">
            <p className="text-xs text-muted-foreground mb-2">Select Prop Type</p>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {PROP_TYPES.map((propType) => (
                <button
                  key={propType}
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedPropType(propType)
                  }}
                  className={`px-2 py-1 rounded text-xs font-medium transition-all ${
                    selectedPropType === propType
                      ? "bg-amber-500/80 text-white"
                      : "bg-secondary/50 text-foreground hover:bg-secondary"
                  }`}
                >
                  {propType}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mb-2">
              Click canvas to place props
            </p>
          </div>

          {props.length > 0 && (
            <Button
              size="sm"
              variant="destructive"
              className="gap-2"
              onClick={(e) => {
                e.stopPropagation()
                handleClearProps()
              }}
            >
              <Trash2 className="h-4 w-4" />
              Clear Props
            </Button>
          )}
        </div>
      )}

      {/* Prop Counter */}
      {isActive && props.length > 0 && (
        <div className="absolute top-4 left-4 bg-card/80 backdrop-blur-sm border border-border rounded px-3 py-1 z-30">
          <p className="text-xs text-muted-foreground">
            Props: <span className="text-foreground font-semibold">{props.length}</span>
          </p>
        </div>
      )}
    </div>
  )
}
