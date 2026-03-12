"use client"

import { useEffect, useState } from "react"
import { Camera, Clapperboard, User } from "lucide-react"

export function HeroVisual() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="relative w-full h-full min-h-[400px] lg:min-h-[500px]">
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translate(-50%, -50%) translateY(0px); }
          50% { transform: translate(-50%, -50%) translateY(-15px); }
        }
        @keyframes floatAlt {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(1deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-alt-1 {
          animation: floatAlt 7s ease-in-out infinite 0.5s;
        }
        .animate-float-alt-2 {
          animation: floatAlt 8s ease-in-out infinite 1s;
        }
      `}</style>

      {/* Main storyboard frame */}
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[320px] transition-all duration-1000 ${
          mounted ? "opacity-100 translate-y-[-50%] animate-float" : "opacity-0 translate-y-[-40%]"
        }`}
      >
        <div className="rounded-xl bg-card border border-border p-4 shadow-2xl shadow-primary/10">
          <div className="aspect-video bg-secondary rounded-lg flex items-center justify-center mb-3 overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-secondary via-muted to-secondary flex items-center justify-center">
              <Clapperboard className="h-12 w-12 text-muted-foreground/50" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Scene 01 - Frame 12</p>
              <p className="text-xs text-muted-foreground font-mono">Wide establishing shot</p>
            </div>
            <div className="flex gap-1">
              <span className="w-2 h-2 rounded-full bg-[#4ECDC4]" />
              <span className="w-2 h-2 rounded-full bg-[#45B7D1]" />
            </div>
          </div>
        </div>
      </div>

      {/* Director card - top right */}
      <div
        className={`absolute top-[5%] right-[5%] sm:right-[10%] w-[180px] sm:w-[200px] transition-all duration-1000 delay-200 ${
          mounted ? "opacity-100 animate-float-alt-1" : "opacity-0 translate-y-4"
        }`}
      >
        <div className="rounded-xl bg-card/90 backdrop-blur-sm border border-border p-4 shadow-xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-[#FF6B6B]/20 flex items-center justify-center">
              <User className="h-5 w-5 text-[#FF6B6B]" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Director AI</p>
              <p className="text-xs text-muted-foreground font-mono">Active</p>
            </div>
          </div>
          <div className="h-1 bg-secondary rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#FF6B6B] rounded-full transition-all duration-1000"
              style={{ width: mounted ? "75%" : "0%" }}
            />
          </div>
        </div>
      </div>

      {/* Storyboard sketch - bottom left */}
      <div
        className={`absolute bottom-[10%] left-[5%] sm:left-[10%] w-[200px] sm:w-[220px] transition-all duration-1000 delay-400 ${
          mounted ? "opacity-100 animate-float-alt-2" : "opacity-0 translate-y-4"
        }`}
      >
        <div className="rounded-xl bg-card/90 backdrop-blur-sm border border-border p-4 shadow-xl">
          <div className="flex items-center gap-2 mb-3">
            <Camera className="h-4 w-4 text-[#45B7D1]" />
            <p className="text-sm font-medium text-foreground">Shot List</p>
          </div>
          <div className="space-y-2">
            {["Wide shot - City skyline", "Medium - Character intro", "Close up - Detail"].map((shot, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#45B7D1]" />
                <p className="text-xs text-muted-foreground truncate">{shot}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-[20%] right-[20%] w-[200px] h-[200px] bg-[#FF6B6B]/5 rounded-full blur-3xl pointer-events-none" />
    </div>
  )
}
