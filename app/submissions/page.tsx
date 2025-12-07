"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { SubmissionsView } from "@/components/submissions-view"

export default function SubmissionsPage() {
  const [role, setRole] = useState<"student" | "professor">("student")

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <DashboardSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <DashboardHeader role={role} onRoleChange={setRole} />
        <main className="flex-1 overflow-y-auto p-6">
          <SubmissionsView role={role} />
        </main>
      </div>
    </div>
  )
}
