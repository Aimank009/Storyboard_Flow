"use client"

import { useState } from "react"
import { ChevronDown, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

interface CharacterPerformance {
  gesture: string | null
  eyeDirection: string | null
  microActing: string[]
}

interface CharacterPerformancePanelProps {
  onPerformanceChange?: (performance: CharacterPerformance) => void
}

export function CharacterPerformancePanel({ onPerformanceChange }: CharacterPerformancePanelProps) {
  const [performance, setPerformance] = useState<CharacterPerformance>({
    gesture: null,
    eyeDirection: null,
    microActing: [],
  })

  const gestureOptions = [
    { label: "Lean Forward", icon: "⬇️", description: "Forward lean posture" },
    { label: "Turn Head", icon: "🔄", description: "Head rotation" },
    { label: "Look Down", icon: "👁️", description: "Downward gaze" },
    { label: "Cross Arms", icon: "🤝", description: "Defensive posture" },
  ]

  const eyeDirectionOptions = [
    { label: "Look Left", icon: "←", description: "Eyes to the left" },
    { label: "Look Right", icon: "→", description: "Eyes to the right" },
    { label: "Eye Contact", icon: "👀", description: "Direct eye contact" },
    { label: "Look Down", icon: "⬇️", description: "Eyes downward" },
  ]

  const microActingOptions = [
    { label: "Blink", icon: "✨", description: "Natural blinking" },
    { label: "Breathing", icon: "💨", description: "Breath animation" },
    { label: "Smoking", icon: "💭", description: "Smoking gesture" },
    { label: "Hand Movement", icon: "✋", description: "Hand gestures" },
  ]

  const handleGestureSelect = (gesture: string) => {
    const newPerformance = {
      ...performance,
      gesture: performance.gesture === gesture ? null : gesture,
    }
    setPerformance(newPerformance)
    onPerformanceChange?.(newPerformance)
  }

  const handleEyeDirectionSelect = (direction: string) => {
    const newPerformance = {
      ...performance,
      eyeDirection: performance.eyeDirection === direction ? null : direction,
    }
    setPerformance(newPerformance)
    onPerformanceChange?.(newPerformance)
  }

  const handleMicroActingToggle = (action: string) => {
    const newMicroActing = performance.microActing.includes(action)
      ? performance.microActing.filter((a) => a !== action)
      : [...performance.microActing, action]

    const newPerformance = {
      ...performance,
      microActing: newMicroActing,
    }
    setPerformance(newPerformance)
    onPerformanceChange?.(newPerformance)
  }

  const handleReset = () => {
    const newPerformance = {
      gesture: null,
      eyeDirection: null,
      microActing: [],
    }
    setPerformance(newPerformance)
    onPerformanceChange?.(newPerformance)
  }

  return (
    <div className="w-[280px] border-l border-border bg-card/50 backdrop-blur-sm flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-3 border-b border-border">
        <div className="flex items-center gap-2 mb-3">
          <Users className="h-4 w-4 text-cyan-400" />
          <h3 className="text-sm font-medium text-foreground">Character Performance</h3>
        </div>
        <p className="text-xs text-muted-foreground">
          Manage actor gestures, eye direction, and micro-acting
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {/* Gesture Tool */}
        <Collapsible defaultOpen>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              className="w-full justify-between h-auto py-2 px-2 text-xs font-medium text-left hover:bg-secondary/50"
            >
              <span className="text-foreground">Gesture Tool</span>
              <ChevronDown className="h-3 w-3" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-2 mt-2">
            {gestureOptions.map((gesture) => (
              <Button
                key={gesture.label}
                onClick={() => handleGestureSelect(gesture.label)}
                variant={performance.gesture === gesture.label ? "default" : "outline"}
                className={`w-full h-auto py-2 px-3 justify-start text-xs gap-2 transition-all ${
                  performance.gesture === gesture.label
                    ? "bg-cyan-500 hover:bg-cyan-600 border-cyan-400"
                    : "border-border hover:border-cyan-400"
                }`}
              >
                <span className="text-sm">{gesture.icon}</span>
                <div className="flex-1 text-left">
                  <div className="font-medium text-foreground">{gesture.label}</div>
                  <div className="text-xs text-muted-foreground">{gesture.description}</div>
                </div>
              </Button>
            ))}
          </CollapsibleContent>
        </Collapsible>

        {/* Eye Direction Tool */}
        <Collapsible defaultOpen>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              className="w-full justify-between h-auto py-2 px-2 text-xs font-medium text-left hover:bg-secondary/50"
            >
              <span className="text-foreground">Eye Direction Tool</span>
              <ChevronDown className="h-3 w-3" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-2 mt-2">
            {eyeDirectionOptions.map((direction) => (
              <Button
                key={direction.label}
                onClick={() => handleEyeDirectionSelect(direction.label)}
                variant={performance.eyeDirection === direction.label ? "default" : "outline"}
                className={`w-full h-auto py-2 px-3 justify-start text-xs gap-2 transition-all ${
                  performance.eyeDirection === direction.label
                    ? "bg-blue-500 hover:bg-blue-600 border-blue-400"
                    : "border-border hover:border-blue-400"
                }`}
              >
                <span className="text-sm">{direction.icon}</span>
                <div className="flex-1 text-left">
                  <div className="font-medium text-foreground">{direction.label}</div>
                  <div className="text-xs text-muted-foreground">{direction.description}</div>
                </div>
              </Button>
            ))}
          </CollapsibleContent>
        </Collapsible>

        {/* Micro Acting Tool */}
        <Collapsible defaultOpen>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              className="w-full justify-between h-auto py-2 px-2 text-xs font-medium text-left hover:bg-secondary/50"
            >
              <span className="text-foreground">Micro Acting Tool</span>
              <ChevronDown className="h-3 w-3" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-2 mt-2">
            {microActingOptions.map((action) => (
              <Button
                key={action.label}
                onClick={() => handleMicroActingToggle(action.label)}
                variant={performance.microActing.includes(action.label) ? "default" : "outline"}
                className={`w-full h-auto py-2 px-3 justify-start text-xs gap-2 transition-all ${
                  performance.microActing.includes(action.label)
                    ? "bg-amber-500 hover:bg-amber-600 border-amber-400"
                    : "border-border hover:border-amber-400"
                }`}
              >
                <span className="text-sm">{action.icon}</span>
                <div className="flex-1 text-left">
                  <div className="font-medium text-foreground">{action.label}</div>
                  <div className="text-xs text-muted-foreground">{action.description}</div>
                </div>
              </Button>
            ))}
          </CollapsibleContent>
        </Collapsible>

        {/* Performance Summary */}
        {(performance.gesture || performance.eyeDirection || performance.microActing.length > 0) && (
          <div className="mt-4 p-3 rounded-lg bg-secondary/30 border border-border">
            <h4 className="text-xs font-medium text-foreground mb-2">Active Performance</h4>
            <div className="space-y-1">
              {performance.gesture && (
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span className="text-muted-foreground">Gesture: {performance.gesture}</span>
                </div>
              )}
              {performance.eyeDirection && (
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                  <span className="text-muted-foreground">Eyes: {performance.eyeDirection}</span>
                </div>
              )}
              {performance.microActing.length > 0 && (
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="text-muted-foreground">
                    Acting: {performance.microActing.join(", ")}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Reset Button */}
      <div className="p-3 border-t border-border">
        <Button
          onClick={handleReset}
          variant="outline"
          className="w-full text-xs border-border hover:border-foreground/50"
        >
          Reset Performance
        </Button>
      </div>
    </div>
  )
}
