"use client"

import { useState, useRef, useEffect } from "react"
import { Trash2, Copy, Scissors, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Frame } from "@/app/new-film/storyboard/page"

interface TimelineClip {
  id: string
  frameId: string
  startTime: number
  duration: number
}

interface DialogueClip {
  id: string
  text: string
  startTime: number
  duration: number
}

interface MusicClip {
  id: string
  title: string
  startTime: number
  duration: number
}

interface SFXClip {
  id: string
  sound: "rain" | "footsteps" | "glass" | "door" | "ambient"
  startTime: number
  duration: number
}

interface AnimaticTimelineProps {
  frames: Frame[]
  selectedFrameId: string
  onSelectFrame: (id: string) => void
}

export function AnimaticTimelineEditor({
  frames,
  selectedFrameId,
  onSelectFrame,
}: AnimaticTimelineProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [playhead, setPlayhead] = useState(0)
  const [videoClips, setVideoClips] = useState<TimelineClip[]>(
    frames.map((f, i) => ({
      id: f.id,
      frameId: f.id,
      startTime: frames.slice(0, i).reduce((acc, x) => acc + x.duration, 0),
      duration: f.duration,
    }))
  )
  const [dialogueClips, setDialogueClips] = useState<DialogueClip[]>([
    { id: "d1", text: "Marcus enters...", startTime: 3, duration: 2 },
    { id: "d2", text: "Who are you?", startTime: 8, duration: 1.5 },
  ])
  const [musicClips, setMusicClips] = useState<MusicClip[]>([
    { id: "m1", title: "Cinematic Theme", startTime: 0, duration: 18 },
  ])
  const [sfxClips, setSfxClips] = useState<SFXClip[]>([
    { id: "s1", sound: "rain", startTime: 0, duration: 3 },
    { id: "s2", sound: "footsteps", startTime: 3, duration: 2 },
    { id: "s3", sound: "glass", startTime: 9, duration: 1 },
  ])

  const totalDuration = videoClips.reduce((acc, c) => Math.max(acc, c.startTime + c.duration), 0)
  const timelineRef = useRef<HTMLDivElement>(null)
  const pixelPerSecond = 60

  // Drag state
  const [draggingClip, setDraggingClip] = useState<{ type: string; id: string; offsetX: number; mode: "move" | "resize-right" } | null>(null)
  const [expandedTracks, setExpandedTracks] = useState<Record<string, boolean>>({
    video: true,
    dialogue: true,
    music: true,
    sfx: true,
  })

  const handleClipDragStart = (e: React.MouseEvent, type: string, clip: { id: string }, mode: "move" | "resize-right" = "move") => {
    e.preventDefault()
    e.stopPropagation()
    const clipElement = (e.currentTarget as HTMLElement).closest("[data-clip]") as HTMLElement
    if (!clipElement) return
    
    const rect = clipElement.getBoundingClientRect()
    const offsetX = e.clientX - rect.left
    setDraggingClip({ type, id: clip.id, offsetX, mode })
  }

  const handleClipDragMove = (e: MouseEvent) => {
    if (!draggingClip || !timelineRef.current) return
    
    const rect = timelineRef.current.getBoundingClientRect()
    const relativeX = e.clientX - rect.left
    
    if (draggingClip.mode === "move") {
      const newLeft = relativeX - draggingClip.offsetX
      const newStartTime = Math.max(0, newLeft / pixelPerSecond)

      if (draggingClip.type === "video") {
        setVideoClips(videoClips.map(c => 
          c.id === draggingClip.id ? { ...c, startTime: newStartTime } : c
        ))
      } else if (draggingClip.type === "dialogue") {
        setDialogueClips(dialogueClips.map(c => 
          c.id === draggingClip.id ? { ...c, startTime: newStartTime } : c
        ))
      } else if (draggingClip.type === "music") {
        setMusicClips(musicClips.map(c => 
          c.id === draggingClip.id ? { ...c, startTime: newStartTime } : c
        ))
      } else if (draggingClip.type === "sfx") {
        setSfxClips(sfxClips.map(c => 
          c.id === draggingClip.id ? { ...c, startTime: newStartTime } : c
        ))
      }
    } else if (draggingClip.mode === "resize-right") {
      let clip: { startTime: number } | undefined
      if (draggingClip.type === "video") clip = videoClips.find(c => c.id === draggingClip.id)
      else if (draggingClip.type === "dialogue") clip = dialogueClips.find(c => c.id === draggingClip.id)
      else if (draggingClip.type === "music") clip = musicClips.find(c => c.id === draggingClip.id)
      else if (draggingClip.type === "sfx") clip = sfxClips.find(c => c.id === draggingClip.id)

      if (clip) {
        const clipStartPixels = clip.startTime * pixelPerSecond
        const newWidth = Math.max(30, relativeX - clipStartPixels)
        const newDuration = newWidth / pixelPerSecond

        if (draggingClip.type === "video") {
          setVideoClips(videoClips.map(c => 
            c.id === draggingClip.id ? { ...c, duration: newDuration } : c
          ))
        } else if (draggingClip.type === "dialogue") {
          setDialogueClips(dialogueClips.map(c => 
            c.id === draggingClip.id ? { ...c, duration: newDuration } : c
          ))
        } else if (draggingClip.type === "music") {
          setMusicClips(musicClips.map(c => 
            c.id === draggingClip.id ? { ...c, duration: newDuration } : c
          ))
        } else if (draggingClip.type === "sfx") {
          setSfxClips(sfxClips.map(c => 
            c.id === draggingClip.id ? { ...c, duration: newDuration } : c
          ))
        }
      }
    }
  }

  const handleClipDragEnd = () => {
    setDraggingClip(null)
  }

  const toggleTrackExpanded = (type: string) => {
    setExpandedTracks(prev => ({ ...prev, [type]: !prev[type] }))
  }

  useEffect(() => {
    if (draggingClip) {
      window.addEventListener("mousemove", handleClipDragMove)
      window.addEventListener("mouseup", handleClipDragEnd)
      return () => {
        window.removeEventListener("mousemove", handleClipDragMove)
        window.removeEventListener("mouseup", handleClipDragEnd)
      }
    }
  }, [draggingClip, videoClips, dialogueClips, musicClips, sfxClips])

  useEffect(() => {
    if (!isPlaying) return
    const interval = setInterval(() => {
      setPlayhead((prev) => {
        if (prev >= totalDuration) {
          setIsPlaying(false)
          return 0
        }
        return prev + 0.016
      })
    }, 16)
    return () => clearInterval(interval)
  }, [isPlaying, totalDuration])

  const handleClipDelete = (type: string, id: string) => {
    if (type === "video") setVideoClips(videoClips.filter((c) => c.id !== id))
    else if (type === "dialogue") setDialogueClips(dialogueClips.filter((c) => c.id !== id))
    else if (type === "music") setMusicClips(musicClips.filter((c) => c.id !== id))
    else if (type === "sfx") setSfxClips(sfxClips.filter((c) => c.id !== id))
  }

  const handleClipDuplicate = (type: string, clip: TimelineClip | DialogueClip | MusicClip | SFXClip) => {
    const newClip = {
      ...clip,
      id: `${clip.id}-copy-${Date.now()}`,
      startTime: clip.startTime + clip.duration + 0.5,
    }
    if (type === "video") setVideoClips([...videoClips, newClip as TimelineClip])
    else if (type === "dialogue") setDialogueClips([...dialogueClips, newClip as DialogueClip])
    else if (type === "music") setMusicClips([...musicClips, newClip as MusicClip])
    else if (type === "sfx") setSfxClips([...sfxClips, newClip as SFXClip])
  }

  const handleClipSplit = (type: string, clip: TimelineClip | DialogueClip, splitTime: number) => {
    if (splitTime <= clip.startTime || splitTime >= clip.startTime + clip.duration) return

    const relativeTime = splitTime - clip.startTime
    const secondPart = {
      ...clip,
      id: `${clip.id}-split-${Date.now()}`,
      startTime: splitTime,
      duration: clip.duration - relativeTime,
    }

    if (type === "video") {
      setVideoClips([
        ...videoClips.map((c) =>
          c.id === clip.id ? { ...c, duration: relativeTime } : c
        ),
        secondPart as TimelineClip,
      ])
    } else if (type === "dialogue") {
      setDialogueClips([
        ...dialogueClips.map((c) =>
          c.id === clip.id ? { ...c, duration: relativeTime } : c
        ),
        secondPart as DialogueClip,
      ])
    }
  }

  const TimelineTrack = ({
    label,
    clips,
    type,
    color,
  }: {
    label: string
    clips: (TimelineClip | DialogueClip | MusicClip | SFXClip)[]
    type: string
    color: string
  }) => {
    const isExpanded = expandedTracks[type]
    const trackHeight = isExpanded ? 64 : 0
    
    return (
      <div className="border-b border-border/50">
        <div 
          className="h-10 flex items-center gap-2 px-3 bg-secondary/20 hover:bg-secondary/30 transition-colors cursor-pointer" 
          onClick={() => toggleTrackExpanded(type)}
        >
          <span className="text-xs text-muted-foreground select-none">{isExpanded ? "▼" : "▶"}</span>
          <span className="text-xs font-medium text-foreground w-20 flex-shrink-0">{label}</span>
        </div>
        {isExpanded && (
          <div 
            className="relative bg-secondary/10 overflow-x-auto transition-all" 
            ref={type === "video" ? timelineRef : undefined} 
            style={{ height: `${trackHeight}px` }}
          >
            {/* Time Ruler */}
            {type === "video" && (
              <div className="absolute top-0 left-0 right-0 h-5 bg-secondary/30 border-b border-border/30 flex items-center text-[10px] text-muted-foreground">
                {Array.from({ length: Math.ceil(totalDuration) + 1 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 text-center w-16 h-full flex items-center justify-center border-r border-border/20"
                  >
                    {i}s
                  </div>
                ))}
              </div>
            )}

            {/* Clips */}
            <div className="relative" style={{ minWidth: `${totalDuration * pixelPerSecond}px`, height: "100%" }}>
              {clips.map((clip) => (
                <div
                  key={clip.id}
                  data-clip={clip.id}
                  className={`absolute top-6 h-10 rounded border group hover:shadow-lg transition-all cursor-move ${color} ${
                    draggingClip?.id === clip.id ? "shadow-[0_0_15px_rgba(59,130,246,0.5)]" : ""
                  }`}
                  style={{
                    left: `${clip.startTime * pixelPerSecond}px`,
                    width: `${clip.duration * pixelPerSecond}px`,
                    minWidth: "60px",
                  }}
                  onMouseDown={(e) => {
                    handleClipDragStart(e, type, clip, "move")
                    if (type === "video") {
                      const frameId = videoClips.find((c) => c.id === clip.id)?.frameId
                      if (frameId) onSelectFrame(frameId)
                    }
                  }}
                >
                  <div className="p-1 h-full flex flex-col justify-between overflow-hidden">
                    <div className="text-[10px] font-medium text-white truncate leading-tight">
                      {type === "video"
                        ? frames.find((f) => f.id === (clip as TimelineClip).frameId)?.title
                        : type === "dialogue"
                          ? (clip as DialogueClip).text
                          : type === "music"
                            ? (clip as MusicClip).title
                            : (clip as SFXClip).sound}
                    </div>
                    <div className="text-[9px] text-white/70">{clip.duration.toFixed(1)}s</div>
                  </div>

                  {/* Clip Controls */}
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 flex gap-1 bg-secondary/90 p-1 rounded border border-border z-50">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-5 w-5 p-0"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleClipDuplicate(type, clip)
                      }}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                    {(type === "video" || type === "dialogue") && (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-5 w-5 p-0"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleClipSplit(type, clip as TimelineClip | DialogueClip, clip.startTime + clip.duration / 2)
                        }}
                      >
                        <Scissors className="h-3 w-3" />
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-5 w-5 p-0"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleClipDelete(type, clip.id)
                      }}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>

                  {/* Right Resize Handle */}
                  <div 
                    className="absolute right-0 top-0 bottom-0 w-2 bg-blue-400/50 opacity-0 group-hover:opacity-100 cursor-e-resize hover:bg-blue-500 transition-all"
                    onMouseDown={(e) => handleClipDragStart(e, type, clip, "resize-right")}
                  />
                </div>
              ))}

              {/* Playhead */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)] z-50 pointer-events-none"
                style={{ left: `${playhead * pixelPerSecond}px` }}
              />
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="h-auto max-h-96 border-t border-border bg-card/50 backdrop-blur-sm flex flex-col">
      {/* Timeline Header */}
      <div className="h-12 border-b border-border flex items-center justify-between px-4 bg-secondary/20">
        <div className="flex items-center gap-3">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsPlaying(!isPlaying)}
            className="gap-2"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {isPlaying ? "Pause" : "Play"}
          </Button>
          <span className="text-sm font-mono text-foreground">
            {playhead.toFixed(2)}s / {totalDuration.toFixed(1)}s
          </span>
        </div>
        <span className="text-xs text-muted-foreground">Animatic Timeline Editor</span>
      </div>

      {/* Tracks */}
      <div className="flex-1 overflow-y-auto bg-secondary/5">
        <TimelineTrack
          label="Video"
          clips={videoClips}
          type="video"
          color="bg-blue-600/60 border-blue-500"
        />
        <TimelineTrack
          label="Dialogue"
          clips={dialogueClips}
          type="dialogue"
          color="bg-green-600/60 border-green-500"
        />
        <TimelineTrack
          label="Music"
          clips={musicClips}
          type="music"
          color="bg-purple-600/60 border-purple-500"
        />
        <TimelineTrack
          label="SFX"
          clips={sfxClips}
          type="sfx"
          color="bg-orange-600/60 border-orange-500"
        />
      </div>
    </div>
  )
}
