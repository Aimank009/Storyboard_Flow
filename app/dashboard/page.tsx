import { DashboardNavbar } from "@/components/dashboard/dashboard-navbar"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { CreateNewFilm } from "@/components/dashboard/create-new-film"
import { RecentProjects } from "@/components/dashboard/recent-projects"
import { AiCrewStatus } from "@/components/dashboard/ai-crew-status"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { TipsPanel } from "@/components/dashboard/tips-panel"
import { DashboardBackground } from "@/components/dashboard/dashboard-background"

export default function DashboardPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
      <DashboardBackground />
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <DashboardNavbar />
        
        <div className="flex flex-1">
          <DashboardSidebar />
          
          <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
            <div className="max-w-6xl mx-auto space-y-8">
              <CreateNewFilm />
              
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2 space-y-8">
                  <RecentProjects />
                  <QuickActions />
                </div>
                <div className="space-y-8">
                  <AiCrewStatus />
                  <TipsPanel />
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
