"use client"

import { useState } from "react"
import { StoryboardFilmstrip } from "@/components/storyboard/storyboard-filmstrip"
import { FrameCanvas } from "@/components/storyboard/frame-canvas"
import { TimelinePanel } from "@/components/storyboard/timeline-panel"
import { WorkspaceHeader } from "@/components/storyboard/workspace-header"
import { WorkspaceBackground } from "@/components/storyboard/workspace-background"
import { ManipulationToolbar } from "@/components/storyboard/manipulation-toolbar"
import { CameraPathTool } from "@/components/storyboard/camera-path-tool"
import { PropPlacementTool } from "@/components/storyboard/prop-placement-tool"
import { LightingPlacementTool } from "@/components/storyboard/lighting-placement-tool"
import { DepthLayerEditor } from "@/components/storyboard/depth-layer-editor"
import { AnimaticTimelineEditor } from "@/components/storyboard/animatic-timeline-editor"
import { WorkspaceSidebar } from "@/components/storyboard/workspace-sidebar"
import type { PerspectiveMode } from "@/components/storyboard/perspective-mode-panel"

export interface Frame {
  id: string
  title: string
  scene: string
  duration: number
  characterPerformance?: {
    gesture: string | null
    eyeDirection: string | null
    microActing: string[]
  }
  environment?: {
    weather: string[]
    density: "minimal" | "normal" | "busy" | "crowded"
    atmosphere: string[]
  }
}

const initialFrames: Frame[] = [
  {
    id: "1",
    title: "Rainy City Street",
    scene: "Scene 1",
    duration: 3,
    characterPerformance: { gesture: null, eyeDirection: null, microActing: [] },
    environment: { weather: ["Rain"], density: "normal", atmosphere: ["Fog"] },
  },
  {
    id: "2",
    title: "Marcus enters the bar",
    scene: "Scene 1",
    duration: 5,
    characterPerformance: { gesture: null, eyeDirection: null, microActing: [] },
    environment: { weather: [], density: "busy", atmosphere: ["Smoke"] },
  },
  {
    id: "3",
    title: "Interrogation close-up",
    scene: "Scene 2",
    duration: 4,
    characterPerformance: { gesture: null, eyeDirection: null, microActing: [] },
    environment: { weather: [], density: "minimal", atmosphere: [] },
  },
  {
    id: "4",
    title: "Viktor reveals truth",
    scene: "Scene 3",
    duration: 6,
    characterPerformance: { gesture: null, eyeDirection: null, microActing: [] },
    environment: { weather: [], density: "normal", atmosphere: [] },
  },
]

export default function StoryboardWorkspace() {
  const [frames, setFrames] = useState<Frame[]>(initialFrames)
  const [selectedFrameId, setSelectedFrameId] = useState<string>("1")
  const [zoom, setZoom] = useState(100)
  const [selectedTool, setSelectedTool] = useState<string | null>(null)
  const [perspectiveMode, setPerspectiveMode] = useState<PerspectiveMode>("director")

  const selectedFrame = frames.find((f) => f.id === selectedFrameId) || frames[0]

  const handleReorderFrames = (newFrames: Frame[]) => {
    setFrames(newFrames)
  }

  const handleAddFrame = () => {
    const newFrame: Frame = {
      id: String(Date.now()),
      title: `New Frame ${frames.length + 1}`,
      scene: selectedFrame?.scene || "Scene 1",
      duration: 3,
    }
    setFrames([...frames, newFrame])
  }

  const handleUpdateDuration = (frameId: string, duration: number) => {
    setFrames(frames.map((f) => (f.id === frameId ? { ...f, duration } : f)))
  }

  const handlePerformanceChange = (performance: any) => {
    setFrames(
      frames.map((f) =>
        f.id === selectedFrameId ? { ...f, characterPerformance: performance } : f
      )
    )
  }

  const handleEnvironmentChange = (environment: any) => {
    setFrames(
      frames.map((f) =>
        f.id === selectedFrameId ? { ...f, environment } : f
      )
    )
  }

  return (
    <div className="h-screen w-screen overflow-hidden bg-background flex flex-col">
      <WorkspaceBackground />
      
      {/* Top Bar */}
      <WorkspaceHeader projectName="Neon District" />

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Filmstrip */}
        <StoryboardFilmstrip
          frames={frames}
          selectedFrameId={selectedFrameId}
          onSelectFrame={setSelectedFrameId}
          onReorderFrames={handleReorderFrames}
          onAddFrame={handleAddFrame}
        />

        {/* Center - Canvas */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          <ManipulationToolbar
            selectedTool={selectedTool}
            onSelectTool={setSelectedTool}
          />
          
          <FrameCanvas
            frame={selectedFrame}
            zoom={zoom}
            onZoomChange={setZoom}
            perspectiveMode={perspectiveMode}
          >
            {selectedTool === "camera" && (
              <CameraPathTool
                isActive={selectedTool === "camera"}
                onPathChange={(path) => console.log("Camera path:", path)}
              />
            )}
            {selectedTool === "props" && (
              <PropPlacementTool
                isActive={selectedTool === "props"}
                onPropsChange={(props) => console.log("Props placed:", props)}
              />
            )}
            {selectedTool === "lighting" && (
              <LightingPlacementTool
                isActive={selectedTool === "lighting"}
                onLightsChange={(lights) => console.log("Lights placed:", lights)}
              />
            )}
          </FrameCanvas>

          <DepthLayerEditor isActive={selectedTool === "depth"} />

          {/* Bottom Panel - Animatic Timeline Editor */}
          <AnimaticTimelineEditor
            frames={frames}
            selectedFrameId={selectedFrameId}
            onSelectFrame={setSelectedFrameId}
          />
        </div>

        {/* Right Panel - Tabbed Workspace Sidebar */}
        <WorkspaceSidebar
          perspectiveMode={perspectiveMode}
          onPerspectiveChange={setPerspectiveMode}
          onPerformanceChange={handlePerformanceChange}
          onEnvironmentChange={handleEnvironmentChange}
          onRegenerate={() => console.log("Regenerating frame...")}
        />
      </div>

    </div>
  )
}
