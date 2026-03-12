"use client"

import { useState } from "react"

const workflowSteps = [
  { label: "Idea", description: "Start with your story concept" },
  { label: "Genre", description: "Define the tone and style" },
  { label: "Style", description: "Choose visual aesthetics" },
  { label: "Scenes", description: "Break down into sequences" },
  { label: "Storyboard", description: "Visualize each frame" },
  { label: "Animatic", description: "Add timing and motion" },
  { label: "Preview", description: "Watch your film come alive" },
]

export function WorkflowSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="workflow" className="py-24 px-6 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Production Workflow
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            From initial concept to final preview, our AI guides you through every step.
          </p>
        </div>

        {/* Desktop workflow timeline */}
        <div className="hidden md:block relative">
          <div className="flex items-center justify-between">
            {workflowSteps.map((step, index) => (
              <div
                key={step.label}
                className="relative flex flex-col items-center flex-1"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Connecting line */}
                {index < workflowSteps.length - 1 && (
                  <div className="absolute top-5 left-1/2 w-full h-px bg-border" />
                )}

                {/* Node */}
                <div
                  className={`relative z-10 w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300 cursor-pointer ${
                    hoveredIndex === index
                      ? "bg-primary border-primary scale-110 shadow-[0_0_20px_rgba(69,183,209,0.5)]"
                      : "bg-card border-border hover:border-primary/50"
                  }`}
                >
                  <span
                    className={`text-sm font-mono font-medium transition-colors ${
                      hoveredIndex === index ? "text-primary-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {index + 1}
                  </span>
                </div>

                {/* Label */}
                <p
                  className={`mt-4 text-sm font-medium transition-colors ${
                    hoveredIndex === index ? "text-primary" : "text-foreground"
                  }`}
                >
                  {step.label}
                </p>

                {/* Description tooltip */}
                <div
                  className={`absolute top-full mt-8 px-3 py-2 bg-card border border-border rounded-lg shadow-xl transition-all duration-200 whitespace-nowrap ${
                    hoveredIndex === index
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-2 pointer-events-none"
                  }`}
                >
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile workflow timeline */}
        <div className="md:hidden relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-border" />
          <div className="space-y-6">
            {workflowSteps.map((step, index) => (
              <div key={step.label} className="relative flex items-center gap-4 pl-12">
                <div className="absolute left-0 w-10 h-10 rounded-full bg-card border-2 border-border flex items-center justify-center">
                  <span className="text-sm font-mono font-medium text-muted-foreground">
                    {index + 1}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{step.label}</p>
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
