"use client"

import { Home, FolderOpen, LayoutGrid, Film, Download } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const sidebarItems = [
  { icon: Home, label: "Home", href: "/dashboard" },
  { icon: FolderOpen, label: "Projects", href: "/dashboard/projects" },
  { icon: LayoutGrid, label: "Storyboard Editor", href: "/dashboard/storyboard" },
  { icon: Film, label: "Animatic Timeline", href: "/dashboard/animatic" },
  { icon: Download, label: "Export", href: "/dashboard/export" },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden lg:flex flex-col w-16 border-r border-border bg-card/50 py-4">
      <nav className="flex flex-col items-center gap-2">
        {sidebarItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 group",
                isActive
                  ? "bg-primary/20 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              )}
            >
              {isActive && (
                <div className="absolute inset-0 rounded-xl bg-primary/10 blur-sm" />
              )}
              <Icon className="h-5 w-5 relative z-10" />
              
              {/* Tooltip */}
              <div className="absolute left-full ml-2 px-2 py-1 rounded-md bg-popover border border-border text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {item.label}
              </div>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
