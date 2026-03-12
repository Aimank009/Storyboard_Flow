"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

interface DepthLayer {
  blur: number
  focus: number
  fog: number
  depth: number
}

interface DepthLayerEditorProps {
  isActive: boolean
}

export function DepthLayerEditor({ isActive }: DepthLayerEditorProps) {
  const [layers, setLayers] = useState<Record<string, DepthLayer>>({
    foreground: { blur: 15, focus: 0, fog: 10, depth: 0 },
    subject: { blur: 0, focus: 100, fog: 0, depth: 50 },
    background: { blur: 40, focus: 0, fog: 30, depth: 100 },
  })

  const [expandedLayer, setExpandedLayer] = useState<string | null>("subject")

  const handleSliderChange = (
    layer: string,
    param: keyof DepthLayer,
    value: number
  ) => {
    setLayers({
      ...layers,
      [layer]: {
        ...layers[layer],
        [param]: value,
      },
    })
  }

  if (!isActive) return null

  return (
    <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-[280px]">
      <div className="bg-card/95 backdrop-blur-sm border border-border rounded-lg shadow-xl">
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-semibold text-foreground mb-1">
            Depth Layers
          </h3>
          <p className="text-xs text-muted-foreground">
            Control focus and depth effects
          </p>
        </div>

        <div className="max-h-[500px] overflow-y-auto">
          {Object.entries(layers).map(([layerName, layerValues]) => (
            <div key={layerName} className="border-b border-border/50 last:border-b-0">
              <button
                onClick={() =>
                  setExpandedLayer(expandedLayer === layerName ? null : layerName)
                }
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-secondary/50 transition-colors"
              >
                <span className="text-sm font-medium text-foreground capitalize">
                  {layerName}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground transition-transform ${
                    expandedLayer === layerName ? "rotate-180" : ""
                  }`}
                />
              </button>

              {expandedLayer === layerName && (
                <div className="px-4 py-3 space-y-4 bg-secondary/30 border-t border-border/50">
                  {/* Blur Slider */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-medium text-foreground">
                        Blur
                      </label>
                      <span className="text-xs font-mono text-muted-foreground">
                        {layerValues.blur}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={layerValues.blur}
                      onChange={(e) =>
                        handleSliderChange(layerName, "blur", Number(e.target.value))
                      }
                      className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-400"
                    />
                  </div>

                  {/* Focus Slider */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-medium text-foreground">
                        Focus
                      </label>
                      <span className="text-xs font-mono text-muted-foreground">
                        {layerValues.focus}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={layerValues.focus}
                      onChange={(e) =>
                        handleSliderChange(layerName, "focus", Number(e.target.value))
                      }
                      className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-green-400"
                    />
                  </div>

                  {/* Fog Slider */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-medium text-foreground">
                        Fog
                      </label>
                      <span className="text-xs font-mono text-muted-foreground">
                        {layerValues.fog}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={layerValues.fog}
                      onChange={(e) =>
                        handleSliderChange(layerName, "fog", Number(e.target.value))
                      }
                      className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-purple-400"
                    />
                  </div>

                  {/* Depth Slider */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-medium text-foreground">
                        Depth
                      </label>
                      <span className="text-xs font-mono text-muted-foreground">
                        {layerValues.depth}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={layerValues.depth}
                      onChange={(e) =>
                        handleSliderChange(layerName, "depth", Number(e.target.value))
                      }
                      className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-orange-400"
                    />
                  </div>

                  {/* Visual Preview */}
                  <div className="mt-4 pt-4 border-t border-border/50">
                    <p className="text-xs text-muted-foreground mb-2">Preview</p>
                    <div className="relative h-24 rounded-lg overflow-hidden bg-gradient-to-r from-foreground/5 to-foreground/10 border border-border/50">
                      {/* Foreground blur effect */}
                      <div
                        className="absolute inset-0 bg-foreground/5"
                        style={{
                          backdropFilter: `blur(${
                            layers.foreground.blur * 0.5
                          }px)`,
                        }}
                      />

                      {/* Subject focus point */}
                      <div
                        className="absolute w-1 h-1 bg-green-400 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-lg"
                        style={{
                          opacity: layers.subject.focus / 100,
                          boxShadow: `0 0 ${
                            10 * (layers.subject.focus / 100)
                          }px rgba(74, 222, 128, 0.6)`,
                        }}
                      />

                      {/* Background fog */}
                      <div
                        className="absolute inset-0 bg-foreground/20"
                        style={{
                          opacity: layers.background.fog / 100 * 0.4,
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="p-4 border-t border-border/50 bg-secondary/20">
          <p className="text-xs text-muted-foreground mb-3">Depth Profile</p>
          <div className="space-y-2">
            {Object.entries(layers).map(([layerName, layerValues]) => (
              <div key={layerName} className="flex items-center justify-between">
                <span className="text-xs text-foreground capitalize">
                  {layerName}
                </span>
                <div className="flex gap-2">
                  <span className="text-xs text-blue-400">B:{layerValues.blur}</span>
                  <span className="text-xs text-green-400">F:{layerValues.focus}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
