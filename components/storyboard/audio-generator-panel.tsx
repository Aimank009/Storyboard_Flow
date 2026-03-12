"use client"

import { useState } from "react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { ChevronDown, Plus, Trash2 } from "lucide-react"

interface AudioGeneratorPanelProps {
  onAudioAdd?: (audio: AudioItem) => void
}

interface AudioItem {
  id: string
  type: "ambient" | "foley" | "voice" | "music"
  name: string
  startTime: number
}

const ambientSounds = ["Rain ambience", "Traffic noise", "Bar chatter"]
const foleySounds = ["Footsteps", "Door creak", "Glass clink"]
const musicTracks = ["Suspense", "Romantic", "Mysterious", "Dark"]

export function AudioGeneratorPanel({ onAudioAdd }: AudioGeneratorPanelProps) {
  const [selectedAmbient, setSelectedAmbient] = useState<string[]>([])
  const [selectedFoley, setSelectedFoley] = useState<string[]>([])
  const [voiceEmotion, setVoiceEmotion] = useState<string>("neutral")
  const [voicePitch, setVoicePitch] = useState([100])
  const [voiceSpeed, setVoiceSpeed] = useState([100])
  const [selectedMusic, setSelectedMusic] = useState<string | null>(null)
  const [generatedAudio, setGeneratedAudio] = useState<AudioItem[]>([])

  const toggleAmbient = (sound: string) => {
    setSelectedAmbient((prev) =>
      prev.includes(sound) ? prev.filter((s) => s !== sound) : [...prev, sound]
    )
  }

  const toggleFoley = (sound: string) => {
    setSelectedFoley((prev) =>
      prev.includes(sound) ? prev.filter((s) => s !== sound) : [...prev, sound]
    )
  }

  const handleGenerateVoice = () => {
    const voiceId = `voice_${Date.now()}`
    const newAudio: AudioItem = {
      id: voiceId,
      type: "voice",
      name: `Voice (${voiceEmotion}, ${voicePitch[0]}%, ${voiceSpeed[0]}%)`,
      startTime: 0,
    }
    setGeneratedAudio((prev) => [...prev, newAudio])
    onAudioAdd?.(newAudio)
  }

  const handleGenerateMusic = () => {
    if (!selectedMusic) return
    const musicId = `music_${Date.now()}`
    const newAudio: AudioItem = {
      id: musicId,
      type: "music",
      name: selectedMusic,
      startTime: 0,
    }
    setGeneratedAudio((prev) => [...prev, newAudio])
    onAudioAdd?.(newAudio)
  }

  const removeAudio = (id: string) => {
    setGeneratedAudio((prev) => prev.filter((a) => a.id !== id))
  }

  return (
    <div className="h-full bg-gradient-to-b from-[#1a1a2e] to-[#16213e] border-l border-cyan-500/30 flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Ambient Sound Section */}
        <Collapsible className="border border-cyan-500/20 rounded-lg bg-[#0f3460]/50 overflow-hidden">
          <CollapsibleTrigger className="w-full flex items-center justify-between p-3 hover:bg-cyan-500/10 transition-colors">
            <span className="text-sm font-semibold text-cyan-300">Ambient Sounds</span>
            <ChevronDown className="h-4 w-4 text-cyan-400" />
          </CollapsibleTrigger>
          <CollapsibleContent className="p-3 bg-[#0f3460]/30 border-t border-cyan-500/10 space-y-2">
            {ambientSounds.map((sound) => (
              <div key={sound} className="flex items-center space-x-2">
                <Checkbox
                  checked={selectedAmbient.includes(sound)}
                  onCheckedChange={() => toggleAmbient(sound)}
                  className="border-cyan-500/30"
                />
                <label className="text-sm text-gray-300 cursor-pointer flex-1">
                  {sound}
                </label>
              </div>
            ))}
            <Button
              size="sm"
              className="w-full mt-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30"
              onClick={() => {
                selectedAmbient.forEach((sound) => {
                  const id = `ambient_${sound}_${Date.now()}`
                  const newAudio: AudioItem = {
                    id,
                    type: "ambient",
                    name: sound,
                    startTime: 0,
                  }
                  setGeneratedAudio((prev) => [...prev, newAudio])
                  onAudioAdd?.(newAudio)
                })
              }}
            >
              <Plus className="h-3 w-3 mr-2" />
              Add Selected
            </Button>
          </CollapsibleContent>
        </Collapsible>

        {/* Foley Sound Section */}
        <Collapsible className="border border-cyan-500/20 rounded-lg bg-[#0f3460]/50 overflow-hidden">
          <CollapsibleTrigger className="w-full flex items-center justify-between p-3 hover:bg-cyan-500/10 transition-colors">
            <span className="text-sm font-semibold text-cyan-300">Foley Sounds</span>
            <ChevronDown className="h-4 w-4 text-cyan-400" />
          </CollapsibleTrigger>
          <CollapsibleContent className="p-3 bg-[#0f3460]/30 border-t border-cyan-500/10 space-y-2">
            {foleySounds.map((sound) => (
              <div key={sound} className="flex items-center space-x-2">
                <Checkbox
                  checked={selectedFoley.includes(sound)}
                  onCheckedChange={() => toggleFoley(sound)}
                  className="border-cyan-500/30"
                />
                <label className="text-sm text-gray-300 cursor-pointer flex-1">
                  {sound}
                </label>
              </div>
            ))}
            <Button
              size="sm"
              className="w-full mt-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30"
              onClick={() => {
                selectedFoley.forEach((sound) => {
                  const id = `foley_${sound}_${Date.now()}`
                  const newAudio: AudioItem = {
                    id,
                    type: "foley",
                    name: sound,
                    startTime: 0,
                  }
                  setGeneratedAudio((prev) => [...prev, newAudio])
                  onAudioAdd?.(newAudio)
                })
              }}
            >
              <Plus className="h-3 w-3 mr-2" />
              Add Selected
            </Button>
          </CollapsibleContent>
        </Collapsible>

        {/* Voice Generator Section */}
        <Collapsible className="border border-cyan-500/20 rounded-lg bg-[#0f3460]/50 overflow-hidden">
          <CollapsibleTrigger className="w-full flex items-center justify-between p-3 hover:bg-cyan-500/10 transition-colors">
            <span className="text-sm font-semibold text-cyan-300">Voice Generator</span>
            <ChevronDown className="h-4 w-4 text-cyan-400" />
          </CollapsibleTrigger>
          <CollapsibleContent className="p-3 bg-[#0f3460]/30 border-t border-cyan-500/10 space-y-3">
            {/* Emotion Selection */}
            <div>
              <label className="text-xs font-semibold text-gray-400 mb-2 block">
                Emotion
              </label>
              <div className="space-y-1">
                {["neutral", "angry", "happy", "sad"].map((emotion) => (
                  <button
                    key={emotion}
                    onClick={() => setVoiceEmotion(emotion)}
                    className={`w-full px-2 py-1 rounded text-xs capitalize transition-colors ${
                      voiceEmotion === emotion
                        ? "bg-cyan-500/40 text-cyan-300 border border-cyan-500/60"
                        : "bg-cyan-500/10 text-gray-400 border border-cyan-500/20 hover:bg-cyan-500/20"
                    }`}
                  >
                    {emotion}
                  </button>
                ))}
              </div>
            </div>

            {/* Pitch Control */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-gray-400">
                  Pitch
                </label>
                <span className="text-xs text-cyan-400">{voicePitch[0]}%</span>
              </div>
              <Slider
                value={voicePitch}
                onValueChange={setVoicePitch}
                min={50}
                max={150}
                step={5}
                className="w-full"
              />
            </div>

            {/* Speed Control */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-gray-400">
                  Speed
                </label>
                <span className="text-xs text-cyan-400">{voiceSpeed[0]}%</span>
              </div>
              <Slider
                value={voiceSpeed}
                onValueChange={setVoiceSpeed}
                min={50}
                max={150}
                step={5}
                className="w-full"
              />
            </div>

            <Button
              size="sm"
              className="w-full bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30"
              onClick={handleGenerateVoice}
            >
              <Plus className="h-3 w-3 mr-2" />
              Generate Voice
            </Button>
          </CollapsibleContent>
        </Collapsible>

        {/* Music Generator Section */}
        <Collapsible className="border border-cyan-500/20 rounded-lg bg-[#0f3460]/50 overflow-hidden">
          <CollapsibleTrigger className="w-full flex items-center justify-between p-3 hover:bg-cyan-500/10 transition-colors">
            <span className="text-sm font-semibold text-cyan-300">Music Generator</span>
            <ChevronDown className="h-4 w-4 text-cyan-400" />
          </CollapsibleTrigger>
          <CollapsibleContent className="p-3 bg-[#0f3460]/30 border-t border-cyan-500/10 space-y-2">
            {musicTracks.map((track) => (
              <button
                key={track}
                onClick={() => setSelectedMusic(track)}
                className={`w-full px-3 py-2 rounded-md text-sm transition-colors text-left ${
                  selectedMusic === track
                    ? "bg-cyan-500/40 text-cyan-300 border border-cyan-500/60"
                    : "bg-cyan-500/10 text-gray-300 border border-cyan-500/20 hover:bg-cyan-500/20"
                }`}
              >
                {track}
              </button>
            ))}
            <Button
              size="sm"
              className="w-full mt-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30"
              onClick={handleGenerateMusic}
              disabled={!selectedMusic}
            >
              <Plus className="h-3 w-3 mr-2" />
              Generate Music
            </Button>
          </CollapsibleContent>
        </Collapsible>
      </div>

      {/* Generated Audio List */}
      {generatedAudio.length > 0 && (
        <div className="border-t border-cyan-500/20 p-3 bg-[#0f3460]/50">
          <h3 className="text-xs font-semibold text-cyan-300 mb-2">
            Generated Audio ({generatedAudio.length})
          </h3>
          <div className="space-y-1 max-h-[200px] overflow-y-auto">
            {generatedAudio.map((audio) => (
              <div
                key={audio.id}
                className="flex items-center justify-between p-2 rounded bg-[#1a1a2e]/80 border border-cyan-500/20 hover:border-cyan-500/40 transition-colors group"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-300 truncate">{audio.name}</p>
                  <p className="text-xs text-gray-500">
                    {audio.type.charAt(0).toUpperCase() + audio.type.slice(1)}
                  </p>
                </div>
                <button
                  onClick={() => removeAudio(audio.id)}
                  className="ml-2 p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500/20 text-red-400"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
