"use client"

import { useEffect, useState, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { 
  ArrowLeft, 
  Film, 
  Play, 
  Pause, 
  ChevronDown,
  Download,
  FileText,
  List,
  Eye,
  User,
  Video,
  Volume2,
  Music,
  Sparkles
} from "lucide-react"

// Placeholder frames data
const frames = [
  { id: 1, scene: 1, frame: 1, title: "City Skyline - Wide", duration: 3 },
  { id: 2, scene: 1, frame: 2, title: "Rain on Window", duration: 5 },
  { id: 3, scene: 1, frame: 3, title: "Street Level", duration: 4 },
  { id: 4, scene: 1, frame: 4, title: "Neon Reflections", duration: 6 },
  { id: 5, scene: 2, frame: 1, title: "Bar Interior", duration: 4 },
  { id: 6, scene: 2, frame: 2, title: "Character Close-up", duration: 3 },
]

export default function AnimaticPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [playbackSpeed, setPlaybackSpeed] = useState(1)
  const [perspectiveMode, setPerspectiveMode] = useState<"viewer" | "character">("viewer")
  const [options, setOptions] = useState({
    cameraMovement: true,
    motionBlur: false,
    soundEffects: true,
    backgroundMusic: true,
  })
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const totalDuration = frames.reduce((sum, f) => sum + f.duration, 0)
  const currentFrame = frames[currentFrameIndex]

  // Calculate cumulative times for timeline
  const frameTimes = frames.reduce<number[]>((acc, frame, i) => {
    const prev = i === 0 ? 0 : acc[i - 1] + frames[i - 1].duration
    acc.push(prev)
    return acc
  }, [])

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          const next = prev + 0.1 * playbackSpeed
          if (next >= totalDuration) {
            setIsPlaying(false)
            return 0
          }
          
          // Update current frame based on time
          let accumulated = 0
          for (let i = 0; i < frames.length; i++) {
            accumulated += frames[i].duration
            if (next < accumulated) {
              setCurrentFrameIndex(i)
              break
            }
          }
          
          return next
        })
      }, 100)
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isPlaying, playbackSpeed, totalDuration])

  const handleTimelineClick = (time: number) => {
    setCurrentTime(time)
    let accumulated = 0
    for (let i = 0; i < frames.length; i++) {
      accumulated += frames[i].duration
      if (time < accumulated) {
        setCurrentFrameIndex(i)
        break
      }
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(69,183,209,0.03),transparent_50%)]" />
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Header */}
      <header className="relative z-10 h-14 border-b border-border bg-card/80 backdrop-blur-md flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <Link href="/new-film/storyboard">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Film className="h-5 w-5 text-primary" />
            <span className="font-medium text-foreground">Neon Nights - Animatic Preview</span>
          </div>
        </div>
      </header>

      <div className="relative z-10 flex h-[calc(100vh-3.5rem)]">
        {/* Main Content */}
        <div className="flex-1 flex flex-col p-6 gap-4">
          {/* Player */}
          <div className="flex-1 flex items-center justify-center">
            <div className="relative w-full max-w-5xl">
              {/* Cinematic Player */}
              <div 
                className="relative bg-black rounded-lg overflow-hidden shadow-2xl shadow-primary/10"
                style={{ aspectRatio: "2.39/1" }}
              >
                {/* Frame Display */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div 
                    className="w-full h-full bg-gradient-to-br from-secondary via-muted to-secondary flex items-center justify-center transition-opacity duration-500"
                    key={currentFrameIndex}
                  >
                    <div className="text-center">
                      <Video className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                      <p className="text-lg text-muted-foreground/50">{currentFrame.title}</p>
                    </div>
                  </div>
                </div>

                {/* POV Overlay */}
                {perspectiveMode === "character" && (
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
                    <div className="absolute bottom-4 left-4 px-2 py-1 bg-black/60 rounded text-xs text-white/70 font-mono">
                      CHARACTER POV
                    </div>
                  </div>
                )}

                {/* Frame Label */}
                <div className="absolute top-4 left-4 px-3 py-1.5 bg-black/60 backdrop-blur-sm rounded-md">
                  <span className="text-sm text-white/90 font-mono">
                    Scene {currentFrame.scene} / Frame {currentFrame.frame}
                  </span>
                </div>

                {/* Motion Blur Overlay */}
                {options.motionBlur && isPlaying && (
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse" />
                )}
              </div>
            </div>
          </div>

          {/* Playback Controls */}
          <div className="bg-card/80 backdrop-blur-sm border border-border rounded-xl p-4">
            <div className="flex items-center gap-4">
              {/* Play/Pause */}
              <Button
                variant="ghost"
                size="icon"
                className="h-12 w-12 rounded-full bg-primary/10 hover:bg-primary/20"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? (
                  <Pause className="h-6 w-6 text-primary" />
                ) : (
                  <Play className="h-6 w-6 text-primary ml-1" />
                )}
              </Button>

              {/* Timeline Scrubber */}
              <div className="flex-1">
                <Slider
                  value={[currentTime]}
                  max={totalDuration}
                  step={0.1}
                  onValueChange={([value]) => handleTimelineClick(value)}
                  className="cursor-pointer"
                />
              </div>

              {/* Time Display */}
              <div className="text-sm font-mono text-muted-foreground min-w-[100px] text-right">
                {formatTime(currentTime)} / {formatTime(totalDuration)}
              </div>

              {/* Playback Speed */}
              <div className="relative">
                <Button variant="outline" className="gap-2 bg-secondary/50 border-border min-w-[80px]">
                  <span className="text-sm">{playbackSpeed}x</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
                <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block">
                  {[0.5, 1, 1.5].map((speed) => (
                    <button
                      key={speed}
                      className="block w-full px-3 py-1 text-sm hover:bg-secondary rounded"
                      onClick={() => setPlaybackSpeed(speed)}
                    >
                      {speed}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Timeline Strip */}
          <div className="bg-card/80 backdrop-blur-sm border border-border rounded-xl p-4">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {frames.map((frame, index) => {
                const isActive = index === currentFrameIndex
                const width = (frame.duration / totalDuration) * 100
                return (
                  <button
                    key={frame.id}
                    className={`flex-shrink-0 h-16 rounded-lg border transition-all ${
                      isActive 
                        ? "border-primary bg-primary/20 shadow-[0_0_15px_rgba(69,183,209,0.3)]" 
                        : "border-border bg-secondary/50 hover:border-primary/50"
                    }`}
                    style={{ width: `${Math.max(width * 3, 80)}px` }}
                    onClick={() => {
                      setCurrentFrameIndex(index)
                      setCurrentTime(frameTimes[index])
                    }}
                  >
                    <div className="p-2 h-full flex flex-col justify-between">
                      <p className="text-xs font-medium text-foreground truncate">Frame {frame.frame}</p>
                      <p className="text-xs text-muted-foreground font-mono">{frame.duration}s</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Side Panel */}
        <div className="w-80 border-l border-border bg-card/50 backdrop-blur-sm p-4 overflow-y-auto">
          {/* Playback Options */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-foreground mb-4">Playback Options</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#45B7D1]" />
                  <span className="text-sm text-foreground">Camera movement simulation</span>
                </div>
                <Switch
                  checked={options.cameraMovement}
                  onCheckedChange={(checked) => setOptions({ ...options, cameraMovement: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Video className="h-4 w-4 text-[#4ECDC4]" />
                  <span className="text-sm text-foreground">Motion blur</span>
                </div>
                <Switch
                  checked={options.motionBlur}
                  onCheckedChange={(checked) => setOptions({ ...options, motionBlur: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Volume2 className="h-4 w-4 text-[#FF6B6B]" />
                  <span className="text-sm text-foreground">Sound effects</span>
                </div>
                <Switch
                  checked={options.soundEffects}
                  onCheckedChange={(checked) => setOptions({ ...options, soundEffects: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Music className="h-4 w-4 text-[#F7DC6F]" />
                  <span className="text-sm text-foreground">Background music</span>
                </div>
                <Switch
                  checked={options.backgroundMusic}
                  onCheckedChange={(checked) => setOptions({ ...options, backgroundMusic: checked })}
                />
              </div>
            </div>
          </div>

          {/* POV Mode */}
          <div className="mb-6 p-4 bg-secondary/50 rounded-xl border border-border">
            <h3 className="text-sm font-medium text-foreground mb-3">Perspective Mode</h3>
            <div className="flex gap-2">
              <button
                className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all ${
                  perspectiveMode === "viewer"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary border border-border text-muted-foreground hover:text-foreground"
                }`}
                onClick={() => setPerspectiveMode("viewer")}
              >
                <Eye className="h-4 w-4" />
                <span className="text-sm">Viewer</span>
              </button>
              <button
                className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all ${
                  perspectiveMode === "character"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary border border-border text-muted-foreground hover:text-foreground"
                }`}
                onClick={() => setPerspectiveMode("character")}
              >
                <User className="h-4 w-4" />
                <span className="text-sm">Character POV</span>
              </button>
            </div>
          </div>

          {/* Export Options */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-4">Export Options</h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start gap-3 bg-secondary/50 border-border hover:border-primary/50">
                <Download className="h-4 w-4 text-primary" />
                <span>Export Animatic Video</span>
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3 bg-secondary/50 border-border hover:border-primary/50">
                <FileText className="h-4 w-4 text-[#FF6B6B]" />
                <span>Export Storyboard PDF</span>
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3 bg-secondary/50 border-border hover:border-primary/50">
                <List className="h-4 w-4 text-[#4ECDC4]" />
                <span>Export Shot List</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
