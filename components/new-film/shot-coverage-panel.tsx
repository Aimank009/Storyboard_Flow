"use client"

import { useState } from "react"
import { Plus, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"

interface Shot {
  id: string
  name: string
  enabled: boolean
  isCustom?: boolean
}

interface ShotCoveragePanelProps {
  shots?: Shot[]
  onShotsChange?: (shots: Shot[]) => void
}

const defaultShots: Shot[] = [
  { id: "1", name: "Establishing Shot", enabled: true },
  { id: "2", name: "Two Shot", enabled: true },
  { id: "3", name: "Over Shoulder Marcus", enabled: true },
  { id: "4", name: "Over Shoulder Viktor", enabled: true },
  { id: "5", name: "Close Up Marcus", enabled: false },
  { id: "6", name: "Close Up Viktor", enabled: false },
  { id: "7", name: "Reaction Shot", enabled: false },
  { id: "8", name: "Insert Shot", enabled: false },
]

export function ShotCoveragePanel({ shots = defaultShots, onShotsChange }: ShotCoveragePanelProps) {
  const [currentShots, setCurrentShots] = useState<Shot[]>(shots)
  const [newShotName, setNewShotName] = useState("")
  const [isAddingShot, setIsAddingShot] = useState(false)

  const handleToggleShot = (id: string) => {
    const updated = currentShots.map((shot) =>
      shot.id === id ? { ...shot, enabled: !shot.enabled } : shot
    )
    setCurrentShots(updated)
    onShotsChange?.(updated)
  }

  const handleAddCustomShot = () => {
    if (!newShotName.trim()) return

    const newShot: Shot = {
      id: String(Date.now()),
      name: newShotName,
      enabled: true,
      isCustom: true,
    }

    const updated = [...currentShots, newShot]
    setCurrentShots(updated)
    onShotsChange?.(updated)
    setNewShotName("")
    setIsAddingShot(false)
  }

  const handleRegenerateCoverage = () => {
    // Placeholder for regenerate logic
    console.log("Regenerating shot coverage...")
  }

  const handleReset = () => {
    setCurrentShots(defaultShots)
    onShotsChange?.(defaultShots)
  }

  const enabledCount = currentShots.filter((s) => s.enabled).length
  const totalCount = currentShots.length

  return (
    <Card className="border-border bg-card/40">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>Shot Coverage</CardTitle>
            <CardDescription>
              {enabledCount} of {totalCount} shots enabled
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Shot List */}
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {currentShots.map((shot) => (
            <div
              key={shot.id}
              className="flex items-center justify-between gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors group"
            >
              <div className="flex-1 min-w-0">
                <label className="flex items-center gap-3 cursor-pointer">
                  <Switch
                    checked={shot.enabled}
                    onCheckedChange={() => handleToggleShot(shot.id)}
                  />
                  <span className={`text-sm transition-colors ${shot.enabled
                      ? "text-foreground font-medium"
                      : "text-muted-foreground"
                    }`}>
                    {shot.name}
                  </span>
                  {shot.isCustom && (
                    <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded ml-auto">
                      Custom
                    </span>
                  )}
                </label>
              </div>
            </div>
          ))}
        </div>

        {/* Add Custom Shot */}
        {isAddingShot ? (
          <div className="space-y-2">
            <Input
              placeholder="Enter shot type..."
              value={newShotName}
              onChange={(e) => setNewShotName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleAddCustomShot()
              }}
              className="bg-secondary border-border"
              autoFocus
            />
            <div className="flex gap-2">
              <Button
                size="sm"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={handleAddCustomShot}
              >
                Add Shot
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setIsAddingShot(false)
                  setNewShotName("")
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <Button
            variant="outline"
            size="sm"
            className="w-full border-border hover:bg-secondary"
            onClick={() => setIsAddingShot(true)}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Custom Shot
          </Button>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            className="border-border hover:bg-secondary text-xs"
            onClick={handleRegenerateCoverage}
          >
            <RotateCcw className="h-3 w-3 mr-1" />
            Regenerate
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="border-border hover:bg-secondary text-xs"
            onClick={handleReset}
          >
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
