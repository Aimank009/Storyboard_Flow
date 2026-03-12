"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, FileText } from "lucide-react"
import Link from "next/link"

interface ScriptInputProps {
  value: string
  onChange: (value: string) => void
}

export function ScriptInput({ value, onChange }: ScriptInputProps) {
  const [isFocused, setIsFocused] = useState(false)

  return (
    <div className="relative">
      {/* Glow effect when focused */}
      <div
        className={`absolute -inset-1 bg-primary/20 rounded-2xl blur-xl transition-opacity duration-500 ${
          isFocused ? "opacity-100" : "opacity-0"
        }`}
      />
      
      <div
        className={`relative rounded-2xl border bg-card p-6 transition-all duration-300 ${
          isFocused ? "border-primary/50" : "border-border"
        }`}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-medium text-foreground">Your Story</h3>
            <p className="text-xs text-muted-foreground font-mono">script.txt</p>
          </div>
        </div>
        
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Example: Detective Marcus interrogates Viktor in a dim bar while rain pours outside."
          className="w-full h-48 bg-secondary/50 rounded-xl p-4 text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-0 text-sm leading-relaxed"
        />
        
        <div className="flex items-center justify-between mt-4">
          <p className="text-xs text-muted-foreground">
            {value.length} characters
          </p>
          
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 shadow-[0_0_20px_rgba(69,183,209,0.3)] hover:shadow-[0_0_30px_rgba(69,183,209,0.4)] transition-all"
            disabled={!value.trim()}
            asChild
          >
            <Link href="/new-film/genre">
              Generate Film Plan
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
