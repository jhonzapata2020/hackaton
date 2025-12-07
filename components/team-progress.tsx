import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Circle, Clock } from "lucide-react"

const problems = [
  { id: "P001", name: "Camino más corto en grafo", status: "solved", solver: "María González", time: "12 min" },
  { id: "P002", name: "Subsecuencia común más larga", status: "attempted", solver: "Ana Martínez", time: "45 min" },
  { id: "P003", name: "Ordenamiento con restricciones", status: "solved", solver: "Juan Pérez", time: "8 min" },
  { id: "P004", name: "Árbol binario de búsqueda", status: "not-attempted", solver: "-", time: "-" },
  { id: "P005", name: "Números primos eficientes", status: "solved", solver: "Ana Martínez", time: "15 min" },
  { id: "P006", name: "Subsuma de arreglo máxima", status: "attempted", solver: "Carlos López", time: "30 min" },
]

export function TeamProgress() {
  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-foreground">Progreso en el concurso</h3>
        <Badge variant="outline" className="border-primary text-primary">
          Hackatón Piloto 2026
        </Badge>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 bg-success/10 border-success/20">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-8 w-8 text-success" />
            <div>
              <p className="text-2xl font-bold text-foreground">3</p>
              <p className="text-sm text-muted-foreground">Problemas resueltos</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-warning/10 border-warning/20">
          <div className="flex items-center gap-3">
            <Clock className="h-8 w-8 text-warning" />
            <div>
              <p className="text-2xl font-bold text-foreground">2</p>
              <p className="text-sm text-muted-foreground">Intentados</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-muted/50 border-border">
          <div className="flex items-center gap-3">
            <Circle className="h-8 w-8 text-muted-foreground" />
            <div>
              <p className="text-2xl font-bold text-foreground">1</p>
              <p className="text-sm text-muted-foreground">Sin intentar</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="space-y-2">
        {problems.map((problem) => (
          <Card key={problem.id} className="p-4 hover:shadow-sm transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {problem.status === "solved" && <CheckCircle2 className="h-5 w-5 text-success" />}
                {problem.status === "attempted" && <Clock className="h-5 w-5 text-warning" />}
                {problem.status === "not-attempted" && <Circle className="h-5 w-5 text-muted-foreground" />}
                <div>
                  <p className="font-medium text-foreground">{problem.name}</p>
                  <p className="text-sm text-muted-foreground">{problem.id}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">{problem.solver}</p>
                <p className="text-sm text-muted-foreground">{problem.time}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Card>
  )
}
