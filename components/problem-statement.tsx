import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { BookOpen, Hash, FileInput, FileOutput, AlertCircle } from "lucide-react"

export function ProblemStatement() {
  return (
    <div className="p-6 space-y-6">
      {/* Metadata del problema */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-bold text-foreground">P001: Camino más corto en grafo</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="border-warning text-warning">
            Medium
          </Badge>
          <Badge variant="secondary">Grafos</Badge>
          <Badge variant="secondary">BFS</Badge>
        </div>
        <p className="text-sm text-muted-foreground">Origen: Hackatón Piloto 2026</p>
      </div>

      {/* Descripción */}
      <Card className="p-4 space-y-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Hash className="h-4 w-4" />
          Descripción
        </div>
        <p className="text-sm text-foreground leading-relaxed">
          Dado un grafo no dirigido con N nodos y M aristas, encuentra el camino más corto desde el nodo inicial S hasta
          el nodo final T. Cada arista tiene peso 1.
        </p>
        <p className="text-sm text-foreground leading-relaxed">
          Si no existe un camino entre S y T, devuelve -1. Si existe, devuelve la longitud del camino más corto (número
          de aristas).
        </p>
      </Card>

      {/* Entrada */}
      <Card className="p-4 space-y-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <FileInput className="h-4 w-4" />
          Entrada
        </div>
        <p className="text-sm text-foreground leading-relaxed">
          La primera línea contiene tres enteros N, M, S, T (2 ≤ N ≤ 10⁵, 1 ≤ M ≤ 2×10⁵, 1 ≤ S, T ≤ N).
        </p>
        <p className="text-sm text-foreground leading-relaxed">
          Las siguientes M líneas contienen dos enteros u y v (1 ≤ u, v ≤ N), indicando que existe una arista entre los
          nodos u y v.
        </p>
      </Card>

      {/* Salida */}
      <Card className="p-4 space-y-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <FileOutput className="h-4 w-4" />
          Salida
        </div>
        <p className="text-sm text-foreground leading-relaxed">
          Un único entero: la longitud del camino más corto de S a T, o -1 si no existe tal camino.
        </p>
      </Card>

      {/* Restricciones */}
      <Card className="p-4 space-y-2 bg-muted/50">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <AlertCircle className="h-4 w-4" />
          Restricciones
        </div>
        <ul className="text-sm text-foreground space-y-1 list-disc list-inside">
          <li>2 ≤ N ≤ 10⁵</li>
          <li>1 ≤ M ≤ 2×10⁵</li>
          <li>Límite de tiempo: 1 segundo</li>
          <li>Límite de memoria: 256 MB</li>
        </ul>
      </Card>

      {/* Ejemplos */}
      <div className="space-y-3">
        <h3 className="font-semibold text-foreground">Ejemplos</h3>
        <Card className="p-4 space-y-3">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-muted-foreground">Ejemplo 1 - Entrada:</p>
            <pre className="bg-muted p-3 rounded-lg text-xs font-mono">
              {`5 6 1 5
1 2
1 3
2 4
3 4
4 5
2 5`}
            </pre>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold text-muted-foreground">Ejemplo 1 - Salida:</p>
            <pre className="bg-muted p-3 rounded-lg text-xs font-mono">2</pre>
          </div>
          <p className="text-xs text-muted-foreground">Explicación: El camino más corto es 1 → 2 → 5 (2 aristas)</p>
        </Card>
      </div>
    </div>
  )
}
