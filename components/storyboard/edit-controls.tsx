"use client"

import { useState } from "react"
import { Sliders, Camera, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

export function EditControls() {
  const [overlayControls, setOverlayControls] = useState({
    colorTemp: 50,
    contrast: 50,
    volumetrics: 30,
    lightQuality: 70,
  })

  const [deepEditParams, setDeepEditParams] = useState({
    shotSize: "Medium Shot",
    cameraAngle: "Eye Level",
    focalLength: "50mm",
    aperture: "f/2.8",
    keyLight: "45° Left",
    era: "Contemporary",
    setCondition: "Weathered",
    movement: "Static",
    compositionGrid: "Rule of Thirds",
    eyeline: "Center",
    headroom: "Standard",
    aspectRatio: "2.39:1",
  })

  const deepEditOptions: Record<string, string[]> = {
    shotSize: ["Extreme Wide", "Wide Shot", "Medium Shot", "Close Up", "Extreme Close Up"],
    cameraAngle: ["Bird's Eye", "High Angle", "Eye Level", "Low Angle", "Dutch Angle"],
    focalLength: ["14mm", "24mm", "35mm", "50mm", "85mm", "135mm"],
    aperture: ["f/1.4", "f/2.8", "f/4", "f/5.6", "f/8", "f/11"],
    keyLight: ["Front", "45° Left", "45° Right", "Side Left", "Side Right", "Back"],
    era: ["1920s", "1950s", "1980s", "Contemporary", "Near Future", "Sci-Fi"],
    setCondition: ["Pristine", "Lived-in", "Weathered", "Destroyed", "Futuristic"],
    movement: ["Static", "Pan", "Tilt", "Dolly", "Crane", "Handheld"],
    compositionGrid: ["Rule of Thirds", "Golden Ratio", "Center", "Diagonal", "Symmetry"],
    eyeline: ["Upper Third", "Center", "Lower Third"],
    headroom: ["Tight", "Standard", "Loose"],
    aspectRatio: ["16:9", "2.39:1", "1.85:1", "4:3", "1:1"],
  }

  const deepEditLabels: Record<string, string> = {
    shotSize: "Shot Size",
    cameraAngle: "Camera Angle",
    focalLength: "Focal Length",
    aperture: "Aperture",
    keyLight: "Key Light Direction",
    era: "Era",
    setCondition: "Set Condition",
    movement: "Movement",
    compositionGrid: "Composition Grid",
    eyeline: "Eyeline",
    headroom: "Headroom",
    aspectRatio: "Aspect Ratio",
  }

  return (
    <div className="w-[280px] border-l border-border bg-card/50 backdrop-blur-sm flex flex-col overflow-hidden">
      {/* Overlay Controls */}
      <div className="p-3 border-b border-border">
        <div className="flex items-center gap-2 mb-3">
          <Sliders className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-medium text-foreground">Overlay Controls</h3>
        </div>
        <p className="text-xs text-muted-foreground mb-4">Instant adjustments</p>

        <div className="space-y-4">
          {Object.entries(overlayControls).map(([key, value]) => (
            <div key={key}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground capitalize">
                  {key.replace(/([A-Z])/g, " $1").trim()}
                </span>
                <span className="text-xs font-mono text-foreground">{value}</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={value}
                onChange={(e) =>
                  setOverlayControls({ ...overlayControls, [key]: Number(e.target.value) })
                }
                className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(69,183,209,0.5)]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Deep Edit Controls */}
      <div className="flex-1 overflow-y-auto p-3">
        <div className="flex items-center gap-2 mb-3">
          <Camera className="h-4 w-4 text-[#FF6B6B]" />
          <h3 className="text-sm font-medium text-foreground">Deep Edit</h3>
        </div>
        <p className="text-xs text-muted-foreground mb-4">Regeneration parameters</p>

        <div className="space-y-3">
          {Object.entries(deepEditParams).map(([key, value]) => (
            <div key={key}>
              <label className="text-xs text-muted-foreground mb-1 block">
                {deepEditLabels[key]}
              </label>
              <select
                value={value}
                onChange={(e) =>
                  setDeepEditParams({ ...deepEditParams, [key]: e.target.value })
                }
                className="w-full h-8 px-2 text-xs bg-secondary border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {deepEditOptions[key]?.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      {/* Regenerate Button */}
      <div className="p-3 border-t border-border">
        <Button className="w-full gap-2 bg-[#FF6B6B] hover:bg-[#FF6B6B]/90 text-white">
          <RefreshCw className="h-4 w-4" />
          Regenerate Frame
        </Button>
      </div>
    </div>
  )
}
