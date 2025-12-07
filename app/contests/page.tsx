"use client"

import { useState } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { ContestsListView } from "@/components/contests-list-view"

export default function ContestsPage() {
  const [role, setRole] = useState<"student" | "professor">("student")

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <DashboardSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <DashboardHeader role={role} onRoleChange={setRole} />
        <main className="flex-1 overflow-auto">
          <ContestsListView role={role} />
        </main>
      </div>
    </div>
  )
}
