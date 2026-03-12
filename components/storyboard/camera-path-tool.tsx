"use client"

import { useState } from "react"
import { Trash2, Wand2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CameraPath {
  id: string
  points: Array<{ x: number; y: number }>
  type: "Pan" | "Dolly" | "Tracking Shot" | "Orbit" | null
}

interface CameraPathToolProps {
  isActive: boolean
  onPathChange: (path: CameraPath) => void
}

export function CameraPathTool({ isActive, onPathChange }: CameraPathToolProps) {
  const [paths, setPaths] = useState<CameraPath[]>([])
  const [isDrawing, setIsDrawing] = useState(false)
  const [currentPath, setCurrentPath] = useState<CameraPath | null>(null)

  const handleCanvasMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isActive) return

    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    setIsDrawing(true)
    setCurrentPath({
      id: `path-${Date.now()}`,
      points: [{ x, y }],
      type: null,
    })
  }

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isActive || !isDrawing || !currentPath) return

    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    setCurrentPath({
      ...currentPath,
      points: [...currentPath.points, { x, y }],
    })
  }

  const handleCanvasMouseUp = () => {
    if (!isActive || !currentPath) return
    setIsDrawing(false)
  }

  const detectMotionType = (path: CameraPath): CameraPath["type"] => {
    if (path.points.length < 2) return null

    const start = path.points[0]
    const end = path.points[path.points.length - 1]
    const dx = Math.abs(end.x - start.x)
    const dy = Math.abs(end.y - start.y)

    // Pan - mostly horizontal movement
    if (dx > dy && dx > 50) return "Pan"
    // Tilt - mostly vertical movement
    if (dy > dx && dy > 50) return "Tracking Shot"
    // Dolly - diagonal movement
    if (dx > 30 && dy > 30) return "Dolly"
    // Orbit - circular pattern
    return "Orbit"
  }

  const handleSavePath = () => {
    if (currentPath && currentPath.points.length > 2) {
      const newPath = {
        ...currentPath,
        type: detectMotionType(currentPath),
      }
      setPaths([...paths, newPath])
      onPathChange(newPath)
      setCurrentPath(null)
    }
  }

  const handleClearPaths = () => {
    setPaths([])
    setCurrentPath(null)
  }

  return (
    <div
      onMouseDown={handleCanvasMouseDown}
      onMouseMove={handleCanvasMouseMove}
      onMouseUp={handleCanvasMouseUp}
      onMouseLeave={handleCanvasMouseUp}
      className="absolute inset-0 cursor-crosshair"
    >
      {/* Render current path being drawn */}
      {currentPath && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <polyline
            points={currentPath.points.map((p) => `${p.x},${p.y}`).join(" ")}
            stroke="#3B82F6"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Draw points */}
          {currentPath.points.map((point, i) => (
            <circle
              key={i}
              cx={point.x}
              cy={point.y}
              r="4"
              fill={i === 0 ? "#10B981" : i === currentPath.points.length - 1 ? "#EF4444" : "#3B82F6"}
            />
          ))}
        </svg>
      )}

      {/* Render saved paths */}
      {paths.map((path) => (
        <svg key={path.id} className="absolute inset-0 w-full h-full pointer-events-none">
          <polyline
            points={path.points.map((p) => `${p.x},${p.y}`).join(" ")}
            stroke="#60A5FA"
            strokeWidth="2"
            fill="none"
            opacity="0.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Path type label */}
          {path.type && (
            <text
              x={path.points[Math.floor(path.points.length / 2)].x}
              y={path.points[Math.floor(path.points.length / 2)].y - 10}
              fill="#60A5FA"
              fontSize="12"
              fontWeight="bold"
              textAnchor="middle"
            >
              {path.type}
            </text>
          )}
        </svg>
      ))}

      {/* Tool Controls - Bottom Left */}
      {isActive && (
        <div className="absolute bottom-4 left-4 flex gap-2 z-30">
          {currentPath && currentPath.points.length > 2 && (
            <Button
              size="sm"
              className="gap-2 bg-blue-500/80 hover:bg-blue-600 text-white"
              onClick={handleSavePath}
            >
              <Wand2 className="h-4 w-4" />
              Save Path
            </Button>
          )}

          {paths.length > 0 && (
            <Button
              size="sm"
              variant="destructive"
              className="gap-2"
              onClick={handleClearPaths}
            >
              <Trash2 className="h-4 w-4" />
              Clear Paths
            </Button>
          )}

          {!isDrawing && currentPath && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => setCurrentPath(null)}
            >
              Cancel
            </Button>
          )}
        </div>
      )}

      {/* Path Counter */}
      {isActive && paths.length > 0 && (
        <div className="absolute top-4 left-4 bg-card/80 backdrop-blur-sm border border-border rounded px-3 py-1 z-30">
          <p className="text-xs text-muted-foreground">
            Paths: <span className="text-foreground font-semibold">{paths.length}</span>
          </p>
        </div>
      )}
    </div>
  )
}
