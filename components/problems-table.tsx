import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle2, Circle, AlertCircle } from "lucide-react"
import Link from "next/link"

const problems = [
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
  {
    id: "P004",
    title: "Árbol binario de búsqueda",
    difficulty: "Medium",
    topics: ["Árboles", "Estructuras de datos"],
    status: "solved",
    origin: "Hackatón Piloto 2026",
  },
  {
    id: "P005",
    title: "Números primos eficientes",
    difficulty: "Easy",
    topics: ["Matemáticas"],
    status: "not-attempted",
    origin: "Práctica libre",
  },
  {
    id: "P006",
    title: "Subsuma de arreglo máxima",
    difficulty: "Medium",
    topics: ["DP", "Arrays"],
    status: "attempted",
    origin: "Práctica sugerida",
  },
]

export function ProblemsTable() {
  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold text-foreground">Todos los problemas</h2>
      <div className="border border-border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-[100px]">ID</TableHead>
              <TableHead>Problema</TableHead>
              <TableHead className="w-[120px]">Dificultad</TableHead>
              <TableHead>Temas</TableHead>
              <TableHead className="w-[150px]">Estado</TableHead>
              <TableHead>Origen</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {problems.map((problem) => (
              <TableRow key={problem.id} className="hover:bg-accent cursor-pointer">
                <TableCell className="font-mono text-sm">{problem.id}</TableCell>
                <TableCell>
                  <Link href={`/problems/${problem.id}`} className="font-medium text-foreground hover:text-primary">
                    {problem.title}
                  </Link>
                </TableCell>
                <TableCell>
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
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {problem.topics.map((topic) => (
                      <Badge key={topic} variant="secondary" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {problem.status === "solved" && (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-success" />
                        <span className="text-sm text-success">Resuelto</span>
                      </>
                    )}
                    {problem.status === "attempted" && (
                      <>
                        <AlertCircle className="h-4 w-4 text-warning" />
                        <span className="text-sm text-warning">Intentado</span>
                      </>
                    )}
                    {problem.status === "not-attempted" && (
                      <>
                        <Circle className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">No intentado</span>
                      </>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{problem.origin}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
