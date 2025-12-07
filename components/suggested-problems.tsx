import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { CheckCircle2, Circle, AlertCircle } from "lucide-react"
import Link from "next/link"

const suggestedProblems = [
  {
    id: "P001",
    title: "Camino más corto en grafo",
    difficulty: "Medium",
    topics: ["Grafos", "BFS"],
    status: "attempted",
    origin: "Hackatón Piloto 2026",
  },
  {
    id: "P002",
    title: "Subsecuencia común más larga",
    difficulty: "Hard",
    topics: ["DP", "Strings"],
    status: "not-attempted",
    origin: "Práctica sugerida",
  },
  {
    id: "P003",
    title: "Ordenamiento con restricciones",
    difficulty: "Easy",
    topics: ["Ordenamiento"],
    status: "solved",
    origin: "Práctica libre",
  },
]

export function SuggestedProblems() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Problemas sugeridos para ti</h2>
        <Badge variant="secondary" className="bg-primary/10 text-primary">
          Personalizado
        </Badge>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {suggestedProblems.map((problem) => (
          <Link key={problem.id} href={`/problems/${problem.id}`}>
            <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer border-2 hover:border-primary">
              <div className="space-y-3">
                {/* Header con estado */}
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-foreground leading-tight flex-1">{problem.title}</h3>
                  {problem.status === "solved" && <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0" />}
                  {problem.status === "attempted" && <AlertCircle className="h-5 w-5 text-warning flex-shrink-0" />}
                  {problem.status === "not-attempted" && (
                    <Circle className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  )}
                </div>

                {/* Dificultad */}
                <Badge
                  variant="outline"
                  className={
                    problem.difficulty === "Easy"
                      ? "border-success text-success"
                      : problem.difficulty === "Medium"
                        ? "border-warning text-warning"
                        : "border-destructive text-destructive"
                  }
                >
                  {problem.difficulty}
                </Badge>

                {/* Temas */}
                <div className="flex flex-wrap gap-1">
                  {problem.topics.map((topic) => (
                    <Badge key={topic} variant="secondary" className="text-xs">
                      {topic}
                    </Badge>
                  ))}
                </div>

                {/* Estado */}
                <div className="pt-2 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    {problem.status === "solved" && "Resuelto"}
                    {problem.status === "attempted" && "Intentado"}
                    {problem.status === "not-attempted" && "No intentado"}
                  </p>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
