"use client"

import { useState } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { AssistantView } from "@/components/assistant-view"

export default function AssistantPage() {
  const [role, setRole] = useState<"student" | "professor">("student")

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <DashboardSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <DashboardHeader role={role} onRoleChange={setRole} />
        <main className="flex-1 overflow-auto">
          <AssistantView role={role} />
        </main>
      </div>
    </div>
  )
}
