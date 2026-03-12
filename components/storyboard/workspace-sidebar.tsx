"use client"

import { useState, useRef } from "react"
import {
  Sliders,
  Camera,
  RefreshCw,
  Clapperboard,
  Users,
  Eye,
  Binoculars,
  Hand,
  Smile,
  Cloud,
  Wind,
  Droplets,
  Snowflake,
  GripVertical,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"

interface WorkspaceSidebarProps {
  perspectiveMode: string
  onPerspectiveChange: (perspective: string) => void
  onPerformanceChange?: (performance: any) => void
  onEnvironmentChange?: (environment: any) => void
  onRegenerate?: () => void
}

const characterList = ["Marcus Cole", "Viktor Ashford", "Elara Voss"]

const perspectives = [
  { id: "director", label: "Director View", icon: Clapperboard, color: "text-blue-400" },
  { id: "audience", label: "Audience View", icon: Users, color: "text-amber-400" },
  { id: "character-pov", label: "Character POV", icon: Eye, color: "text-purple-400" },
  { id: "observer", label: "Observer POV", icon: Binoculars, color: "text-cyan-400" },
]

export function WorkspaceSidebar({
  perspectiveMode,
  onPerspectiveChange,
  onPerformanceChange,
  onEnvironmentChange,
  onRegenerate,
}: WorkspaceSidebarProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const dragHandleRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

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

  const [selectedCharacter, setSelectedCharacter] = useState(characterList[0])

  const [characterTools, setCharacterTools] = useState({
    gesture: null as string | null,
    eyeDirection: null as string | null,
    microActing: [] as string[],
  })

  const [environmentTools, setEnvironmentTools] = useState({
    weather: [] as string[],
    density: "normal" as "minimal" | "normal" | "busy" | "crowded",
    atmosphere: [] as string[],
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

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    setIsDragging(true)
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    })
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return
    setPosition({
      x: e.clientX - dragOffset.x,
      y: e.clientY - dragOffset.y,
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const toggleWeather = (weather: string) => {
    setEnvironmentTools((prev) => ({
      ...prev,
      weather: prev.weather.includes(weather)
        ? prev.weather.filter((w) => w !== weather)
        : [...prev.weather, weather],
    }))
  }

  const toggleAtmosphere = (atmosphere: string) => {
    setEnvironmentTools((prev) => ({
      ...prev,
      atmosphere: prev.atmosphere.includes(atmosphere)
        ? prev.atmosphere.filter((a) => a !== atmosphere)
        : [...prev.atmosphere, atmosphere],
    }))
  }

  const toggleGesture = (gesture: string) => {
    const newGesture = characterTools.gesture === gesture ? null : gesture
    setCharacterTools((prev) => ({ ...prev, gesture: newGesture }))
    onPerformanceChange?.({
      ...characterTools,
      gesture: newGesture,
    })
  }

  const toggleEyeDirection = (direction: string) => {
    const newDirection = characterTools.eyeDirection === direction ? null : direction
    setCharacterTools((prev) => ({ ...prev, eyeDirection: newDirection }))
    onPerformanceChange?.({
      ...characterTools,
      eyeDirection: newDirection,
    })
  }

  const toggleMicroActing = (acting: string) => {
    setCharacterTools((prev) => ({
      ...prev,
      microActing: prev.microActing.includes(acting)
        ? prev.microActing.filter((a) => a !== acting)
        : [...prev.microActing, acting],
    }))
    onPerformanceChange?.({
      ...characterTools,
      microActing: characterTools.microActing.includes(acting)
        ? characterTools.microActing.filter((a) => a !== acting)
        : [...characterTools.microActing, acting],
    })
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        cursor: isDragging ? "grabbing" : "default",
      }}
      className="w-80 border-l border-border bg-card/50 backdrop-blur-sm flex flex-col overflow-hidden transition-transform"
    >
      {/* Draggable Header */}
      <div
        ref={dragHandleRef}
        onMouseDown={handleMouseDown}
        className="h-8 border-b border-border bg-secondary/30 flex items-center gap-2 px-3 cursor-grab active:cursor-grabbing"
      >
        <GripVertical className="h-3.5 w-3.5 text-muted-foreground/50" />
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Workspace Tools</span>
      </div>

      <Tabs defaultValue="edit" className="flex-1 flex flex-col h-full">
        {/* Tab Headers */}
        <TabsList className="grid w-full grid-cols-4 h-auto rounded-none border-b border-border bg-secondary/20 p-0">
          <TabsTrigger
            value="edit"
            className="rounded-none data-[state=active]:bg-primary/20 data-[state=active]:border-b-2 data-[state=active]:border-primary text-xs py-2"
          >
            Edit
          </TabsTrigger>
          <TabsTrigger
            value="perspective"
            className="rounded-none data-[state=active]:bg-primary/20 data-[state=active]:border-b-2 data-[state=active]:border-primary text-xs py-2"
          >
            View
          </TabsTrigger>
          <TabsTrigger
            value="character"
            className="rounded-none data-[state=active]:bg-primary/20 data-[state=active]:border-b-2 data-[state=active]:border-primary text-xs py-2"
          >
            Char
          </TabsTrigger>
          <TabsTrigger
            value="environment"
            className="rounded-none data-[state=active]:bg-primary/20 data-[state=active]:border-b-2 data-[state=active]:border-primary text-xs py-2"
          >
            Scene
          </TabsTrigger>
        </TabsList>

        {/* Tab Content */}
        <div className="flex-1 overflow-hidden">
          {/* EDIT TAB */}
          <TabsContent value="edit" className="m-0 h-full data-[state=active]:flex data-[state=active]:flex-col">
            <ScrollArea className="flex-1 h-full">
            <div className="p-4 space-y-4">
            {/* Overlay Controls */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Sliders className="h-4 w-4 text-primary" />
                <h4 className="text-xs font-semibold text-foreground">Overlay Controls</h4>
              </div>
              <p className="text-xs text-muted-foreground mb-3">Instant adjustments</p>

              <div className="space-y-3">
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

            {/* Deep Edit */}
            <div className="pt-2">
              <div className="flex items-center gap-2 mb-3">
                <Camera className="h-4 w-4 text-[#FF6B6B]" />
                <h4 className="text-xs font-semibold text-foreground">Deep Edit</h4>
              </div>
              <p className="text-xs text-muted-foreground mb-3">Regeneration parameters</p>

              <div className="space-y-2">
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
                      className="w-full h-7 px-2 text-xs bg-secondary border border-border rounded text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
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

              <Button
                onClick={onRegenerate}
                className="w-full mt-4 gap-2 bg-[#FF6B6B] hover:bg-[#FF6B6B]/90 text-white text-xs"
              >
                <RefreshCw className="h-3 w-3" />
                Regenerate Frame
              </Button>
            </div>
            </div>
            </ScrollArea>
          </TabsContent>

          {/* PERSPECTIVE TAB */}
          <TabsContent value="perspective" className="m-0 h-full data-[state=active]:flex data-[state=active]:flex-col">
            <ScrollArea className="flex-1 h-full">
            <div className="p-4 space-y-3">
            <div>
              <h4 className="text-xs font-semibold text-foreground mb-2">Perspective Mode</h4>
              <div className="space-y-2">
                {perspectives.map((persp) => {
                  const Icon = persp.icon
                  const isSelected = perspectiveMode === persp.id

                  return (
                    <button
                      key={persp.id}
                      onClick={() => onPerspectiveChange(persp.id)}
                      className={`w-full p-2 rounded text-left flex items-center gap-2 transition-all text-xs ${
                        isSelected
                          ? "bg-primary/30 border border-primary/50 text-foreground"
                          : "bg-secondary/30 border border-border/30 text-muted-foreground hover:bg-secondary/50"
                      }`}
                    >
                      <Icon className={`h-4 w-4 flex-shrink-0 ${persp.color}`} />
                      <span className="flex-1">{persp.label}</span>
                      {isSelected && <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />}
                    </button>
                  )
                })}
              </div>
            </div>

            {perspectiveMode === "character-pov" && (
              <div className="pt-2 border-t border-border/30">
                <label className="text-xs font-semibold text-muted-foreground block mb-2">
                  Select Character POV
                </label>
                <div className="space-y-1">
                  {characterList.map((character) => (
                    <button
                      key={character}
                      onClick={() => setSelectedCharacter(character)}
                      className={`w-full px-2 py-1.5 rounded text-xs transition-colors ${
                        selectedCharacter === character
                          ? "bg-primary/30 text-primary border border-primary/50"
                          : "bg-secondary/30 text-muted-foreground hover:bg-secondary border border-transparent"
                      }`}
                    >
                      {character}
                    </button>
                  ))}
                </div>
              </div>
            )}
            </div>
            </ScrollArea>
          </TabsContent>

          {/* CHARACTER TAB */}
          <TabsContent value="character" className="m-0 h-full data-[state=active]:flex data-[state=active]:flex-col">
            <ScrollArea className="flex-1 h-full">
            <div className="p-4 space-y-4">
            <div>
              <h4 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-2">
                <Hand className="h-4 w-4" />
                Gesture Tool
              </h4>
              <div className="space-y-1">
                {["Lean Forward", "Turn Head", "Look Down"].map((gesture) => (
                  <button
                    key={gesture}
                    onClick={() => toggleGesture(gesture)}
                    className={`w-full px-2 py-1.5 rounded text-xs transition-all ${
                      characterTools.gesture === gesture
                        ? "bg-cyan-500/30 border border-cyan-500/50 text-cyan-100"
                        : "bg-secondary/30 border border-border/30 text-muted-foreground hover:bg-secondary/50"
                    }`}
                  >
                    {gesture}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-2">
                <Eye className="h-4 w-4" />
                Eye Direction Tool
              </h4>
              <div className="space-y-1">
                {["Look Left", "Look Right", "Eye Contact", "Look Down"].map((direction) => (
                  <button
                    key={direction}
                    onClick={() => toggleEyeDirection(direction)}
                    className={`w-full px-2 py-1.5 rounded text-xs transition-all ${
                      characterTools.eyeDirection === direction
                        ? "bg-purple-500/30 border border-purple-500/50 text-purple-100"
                        : "bg-secondary/30 border border-border/30 text-muted-foreground hover:bg-secondary/50"
                    }`}
                  >
                    {direction}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-2">
                <Smile className="h-4 w-4" />
                Micro Acting Tool
              </h4>
              <div className="space-y-1">
                {["Blink", "Breathing", "Smoking", "Hand Movement"].map((acting) => (
                  <button
                    key={acting}
                    onClick={() => toggleMicroActing(acting)}
                    className={`w-full px-2 py-1.5 rounded text-xs transition-all ${
                      characterTools.microActing.includes(acting)
                        ? "bg-green-500/30 border border-green-500/50 text-green-100"
                        : "bg-secondary/30 border border-border/30 text-muted-foreground hover:bg-secondary/50"
                    }`}
                  >
                    {acting}
                  </button>
                ))}
              </div>
            </div>
            </div>
            </ScrollArea>
          </TabsContent>

          {/* ENVIRONMENT TAB */}
          <TabsContent value="environment" className="m-0 h-full data-[state=active]:flex data-[state=active]:flex-col">
            <ScrollArea className="flex-1 h-full">
            <div className="p-4 space-y-4">
            <div>
              <h4 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-2">
                <Cloud className="h-4 w-4" />
                Weather Generator
              </h4>
              <div className="space-y-1">
                {[
                  { name: "Rain", icon: Droplets },
                  { name: "Snow", icon: Snowflake },
                  { name: "Fog", icon: Cloud },
                  { name: "Wind", icon: Wind },
                ].map(({ name, icon: Icon }) => (
                  <button
                    key={name}
                    onClick={() => toggleWeather(name)}
                    className={`w-full px-2 py-1.5 rounded text-xs transition-all flex items-center gap-2 ${
                      environmentTools.weather.includes(name)
                        ? "bg-blue-500/30 border border-blue-500/50 text-blue-100"
                        : "bg-secondary/30 border border-border/30 text-muted-foreground hover:bg-secondary/50"
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    {name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-foreground mb-2">Scene Density</h4>
              <div className="space-y-1">
                {["Minimal", "Normal", "Busy", "Crowded"].map((density) => (
                  <button
                    key={density}
                    onClick={() =>
                      setEnvironmentTools({ ...environmentTools, density: density as any })
                    }
                    className={`w-full px-2 py-1.5 rounded text-xs transition-all ${
                      environmentTools.density === density.toLowerCase()
                        ? "bg-amber-500/30 border border-amber-500/50 text-amber-100"
                        : "bg-secondary/30 border border-border/30 text-muted-foreground hover:bg-secondary/50"
                    }`}
                  >
                    {density}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-foreground mb-2">Atmosphere Generator</h4>
              <div className="space-y-1">
                {["Smoke", "Dust", "Fog"].map((atmos) => (
                  <button
                    key={atmos}
                    onClick={() => toggleAtmosphere(atmos)}
                    className={`w-full px-2 py-1.5 rounded text-xs transition-all ${
                      environmentTools.atmosphere.includes(atmos)
                        ? "bg-orange-500/30 border border-orange-500/50 text-orange-100"
                        : "bg-secondary/30 border border-border/30 text-muted-foreground hover:bg-secondary/50"
                    }`}
                  >
                    {atmos}
                  </button>
                ))}
              </div>
            </div>
            </div>
            </ScrollArea>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}
