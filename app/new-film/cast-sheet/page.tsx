"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Lock, LockOpen, Upload, Wand2, Edit2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardBackground } from "@/components/dashboard/dashboard-background"
import { StepProgress } from "@/components/new-film/step-progress"

interface Character {
  id: string
  name: string
  role: string
  description: string
  isLocked: boolean
  imageUrl?: string
}

const initialCharacters: Character[] = [
  {
    id: "1",
    name: "Marcus Cole",
    role: "Detective",
    description: "A weathered detective haunted by past cases, searching for truth in a city of shadows.",
    isLocked: false,
  },
  {
    id: "2",
    name: "Viktor Ashford",
    role: "Suspect",
    description: "An enigmatic figure at the center of the investigation, hiding dangerous secrets.",
    isLocked: false,
  },
  {
    id: "3",
    name: "Elara Voss",
    role: "Journalist",
    description: "A determined journalist investigating the same story, becoming entangled in danger.",
    isLocked: false,
  },
]

export default function CastSheetPage() {
  const [characters, setCharacters] = useState<Character[]>(initialCharacters)

  const handleToggleLock = (id: string) => {
    setCharacters(characters.map((char) =>
      char.id === id ? { ...char, isLocked: !char.isLocked } : char
    ))
  }

  const handleGenerateVariant = (id: string) => {
    // Placeholder for variant generation
    console.log("Generating variant for character:", id)
  }

  const handleEditDescription = (id: string) => {
    // Placeholder for edit dialog
    console.log("Editing character:", id)
  }

  const handleUploadImage = (id: string) => {
    // Placeholder for image upload
    console.log("Uploading image for character:", id)
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <DashboardBackground />

      <div className="relative z-10">
        {/* Step Progress */}
        <div className="border-b border-border bg-card/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <StepProgress currentStep={6} />
          </div>
        </div>

        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Cast Sheet</h1>
          <p className="text-muted-foreground">
            Manage characters appearing in your story.
          </p>
        </div>

        {/* Main Content - Grid and Side Panel */}
        <div className="max-w-7xl mx-auto px-4 pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Character Grid */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {characters.map((character) => (
                  <Card
                    key={character.id}
                    className="border-border bg-card/40 hover:bg-card/60 transition-colors hover:border-primary/50 overflow-hidden"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <CardTitle className="text-lg flex items-center gap-2">
                            {character.name}
                            {character.isLocked && (
                              <Lock className="h-4 w-4 text-primary" />
                            )}
                          </CardTitle>
                          <CardDescription className="text-sm text-primary">
                            {character.role}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      {/* Image Placeholder */}
                      <div className="w-full aspect-video bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg border border-primary/20 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-xs text-muted-foreground mb-2">Reference Image</div>
                          <div className="text-2xl text-primary/40">─</div>
                        </div>
                      </div>

                      {/* Character Description */}
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {character.description}
                      </p>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-border hover:bg-secondary text-xs"
                          onClick={() => handleUploadImage(character.id)}
                        >
                          <Upload className="h-3 w-3 mr-1" />
                          Upload
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-border hover:bg-secondary text-xs"
                          onClick={() => handleGenerateVariant(character.id)}
                        >
                          <Wand2 className="h-3 w-3 mr-1" />
                          Generate
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-border hover:bg-secondary text-xs"
                          onClick={() => handleEditDescription(character.id)}
                        >
                          <Edit2 className="h-3 w-3 mr-1" />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className={`text-xs ${
                            character.isLocked
                              ? "border-primary/50 hover:bg-primary/10"
                              : "border-border hover:bg-secondary"
                          }`}
                          onClick={() => handleToggleLock(character.id)}
                        >
                          {character.isLocked ? (
                            <>
                              <Lock className="h-3 w-3 mr-1" />
                              Locked
                            </>
                          ) : (
                            <>
                              <LockOpen className="h-3 w-3 mr-1" />
                              Unlock
                            </>
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Character Consistency Panel */}
            <div className="lg:col-span-1">
              <Card className="border-border bg-card/40 sticky top-20 h-fit">
                <CardHeader>
                  <CardTitle className="text-base">Character Consistency</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Locked characters will maintain consistent visual appearance across all storyboard frames.
                    </p>
                    <div className="bg-primary/10 border border-primary/30 rounded-lg p-3 space-y-2">
                      <div className="text-xs font-medium text-primary">Locked Characters</div>
                      <div className="space-y-1 text-xs text-muted-foreground">
                        {characters
                          .filter((c) => c.isLocked)
                          .map((c) => (
                            <div key={c.id} className="flex items-center gap-2">
                              <Lock className="h-3 w-3 text-primary" />
                              {c.name}
                            </div>
                          ))
                          .concat(
                            characters.filter((c) => c.isLocked).length === 0 ? (
                              <div key="none" className="text-muted-foreground/50">
                                No locked characters
                              </div>
                            ) : []
                          )}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Unlocked characters will be regenerated with variations in each scene for visual diversity.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-md border-t border-border z-20">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <Button variant="outline" className="border-border hover:bg-secondary" asChild>
              <Link href="/new-film/planning">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to AI Planning
              </Link>
            </Button>
            <Button
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(69,183,209,0.3)]"
              asChild
            >
              <Link href="/new-film/coverage-plan">
                Continue to Scene Coverage Planner
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
