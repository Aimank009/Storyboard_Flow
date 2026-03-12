"use client"

import { Bell, Search } from "lucide-react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const navItems = [
  { label: "Projects", href: "/dashboard" },
  { label: "Storyboard", href: "/dashboard/storyboard" },
  { label: "Animatic", href: "/dashboard/animatic" },
  { label: "Export", href: "/dashboard/export" },
]

export function DashboardNavbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between px-4 lg:px-6">
        {/* Left - Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <span className="text-primary font-bold text-sm">AI</span>
          </div>
          <span className="font-semibold text-foreground hidden sm:block">AI Film Studio</span>
        </Link>

        {/* Center - Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary/50"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right - Search, Notifications, Avatar */}
        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              className="w-[200px] pl-9 bg-secondary/50 border-border focus:border-primary/50"
            />
          </div>
          
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5 text-muted-foreground" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FF6B6B] rounded-full" />
          </Button>

          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-[#4ECDC4] flex items-center justify-center">
            <span className="text-sm font-medium text-primary-foreground">JD</span>
          </div>
        </div>
      </div>
    </header>
  )
}
