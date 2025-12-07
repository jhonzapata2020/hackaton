import { ContestHeader } from "@/components/contest-header"
import { ProblemsList } from "@/components/problems-list"
import { ProblemPanel } from "@/components/problem-panel"
import { AIAssistant } from "@/components/ai-assistant"

export default function ContestPage() {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      {/* Barra superior */}
      <ContestHeader />

      {/* Contenido principal con tres paneles */}
      <div className="flex flex-1 overflow-hidden">
        {/* Panel izquierdo: Lista de problemas */}
        <aside className="w-80 border-r border-border bg-card overflow-y-auto">
          <ProblemsList />
        </aside>

        {/* Panel central: Enunciado + Envío + Historial */}
        <main className="flex-1 overflow-y-auto">
          <ProblemPanel />
        </main>

        {/* Panel derecho: Asistente de IA */}
        <aside className="w-96 border-l border-border bg-card overflow-hidden flex flex-col">
          <AIAssistant />
        </aside>
      </div>
    </div>
  )
}
