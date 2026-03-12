"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import { HeroVisual } from "./hero-visual"

export function HeroSection() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Create Films With an{" "}
              <span className="text-primary">AI Crew</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed text-pretty">
              Turn your story into cinematic storyboards and animatic previews using AI directors, 
              cinematographers, editors and production designers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_30px_rgba(69,183,209,0.4)] transition-all hover:shadow-[0_0_40px_rgba(69,183,209,0.5)] group"
                asChild
              >
                <Link href="/dashboard">
                  Start New Film
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-border bg-secondary/50 text-foreground hover:bg-secondary hover:text-foreground group"
              >
                <Play className="mr-2 h-4 w-4" />
                Explore Example Projects
              </Button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-2xl font-bold text-foreground">10K+</p>
                <p className="text-sm text-muted-foreground">Films Created</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p className="text-2xl font-bold text-foreground">50K+</p>
                <p className="text-sm text-muted-foreground">Storyboards</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p className="text-2xl font-bold text-foreground">4.9</p>
                <p className="text-sm text-muted-foreground">User Rating</p>
              </div>
            </div>
          </div>

          {/* Right visual */}
          <div className="relative lg:h-[600px]">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  )
}
