"use client"

import { User, Camera, Scissors, Palette } from "lucide-react"

const sceneParameters = [
  // Scene 1 - Rainy City Introduction
  {
    director: {
      "Shot Size": "Wide",
      "Camera Angle": "Eye Level",
      "Eyeline": "Center",
      "Headroom": "Standard",
    },
    cinematographer: {
      "Focal Length": "35mm",
      "Aperture": "f/2",
      "Key Light": "Side 45°",
      "Light Quality": "Soft",
      "Color Temp": "5600K",
    },
    productionDesigner: {
      "Era": "Contemporary",
      "Set Condition": "Wet/Worn",
      "Volumetrics": "Light Fog",
      "Environment": "Urban Exterior",
    },
    editor: {
      "Camera Movement": "Slow Dolly",
      "Pacing": "Deliberate",
      "Motion Blur": "Standard",
    },
  },
  // Scene 2 - Bar Interior
  {
    director: {
      "Shot Size": "Medium",
      "Camera Angle": "Slight Low",
      "Eyeline": "Off-center",
      "Headroom": "Tight",
    },
    cinematographer: {
      "Focal Length": "50mm",
      "Aperture": "f/1.8",
      "Key Light": "Practical",
      "Light Quality": "Soft",
      "Color Temp": "3200K",
    },
    productionDesigner: {
      "Era": "Contemporary",
      "Set Condition": "Lived-in",
      "Volumetrics": "Smoke Haze",
      "Environment": "Bar Interior",
    },
    editor: {
      "Camera Movement": "Static",
      "Pacing": "Standard",
      "Motion Blur": "Minimal",
    },
  },
  // Scene 3 - The Interrogation
  {
    director: {
      "Shot Size": "Close-up",
      "Camera Angle": "Dutch Tilt",
      "Eyeline": "Direct",
      "Headroom": "Minimal",
    },
    cinematographer: {
      "Focal Length": "85mm",
      "Aperture": "f/2.8",
      "Key Light": "Top Down",
      "Light Quality": "Hard",
      "Color Temp": "4500K",
    },
    productionDesigner: {
      "Era": "Contemporary",
      "Set Condition": "Stark",
      "Volumetrics": "None",
      "Environment": "Interrogation Room",
    },
    editor: {
      "Camera Movement": "Rack Focus",
      "Pacing": "Quick Cuts",
      "Motion Blur": "Sharp",
    },
  },
  // Scene 4 - The Revelation
  {
    director: {
      "Shot Size": "Medium Wide",
      "Camera Angle": "Eye Level",
      "Eyeline": "Center",
      "Headroom": "Standard",
    },
    cinematographer: {
      "Focal Length": "35mm",
      "Aperture": "f/2.8",
      "Key Light": "Natural",
      "Light Quality": "Soft",
      "Color Temp": "5000K",
    },
    productionDesigner: {
      "Era": "Contemporary",
      "Set Condition": "Clean",
      "Volumetrics": "Dust Motes",
      "Environment": "Interior/Window",
    },
    editor: {
      "Camera Movement": "Slow Push",
      "Pacing": "Long Takes",
      "Motion Blur": "Standard",
    },
  },
]

const categories = [
  { key: "director", name: "Director", icon: User, color: "#FF6B6B" },
  { key: "cinematographer", name: "Cinematographer", icon: Camera, color: "#45B7D1" },
  { key: "productionDesigner", name: "Production Designer", icon: Palette, color: "#F7DC6F" },
  { key: "editor", name: "Editor", icon: Scissors, color: "#4ECDC4" },
]

interface ParameterBoardProps {
  sceneIndex: number
}

export function ParameterBoard({ sceneIndex }: ParameterBoardProps) {
  const parameters = sceneParameters[sceneIndex] || sceneParameters[0]

  return (
    <div className="bg-card rounded-xl border border-border p-6 sticky top-4">
      <h3 className="text-sm font-medium text-muted-foreground mb-6 uppercase tracking-wider">
        Decided Parameters
      </h3>
      
      <div className="space-y-6">
        {categories.map((category) => {
          const Icon = category.icon
          const params = parameters[category.key as keyof typeof parameters]
          
          return (
            <div key={category.key}>
              <div className="flex items-center gap-2 mb-3">
                <div 
                  className="w-6 h-6 rounded flex items-center justify-center"
                  style={{ backgroundColor: `${category.color}20` }}
                >
                  <Icon className="h-3.5 w-3.5" style={{ color: category.color }} />
                </div>
                <span className="text-sm font-medium" style={{ color: category.color }}>
                  {category.name}
                </span>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {Object.entries(params).map(([key, value]) => (
                  <div 
                    key={key}
                    className="px-3 py-1.5 rounded-lg bg-secondary/50 border border-border/50"
                  >
                    <span className="text-xs text-muted-foreground">{key}: </span>
                    <span className="text-xs font-medium text-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
