"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { StudentDashboard } from "@/components/student-dashboard"
import { ProfessorDashboard } from "@/components/professor-dashboard"

export default function DashboardPage() {
  const [role, setRole] = useState<"student" | "professor">("student")

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Barra lateral de navegación */}
      <DashboardSidebar />

      {/* Contenido principal */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header del dashboard */}
        <DashboardHeader role={role} onRoleChange={setRole} />

        {/* Área de contenido según el rol */}
        <main className="flex-1 overflow-y-auto p-6 bg-muted/30">
          {role === "student" ? <StudentDashboard /> : <ProfessorDashboard />}
        </main>
      </div>
    </div>
  )
}
