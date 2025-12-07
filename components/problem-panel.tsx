import { Upload, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

export function ProblemPanel() {
  return (
    <div className="p-6 space-y-6">
      {/* Enunciado del problema */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl">Problema B – Caminos en el Grafo</CardTitle>
            <Badge className="bg-warning/10 text-warning border-warning/20">Medium</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Descripción</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Dado un grafo no dirigido con N nodos y M aristas, determina si existe un camino entre el nodo origen S y
              el nodo destino D. El grafo puede estar desconectado.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Entrada</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              La primera línea contiene tres enteros N, M, S y D (2 ≤ N ≤ 10⁵, 1 ≤ M ≤ 10⁵). Las siguientes M líneas
              contienen dos enteros u y v, representando una arista entre u y v.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Salida</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Imprime "YES" si existe un camino entre S y D, o "NO" en caso contrario.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold mb-2">Ejemplo de entrada</h3>
              <div className="rounded-lg bg-muted p-3">
                <pre className="font-mono text-sm">
                  {`5 4 1 5
1 2
2 3
3 4
1 4`}
                </pre>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Ejemplo de salida</h3>
              <div className="rounded-lg bg-muted p-3">
                <pre className="font-mono text-sm">NO</pre>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Restricciones</h3>
            <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
              <li>Límite de tiempo: 1 segundo</li>
              <li>Límite de memoria: 256 MB</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Bloque de envío */}
      <Card>
        <CardHeader>
          <CardTitle>Enviar solución</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <Select defaultValue="cpp">
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar lenguaje" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cpp">C++</SelectItem>
                  <SelectItem value="python">Python 3</SelectItem>
                  <SelectItem value="java">Java</SelectItem>
                  <SelectItem value="javascript">JavaScript</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button variant="outline" className="gap-2 bg-transparent">
              <Upload className="h-4 w-4" />
              Subir archivo
            </Button>
          </div>

          <div className="rounded-lg border bg-muted/30 p-4 min-h-[120px] flex items-center justify-center">
            <p className="text-sm text-muted-foreground">Haz clic en "Subir archivo" o abre el editor integrado</p>
          </div>

          <div className="flex items-start gap-2">
            <Button className="gap-2 bg-primary hover:bg-primary/90">
              <Send className="h-4 w-4" />
              Enviar solución
            </Button>
            <p className="text-xs text-muted-foreground leading-relaxed pt-2">
              El código se ejecutará en un entorno aislado con límites de tiempo y memoria.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Historial de envíos */}
      <Card>
        <CardHeader>
          <CardTitle>Historial de envíos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <table className="w-full text-sm">
              <thead className="border-b bg-muted/50">
                <tr>
                  <th className="p-3 text-left font-medium">ID</th>
                  <th className="p-3 text-left font-medium">Hora</th>
                  <th className="p-3 text-left font-medium">Lenguaje</th>
                  <th className="p-3 text-left font-medium">Veredicto</th>
                  <th className="p-3 text-left font-medium">Tiempo/Memoria</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-muted/30">
                  <td className="p-3 font-mono">#12453</td>
                  <td className="p-3 text-muted-foreground">14:23:15</td>
                  <td className="p-3">C++</td>
                  <td className="p-3">
                    <Badge className="bg-destructive/10 text-destructive border-destructive/20">
                      Time Limit Exceeded
                    </Badge>
                  </td>
                  <td className="p-3 font-mono text-muted-foreground">{">"} 1.00s / 45 MB</td>
                </tr>
                <tr className="border-b hover:bg-muted/30">
                  <td className="p-3 font-mono">#12442</td>
                  <td className="p-3 text-muted-foreground">14:18:32</td>
                  <td className="p-3">C++</td>
                  <td className="p-3">
                    <Badge className="bg-destructive/10 text-destructive border-destructive/20">Wrong Answer</Badge>
                  </td>
                  <td className="p-3 font-mono text-muted-foreground">0.23s / 32 MB</td>
                </tr>
                <tr className="border-b hover:bg-muted/30">
                  <td className="p-3 font-mono">#12431</td>
                  <td className="p-3 text-muted-foreground">14:12:08</td>
                  <td className="p-3">Python 3</td>
                  <td className="p-3">
                    <Badge className="bg-destructive/10 text-destructive border-destructive/20">Wrong Answer</Badge>
                  </td>
                  <td className="p-3 font-mono text-muted-foreground">0.89s / 78 MB</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
