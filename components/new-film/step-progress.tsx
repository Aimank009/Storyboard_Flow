"use client"

import { Check } from "lucide-react"

interface StepProgressProps {
  currentStep: number
}

const steps = [
  { number: 1, label: "Script" },
  { number: 2, label: "Genre" },
  { number: 3, label: "Style" },
  { number: 4, label: "Scenes" },
  { number: 5, label: "AI Planning" },
  { number: 6, label: "Cast Sheet" },
  { number: 7, label: "Coverage" },
  { number: 8, label: "Storyboard" },
]

export function StepProgress({ currentStep }: StepProgressProps) {
  return (
    <div className="flex items-center justify-center">
      <div className="flex items-center gap-2 sm:gap-3 bg-card/80 backdrop-blur-sm border border-border rounded-full px-4 sm:px-6 py-3">
        {steps.map((step, index) => {
          const isActive = step.number === currentStep
          const isCompleted = step.number < currentStep
          
          return (
            <div key={step.number} className="flex items-center gap-2 sm:gap-3">
              <div className="flex items-center gap-2">
                <div
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium transition-all ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(69,183,209,0.5)]"
                      : isCompleted
                      ? "bg-primary/20 text-primary"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  ) : (
                    step.number
                  )}
                </div>
                <span
                  className={`hidden sm:block text-xs sm:text-sm transition-colors ${
                    isActive
                      ? "text-foreground font-medium"
                      : isCompleted
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              
              {index < steps.length - 1 && (
                <div
                  className={`w-4 sm:w-8 h-px transition-colors ${
                    isCompleted ? "bg-primary" : "bg-border"
                  }`}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
