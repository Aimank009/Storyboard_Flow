"use client"

import { useState } from "react"
import { DashboardNavbar } from "@/components/dashboard/dashboard-navbar"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { DashboardBackground } from "@/components/dashboard/dashboard-background"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  FileText,
  Video,
  List,
  ClipboardList,
  Image,
  Download,
  Check,
  Loader2,
  Settings2,
  HardDrive,
} from "lucide-react"

interface ExportOption {
  id: string
  title: string
  description: string
  icon: React.ElementType
  formats: string[]
  color: string
}

const exportOptions: ExportOption[] = [
  {
    id: "storyboard-pdf",
    title: "Export Storyboard PDF",
    description: "High-quality PDF with all storyboard frames, annotations, and shot details",
    icon: FileText,
    formats: ["PDF"],
    color: "text-red-400",
  },
  {
    id: "animatic-video",
    title: "Export Animatic Video",
    description: "Animated storyboard with timing, transitions, and audio tracks",
    icon: Video,
    formats: ["MP4", "MOV", "WebM"],
    color: "text-purple-400",
  },
  {
    id: "shot-list",
    title: "Export Shot List",
    description: "Detailed shot list with camera angles, movements, and technical specs",
    icon: List,
    formats: ["CSV", "XLSX", "PDF"],
    color: "text-amber-400",
  },
  {
    id: "production-plan",
    title: "Export Production Plan",
    description: "Complete production schedule with scenes, locations, and requirements",
    icon: ClipboardList,
    formats: ["PDF", "DOCX"],
    color: "text-emerald-400",
  },
  {
    id: "frame-images",
    title: "Export Frame Images",
    description: "Individual frame images in high resolution for reference or editing",
    icon: Image,
    formats: ["PNG", "JPG", "TIFF"],
    color: "text-cyan-400",
  },
]

const resolutionOptions = [
  { value: "720p", label: "720p (1280x720)" },
  { value: "1080p", label: "1080p (1920x1080)" },
  { value: "2k", label: "2K (2560x1440)" },
  { value: "4k", label: "4K (3840x2160)" },
]

const aspectRatioOptions = [
  { value: "16:9", label: "16:9 (Widescreen)" },
  { value: "2.39:1", label: "2.39:1 (Anamorphic)" },
  { value: "1.85:1", label: "1.85:1 (Theatrical)" },
  { value: "4:3", label: "4:3 (Academy)" },
  { value: "1:1", label: "1:1 (Square)" },
]

export default function ExportCenterPage() {
  const [selectedExport, setSelectedExport] = useState<string | null>(null)
  const [resolution, setResolution] = useState("1080p")
  const [aspectRatio, setAspectRatio] = useState("2.39:1")
  const [fileFormat, setFileFormat] = useState<string>("")
  const [isExporting, setIsExporting] = useState(false)
  const [exportProgress, setExportProgress] = useState(0)
  const [completedExports, setCompletedExports] = useState<string[]>([])

  const selectedOption = exportOptions.find((opt) => opt.id === selectedExport)

  const handleExport = () => {
    if (!selectedExport || !fileFormat) return

    setIsExporting(true)
    setExportProgress(0)

    // Simulate export progress
    const interval = setInterval(() => {
      setExportProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsExporting(false)
          setCompletedExports((prev) => [...prev, selectedExport])
          return 100
        }
        return prev + 10
      })
    }, 300)
  }

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
      <DashboardBackground />

      <div className="relative z-10 flex flex-col min-h-screen">
        <DashboardNavbar />

        <div className="flex flex-1">
          <DashboardSidebar />

          <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
            <div className="max-w-6xl mx-auto space-y-8">
              {/* Header */}
              <div>
                <h1 className="text-3xl font-bold text-foreground">Export Center</h1>
                <p className="text-muted-foreground mt-2">
                  Export your project in various formats for production and collaboration
                </p>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Export Options */}
                <div className="xl:col-span-2 space-y-4">
                  <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Download className="h-5 w-5 text-primary" />
                    Export Options
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {exportOptions.map((option) => {
                      const Icon = option.icon
                      const isSelected = selectedExport === option.id
                      const isCompleted = completedExports.includes(option.id)

                      return (
                        <Card
                          key={option.id}
                          className={`relative cursor-pointer transition-all duration-300 hover:border-primary/50 ${
                            isSelected
                              ? "border-primary bg-primary/5 shadow-[0_0_20px_rgba(69,183,209,0.15)]"
                              : "bg-card/50 border-border"
                          }`}
                          onClick={() => {
                            setSelectedExport(option.id)
                            setFileFormat(option.formats[0])
                          }}
                        >
                          {isCompleted && (
                            <div className="absolute top-3 right-3">
                              <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                                <Check className="h-4 w-4 text-emerald-400" />
                              </div>
                            </div>
                          )}

                          <CardHeader className="pb-3">
                            <div className="flex items-start gap-3">
                              <div
                                className={`w-10 h-10 rounded-lg bg-secondary/80 flex items-center justify-center ${option.color}`}
                              >
                                <Icon className="h-5 w-5" />
                              </div>
                              <div className="flex-1">
                                <CardTitle className="text-base font-semibold">
                                  {option.title}
                                </CardTitle>
                                <CardDescription className="text-sm mt-1">
                                  {option.description}
                                </CardDescription>
                              </div>
                            </div>
                          </CardHeader>

                          <CardContent className="pt-0">
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-muted-foreground">Formats:</span>
                              <div className="flex gap-1">
                                {option.formats.map((format) => (
                                  <span
                                    key={format}
                                    className="px-2 py-0.5 text-xs rounded bg-secondary/80 text-muted-foreground"
                                  >
                                    {format}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </div>

                {/* Export Settings */}
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Settings2 className="h-5 w-5 text-primary" />
                    Export Settings
                  </h2>

                  <Card className="bg-card/50 border-border">
                    <CardContent className="p-6 space-y-6">
                      {/* Resolution */}
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-foreground">Resolution</Label>
                        <Select value={resolution} onValueChange={setResolution}>
                          <SelectTrigger className="bg-secondary/50 border-border">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {resolutionOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Aspect Ratio */}
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-foreground">Aspect Ratio</Label>
                        <Select value={aspectRatio} onValueChange={setAspectRatio}>
                          <SelectTrigger className="bg-secondary/50 border-border">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {aspectRatioOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* File Format */}
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-foreground">File Format</Label>
                        <Select
                          value={fileFormat}
                          onValueChange={setFileFormat}
                          disabled={!selectedOption}
                        >
                          <SelectTrigger className="bg-secondary/50 border-border">
                            <SelectValue placeholder="Select export type first" />
                          </SelectTrigger>
                          <SelectContent>
                            {selectedOption?.formats.map((format) => (
                              <SelectItem key={format} value={format}>
                                {format}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Divider */}
                      <div className="border-t border-border" />

                      {/* Export Summary */}
                      {selectedOption && (
                        <div className="space-y-3">
                          <Label className="text-sm font-medium text-foreground">
                            Export Summary
                          </Label>
                          <div className="p-3 rounded-lg bg-secondary/30 space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Type</span>
                              <span className="text-foreground">{selectedOption.title.replace("Export ", "")}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Resolution</span>
                              <span className="text-foreground">{resolution}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Aspect Ratio</span>
                              <span className="text-foreground">{aspectRatio}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Format</span>
                              <span className="text-foreground">{fileFormat || "—"}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Export Progress */}
                      {isExporting && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Exporting...</span>
                            <span className="text-primary font-mono">{exportProgress}%</span>
                          </div>
                          <Progress value={exportProgress} className="h-2" />
                        </div>
                      )}

                      {/* Export Button */}
                      <Button
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(69,183,209,0.3)]"
                        disabled={!selectedExport || !fileFormat || isExporting}
                        onClick={handleExport}
                      >
                        {isExporting ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Exporting...
                          </>
                        ) : (
                          <>
                            <Download className="h-4 w-4 mr-2" />
                            Export {selectedOption?.title.replace("Export ", "") || ""}
                          </>
                        )}
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Storage Info */}
                  <Card className="bg-card/50 border-border">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-secondary/80 flex items-center justify-center">
                          <HardDrive className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-foreground">Estimated File Size</p>
                          <p className="text-xs text-muted-foreground">
                            {selectedExport === "animatic-video"
                              ? "~250 MB"
                              : selectedExport === "frame-images"
                              ? "~85 MB"
                              : selectedExport === "storyboard-pdf"
                              ? "~15 MB"
                              : selectedExport
                              ? "~2 MB"
                              : "Select export type"}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recent Exports */}
                  {completedExports.length > 0 && (
                    <Card className="bg-card/50 border-border">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-semibold">Recent Exports</CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0 space-y-2">
                        {completedExports.map((exportId) => {
                          const option = exportOptions.find((o) => o.id === exportId)
                          if (!option) return null
                          const Icon = option.icon

                          return (
                            <div
                              key={exportId}
                              className="flex items-center gap-3 p-2 rounded-lg bg-secondary/30"
                            >
                              <Icon className={`h-4 w-4 ${option.color}`} />
                              <span className="text-sm text-foreground flex-1">
                                {option.title.replace("Export ", "")}
                              </span>
                              <Check className="h-4 w-4 text-emerald-400" />
                            </div>
                          )
                        })}
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
