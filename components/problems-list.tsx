import { Circle, CheckCircle2, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const problems = [
  { id: "A", title: "Suma de Arrays", difficulty: "Easy", status: "solved" },
  { id: "B", title: "Caminos en el Grafo", difficulty: "Medium", status: "attempted" },
  { id: "C", title: "Subsecuencia Común", difficulty: "Medium", status: "none" },
  { id: "D", title: "Árbol Binario Balanceado", difficulty: "Hard", status: "none" },
  { id: "E", title: "Ordenamiento Especial", difficulty: "Easy", status: "none" },
  { id: "F", title: "Rutas Óptimas", difficulty: "Hard", status: "none" },
  { id: "G", title: "Búsqueda en Matriz", difficulty: "Medium", status: "none" },
  { id: "H", title: "Programación Dinámica", difficulty: "Hard", status: "none" },
]

export function ProblemsList() {
  return (
    <div className="p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Problemas</h2>
        <span className="text-sm text-muted-foreground">Resueltos: 1/8</span>
      </div>

      <div className="space-y-2">
        {problems.map((problem, index) => (
          <button
            key={problem.id}
            className={cn(
              "w-full text-left rounded-lg border p-3 transition-colors hover:bg-accent",
              index === 1 && "bg-accent border-primary",
            )}
          >
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-muted font-mono text-sm font-semibold">
                {problem.id}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-medium truncate">{problem.title}</h3>
                </div>

                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-xs",
                      problem.difficulty === "Easy" && "border-success/50 text-success bg-success/10",
                      problem.difficulty === "Medium" && "border-warning/50 text-warning bg-warning/10",
                      problem.difficulty === "Hard" && "border-destructive/50 text-destructive bg-destructive/10",
                    )}
                  >
                    {problem.difficulty}
                  </Badge>

                  {problem.status === "solved" && <CheckCircle2 className="h-4 w-4 text-success" />}
                  {problem.status === "attempted" && <AlertCircle className="h-4 w-4 text-warning" />}
                  {problem.status === "none" && <Circle className="h-4 w-4 text-muted-foreground" />}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
