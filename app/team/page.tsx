"use client"

import { useState } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { TeamView } from "@/components/team-view"

export default function TeamPage() {
  const [role, setRole] = useState<"student" | "professor">("student")

  return (
    <div className="flex h-screen bg-background">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader role={role} onRoleChange={setRole} />
        <main className="flex-1 overflow-y-auto">
          <TeamView role={role} />
        </main>
      </div>
    </div>
  )
}
