import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { ProblemDetailHeader } from "@/components/problem-detail-header"
import { ProblemStatement } from "@/components/problem-statement"
import { CodeEditor } from "@/components/code-editor"
import { ProblemAIAssistant } from "@/components/problem-ai-assistant"

export default function ProblemDetailPage() {
  return (
    <div className="flex h-screen bg-background">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <ProblemDetailHeader />
        <main className="flex-1 overflow-hidden">
          <div className="grid grid-cols-12 h-full">
            {/* Enunciado del problema - columna izquierda */}
            <div className="col-span-3 border-r border-border overflow-y-auto">
              <ProblemStatement />
            </div>

            {/* Editor de código - columna central */}
            <div className="col-span-6 border-r border-border overflow-hidden">
              <CodeEditor />
            </div>

            {/* Asistente IA - columna derecha */}
            <div className="col-span-3 overflow-hidden">
              <ProblemAIAssistant />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
