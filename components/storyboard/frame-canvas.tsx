"use client"

import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Frame } from "@/app/new-film/storyboard/page"

interface FrameCanvasProps {
  frame: Frame
  zoom: number
  onZoomChange: (zoom: number) => void
  children?: React.ReactNode
  perspectiveMode?: "director" | "audience" | "character-pov" | "observer"
}

export function FrameCanvas({ frame, zoom, onZoomChange, children, perspectiveMode = "director" }: FrameCanvasProps) {
  const handleZoomIn = () => onZoomChange(Math.min(zoom + 10, 200))
  const handleZoomOut = () => onZoomChange(Math.max(zoom - 10, 50))
  const handleZoomReset = () => onZoomChange(100)

  // Perspective-specific styles
  const getPerspectiveStyle = () => {
    switch (perspectiveMode) {
      case "audience":
        return {
          filter: "brightness(0.95) contrast(1.05)",
          perspective: "1200px",
        }
      case "character-pov":
        return {
          filter: "brightness(1.1) saturate(1.2) contrast(0.95)",
          perspective: "800px",
        }
      case "observer":
        return {
          filter: "brightness(0.9) grayscale(0.1)",
          perspective: "1500px",
        }
      default:
        return {}
    }
  }

  return (
    <div className="flex-1 relative bg-[#07070d] overflow-hidden flex items-center justify-center">
      {/* Tool Overlays */}
      {children}

      {/* Canvas Container */}
      <div
        className="relative transition-all duration-500"
        style={{ 
          transform: `scale(${zoom / 100})`,
          ...getPerspectiveStyle(),
        }}
      >
        {/* Frame */}
        <div className={`w-[800px] aspect-[2.39/1] bg-secondary rounded-lg overflow-hidden relative shadow-2xl border border-border transition-all duration-500 ${
          perspectiveMode === "character-pov" ? "ring-2 ring-purple-500/30" : ""
        }`}>
          {/* Placeholder Content */}
          <div className="absolute inset-0 bg-gradient-to-br from-muted via-secondary to-muted flex items-center justify-center">
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-muted-foreground/10 flex items-center justify-center">
                <svg
                  className="w-12 h-12 text-muted-foreground/30"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <p className="text-muted-foreground/50 text-sm">{frame.title}</p>
            </div>
          </div>

          {/* Grid Overlay */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
              `,
              backgroundSize: "33.33% 33.33%",
            }}
          />

          {/* Rule of Thirds */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-1/3 top-0 bottom-0 w-px bg-primary/20" />
            <div className="absolute left-2/3 top-0 bottom-0 w-px bg-primary/20" />
            <div className="absolute top-1/3 left-0 right-0 h-px bg-primary/20" />
            <div className="absolute top-2/3 left-0 right-0 h-px bg-primary/20" />
          </div>
        </div>

        {/* Frame Label */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-center space-y-1">
          <p className="text-xs font-mono text-muted-foreground">
            {frame.scene} • Frame {frame.id}
          </p>
          {perspectiveMode !== "director" && (
            <p className={`text-xs font-semibold ${
              perspectiveMode === "audience" ? "text-amber-400" :
              perspectiveMode === "character-pov" ? "text-purple-400" :
              "text-cyan-400"
            }`}>
              {perspectiveMode === "audience" && "Audience View"}
              {perspectiveMode === "character-pov" && "Character POV Active"}
              {perspectiveMode === "observer" && "Observer POV"}
            </p>
          )}
        </div>
      </div>

      {/* Zoom Controls */}
      <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-1">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={handleZoomOut}
        >
          <ZoomOut className="h-4 w-4" />
        </Button>
        <span className="text-xs font-mono text-muted-foreground w-12 text-center">
          {zoom}%
        </span>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={handleZoomIn}
        >
          <ZoomIn className="h-4 w-4" />
        </Button>
        <div className="w-px h-4 bg-border" />
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={handleZoomReset}
        >
          <Maximize2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
