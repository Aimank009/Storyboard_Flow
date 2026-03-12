"use client"

import { useState } from "react"
import { Trash2, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Light {
  id: string
  type: string
  x: number
  y: number
  intensity: number
  isDragging?: boolean
}

const LIGHT_TYPES = ["Window Light", "Street Light", "Neon Light", "Lamp Light"]

interface LightingPlacementToolProps {
  isActive: boolean
  onLightsChange: (lights: Light[]) => void
}

export function LightingPlacementTool({
  isActive,
  onLightsChange,
}: LightingPlacementToolProps) {
  const [lights, setLights] = useState<Light[]>([])
  const [selectedLightType, setSelectedLightType] = useState<string>("Window Light")
  const [draggedLightId, setDraggedLightId] = useState<string | null>(null)
  const [selectedLightId, setSelectedLightId] = useState<string | null>(null)

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isActive) return

    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newLight: Light = {
      id: `light-${Date.now()}`,
      type: selectedLightType,
      x,
      y,
      intensity: 70,
    }

    const updatedLights = [...lights, newLight]
    setLights(updatedLights)
    onLightsChange(updatedLights)
  }

  const handleLightMouseDown = (
    e: React.MouseEvent<HTMLDivElement>,
    lightId: string
  ) => {
    e.stopPropagation()
    setDraggedLightId(lightId)
    setSelectedLightId(lightId)
  }

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!draggedLightId || !isActive) return

    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    setLights(
      lights.map((l) =>
        l.id === draggedLightId
          ? { ...l, x, y }
          : l
      )
    )
  }

  const handleCanvasMouseUp = () => {
    if (draggedLightId) {
      onLightsChange(lights)
      setDraggedLightId(null)
    }
  }

  const handleRemoveLight = (lightId: string) => {
    const updatedLights = lights.filter((l) => l.id !== lightId)
    setLights(updatedLights)
    onLightsChange(updatedLights)
  }

  const handleClearLights = () => {
    setLights([])
    onLightsChange([])
    setSelectedLightId(null)
  }

  const handleIntensityChange = (lightId: string, intensity: number) => {
    const updatedLights = lights.map((l) =>
      l.id === lightId ? { ...l, intensity } : l
    )
    setLights(updatedLights)
    onLightsChange(updatedLights)
  }

  const getLightColor = (type: string): string => {
    switch (type) {
      case "Window Light":
        return "from-blue-400 to-blue-600"
      case "Street Light":
        return "from-orange-400 to-orange-600"
      case "Neon Light":
        return "from-pink-400 to-purple-600"
      case "Lamp Light":
        return "from-yellow-300 to-yellow-500"
      default:
        return "from-gray-400 to-gray-600"
    }
  }

  const getGlowColor = (type: string): string => {
    switch (type) {
      case "Window Light":
        return "rgba(96, 165, 250, 0.4)"
      case "Street Light":
        return "rgba(251, 146, 60, 0.4)"
      case "Neon Light":
        return "rgba(236, 72, 153, 0.4)"
      case "Lamp Light":
        return "rgba(253, 224, 71, 0.4)"
      default:
        return "rgba(156, 163, 175, 0.4)"
    }
  }

  const selectedLight = lights.find((l) => l.id === selectedLightId)

  return (
    <div
      onClick={handleCanvasClick}
      onMouseMove={handleCanvasMouseMove}
      onMouseUp={handleCanvasMouseUp}
      onMouseLeave={handleCanvasMouseUp}
      className="absolute inset-0 cursor-crosshair"
    >
      {/* Render lights */}
      {lights.map((light) => (
        <div
          key={light.id}
          onMouseDown={(e) => handleLightMouseDown(e, light.id)}
          className={`absolute flex items-center justify-center cursor-move transition-all`}
          style={{
            left: `${light.x - 40}px`,
            top: `${light.y - 40}px`,
          }}
        >
          {/* Light glow */}
          <div
            className={`absolute w-32 h-32 rounded-full bg-gradient-to-r ${getLightColor(
              light.type
            )} opacity-0 blur-3xl`}
            style={{
              opacity: light.intensity / 100 * 0.6,
            }}
          />

          {/* Light source */}
          <div
            className={`relative w-16 h-16 rounded-full bg-gradient-to-r ${getLightColor(
              light.type
            )} border-2 flex items-center justify-center ${
              selectedLightId === light.id
                ? "border-white shadow-[0_0_20px_rgba(255,255,255,0.6)]"
                : "border-white/50"
            }`}
          >
            <span className="text-xl">💡</span>
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleRemoveLight(light.id)
              }}
              className="absolute -top-2 -right-2 bg-red-500/80 hover:bg-red-600 text-white rounded-full p-0.5 opacity-0 hover:opacity-100 transition-opacity"
              title="Remove light"
            >
              <X className="h-3 w-3" />
            </button>
          </div>

          {/* Light type label */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-semibold text-white bg-black/50 px-2 py-1 rounded whitespace-nowrap">
            {light.type}
          </div>
        </div>
      ))}

      {/* Tool Controls - Bottom Left */}
      {isActive && (
        <div className="absolute bottom-4 left-4 flex flex-col gap-2 z-30">
          <div className="bg-card/80 backdrop-blur-sm border border-border rounded p-3 max-w-[220px]">
            <p className="text-xs text-muted-foreground mb-2">Select Light Type</p>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {LIGHT_TYPES.map((lightType) => (
                <button
                  key={lightType}
                  onClick={() => setSelectedLightType(lightType)}
                  className={`px-2 py-1 rounded text-xs font-medium transition-all ${
                    selectedLightType === lightType
                      ? "bg-yellow-500/80 text-white"
                      : "bg-secondary/50 text-foreground hover:bg-secondary"
                  }`}
                >
                  {lightType}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Click canvas to place lights
            </p>
          </div>

          {/* Intensity Control for Selected Light */}
          {selectedLight && (
            <div className="bg-card/80 backdrop-blur-sm border border-border rounded p-3">
              <p className="text-xs text-muted-foreground mb-2">Intensity</p>
              <input
                type="range"
                min="0"
                max="100"
                value={selectedLight.intensity}
                onChange={(e) =>
                  handleIntensityChange(selectedLight.id, Number(e.target.value))
                }
                className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-yellow-400"
              />
              <p className="text-xs text-foreground mt-2">
                {selectedLight.intensity}%
              </p>
            </div>
          )}

          {lights.length > 0 && (
            <Button
              size="sm"
              variant="destructive"
              className="gap-2"
              onClick={handleClearLights}
            >
              <Trash2 className="h-4 w-4" />
              Clear Lights
            </Button>
          )}
        </div>
      )}

      {/* Light Counter */}
      {isActive && lights.length > 0 && (
        <div className="absolute top-4 left-4 bg-card/80 backdrop-blur-sm border border-border rounded px-3 py-1 z-30">
          <p className="text-xs text-muted-foreground">
            Lights: <span className="text-foreground font-semibold">{lights.length}</span>
          </p>
        </div>
      )}
    </div>
  )
}
