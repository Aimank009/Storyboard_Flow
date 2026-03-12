"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Film, Menu, X } from "lucide-react"

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Examples", href: "#examples" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Glass background */}
        <div className="absolute inset-0 -z-10 bg-[#07070d]/70 backdrop-blur-xl border-b border-border" />
        
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 text-foreground">
          <Film className="h-6 w-6 text-primary" />
          <span className="font-semibold text-lg">AI Film Studio</span>
        </a>

        {/* Center navigation - Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right side buttons - Desktop */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            Sign In
          </Button>
          <Button 
            size="sm" 
            className="relative bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(69,183,209,0.3)]"
          >
            Get Started
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-card/95 backdrop-blur-xl border-b border-border">
          <div className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-4 border-t border-border">
              <Button variant="ghost" className="justify-start text-muted-foreground">
                Sign In
              </Button>
              <Button className="bg-primary text-primary-foreground shadow-[0_0_20px_rgba(69,183,209,0.3)]">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
