"use client"

import { useState } from "react"
import { ChevronDown, Cloud, Wind } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Slider } from "@/components/ui/slider"

interface EnvironmentSettings {
  weather: string[]
  density: "minimal" | "normal" | "busy" | "crowded"
  atmosphere: string[]
}

interface EnvironmentEditorProps {
  onEnvironmentChange?: (environment: EnvironmentSettings) => void
}

export function EnvironmentEditor({ onEnvironmentChange }: EnvironmentEditorProps) {
  const [environment, setEnvironment] = useState<EnvironmentSettings>({
    weather: [],
    density: "normal",
    atmosphere: [],
  })

  const weatherOptions = [
    { label: "Rain", icon: "🌧️", description: "Rainfall effect" },
    { label: "Snow", icon: "❄️", description: "Snow particles" },
    { label: "Fog", icon: "🌫️", description: "Fog coverage" },
    { label: "Wind", icon: "💨", description: "Wind effects" },
  ]

  const densityOptions = [
    { label: "Minimal", value: "minimal" as const, description: "Sparse scene" },
    { label: "Normal", value: "normal" as const, description: "Standard scene" },
    { label: "Busy", value: "busy" as const, description: "Active scene" },
    { label: "Crowded", value: "crowded" as const, description: "Crowded scene" },
  ]

  const atmosphereOptions = [
    { label: "Smoke", icon: "💨", description: "Smoke effects" },
    { label: "Dust", icon: "✨", description: "Dust particles" },
    { label: "Fog", icon: "🌫️", description: "Dense fog" },
  ]

  const handleWeatherToggle = (weather: string) => {
    const newWeather = environment.weather.includes(weather)
      ? environment.weather.filter((w) => w !== weather)
      : [...environment.weather, weather]

    const newEnvironment = { ...environment, weather: newWeather }
    setEnvironment(newEnvironment)
    onEnvironmentChange?.(newEnvironment)
  }

  const handleDensityChange = (density: EnvironmentSettings["density"]) => {
    const newEnvironment = { ...environment, density }
    setEnvironment(newEnvironment)
    onEnvironmentChange?.(newEnvironment)
  }

  const handleAtmosphereToggle = (atmosphere: string) => {
    const newAtmosphere = environment.atmosphere.includes(atmosphere)
      ? environment.atmosphere.filter((a) => a !== atmosphere)
      : [...environment.atmosphere, atmosphere]

    const newEnvironment = { ...environment, atmosphere: newAtmosphere }
    setEnvironment(newEnvironment)
    onEnvironmentChange?.(newEnvironment)
  }

  const densityValue = densityOptions.findIndex((d) => d.value === environment.density)

  return (
    <div className="w-80 bg-gradient-to-b from-[#1a1a2e] to-[#16213e] border-l border-cyan-500/20 overflow-y-auto flex flex-col">
      {/* Header */}
      <div className="sticky top-0 bg-[#1a1a2e]/95 backdrop-blur-md border-b border-cyan-500/20 p-4 z-10">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Cloud className="h-5 w-5 text-cyan-400" />
          Scene Atmosphere
        </h2>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Weather Generator */}
        <Collapsible defaultOpen className="bg-[#0f0f1e] rounded-lg border border-cyan-500/10">
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-between h-12 px-4 hover:bg-cyan-500/5 text-white font-semibold"
            >
              Weather Generator
              <ChevronDown className="h-4 w-4 transition-transform duration-200" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="px-4 pb-4 pt-2 space-y-2">
            {weatherOptions.map((option) => (
              <button
                key={option.label}
                onClick={() => handleWeatherToggle(option.label)}
                className={`w-full text-left p-3 rounded-lg border-2 transition-all duration-200 ${
                  environment.weather.includes(option.label)
                    ? "border-cyan-400 bg-cyan-500/10 text-cyan-100"
                    : "border-cyan-500/20 bg-[#07070d] text-gray-300 hover:border-cyan-500/40 hover:bg-cyan-500/5"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{option.icon}</span>
                  <div>
                    <div className="font-medium">{option.label}</div>
                    <div className="text-xs opacity-70">{option.description}</div>
                  </div>
                </div>
              </button>
            ))}
          </CollapsibleContent>
        </Collapsible>

        {/* Scene Density Slider */}
        <Collapsible defaultOpen className="bg-[#0f0f1e] rounded-lg border border-cyan-500/10">
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-between h-12 px-4 hover:bg-cyan-500/5 text-white font-semibold"
            >
              Scene Density
              <ChevronDown className="h-4 w-4 transition-transform duration-200" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="px-4 pb-4 pt-2 space-y-4">
            <div className="space-y-3">
              {densityOptions.map((option, index) => (
                <button
                  key={option.value}
                  onClick={() => handleDensityChange(option.value)}
                  className={`w-full text-left p-3 rounded-lg border-2 transition-all duration-200 ${
                    environment.density === option.value
                      ? "border-cyan-400 bg-cyan-500/10 text-cyan-100"
                      : "border-cyan-500/20 bg-[#07070d] text-gray-300 hover:border-cyan-500/40 hover:bg-cyan-500/5"
                  }`}
                >
                  <div className="font-medium">{option.label}</div>
                  <div className="text-xs opacity-70">{option.description}</div>
                </button>
              ))}
            </div>

            {/* Visual Density Indicator */}
            <div className="mt-4 p-3 bg-[#07070d] rounded-lg border border-cyan-500/10">
              <div className="text-xs font-semibold text-cyan-300 mb-2">Density Profile</div>
              <div className="flex items-end gap-1 h-12">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t transition-all duration-200 ${
                      i <= densityValue + 1
                        ? "bg-gradient-to-t from-cyan-400 to-cyan-300"
                        : "bg-gray-700/30"
                    }`}
                    style={{ height: `${(i / 4) * 100}%` }}
                  />
                ))}
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Atmosphere Generator */}
        <Collapsible defaultOpen className="bg-[#0f0f1e] rounded-lg border border-cyan-500/10">
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-between h-12 px-4 hover:bg-cyan-500/5 text-white font-semibold"
            >
              Atmosphere Generator
              <ChevronDown className="h-4 w-4 transition-transform duration-200" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="px-4 pb-4 pt-2 space-y-2">
            {atmosphereOptions.map((option) => (
              <button
                key={option.label}
                onClick={() => handleAtmosphereToggle(option.label)}
                className={`w-full text-left p-3 rounded-lg border-2 transition-all duration-200 ${
                  environment.atmosphere.includes(option.label)
                    ? "border-cyan-400 bg-cyan-500/10 text-cyan-100"
                    : "border-cyan-500/20 bg-[#07070d] text-gray-300 hover:border-cyan-500/40 hover:bg-cyan-500/5"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{option.icon}</span>
                  <div>
                    <div className="font-medium">{option.label}</div>
                    <div className="text-xs opacity-70">{option.description}</div>
                  </div>
                </div>
              </button>
            ))}
          </CollapsibleContent>
        </Collapsible>

        {/* Active Effects Summary */}
        {(environment.weather.length > 0 ||
          environment.atmosphere.length > 0 ||
          environment.density !== "normal") && (
          <div className="mt-4 p-3 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-lg border border-cyan-500/20">
            <div className="text-xs font-semibold text-cyan-300 mb-2">Active Effects</div>
            <div className="flex flex-wrap gap-1">
              {environment.weather.map((w) => (
                <span
                  key={w}
                  className="px-2 py-1 text-xs bg-cyan-500/20 text-cyan-200 rounded-full border border-cyan-500/30"
                >
                  {w}
                </span>
              ))}
              {environment.atmosphere.map((a) => (
                <span
                  key={a}
                  className="px-2 py-1 text-xs bg-purple-500/20 text-purple-200 rounded-full border border-purple-500/30"
                >
                  {a}
                </span>
              ))}
              {environment.density !== "normal" && (
                <span className="px-2 py-1 text-xs bg-amber-500/20 text-amber-200 rounded-full border border-amber-500/30">
                  {environment.density}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
