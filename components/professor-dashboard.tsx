import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Trophy,
  Users,
  AlertTriangle,
  TrendingDown,
  Bot,
  FileText,
  Plus,
  BarChart3,
  Activity,
  Download,
} from "lucide-react"

export function ProfessorDashboard() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Dashboard de profesor / organizador</h2>
        <p className="text-muted-foreground mt-1">Vista general del desempeño de estudiantes y concursos.</p>
      </div>

      {/* Fila superior: Resumen del concurso + Problemas más difíciles + Uso del asistente IA */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Tarjeta: Resumen del concurso actual/reciente */}
        <Card className="border-primary/20 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Trophy className="h-5 w-5 text-primary" />
                Resumen del último concurso
              </CardTitle>
              <Badge className="bg-success text-success-foreground">Finalizado</Badge>
            </div>
            <CardDescription>Hackatón Piloto – UNAD 2025</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <p className="text-2xl font-bold text-foreground">87</p>
                </div>
                <p className="text-xs text-muted-foreground">Participantes</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <p className="text-2xl font-bold text-foreground">29</p>
                </div>
                <p className="text-xs text-muted-foreground">Equipos</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Problemas resueltos (promedio)</span>
                <span className="font-medium text-foreground">2.8 / 5</span>
              </div>
              <Progress value={56} className="h-2" />
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 bg-muted/50 rounded">
                <p className="text-lg font-bold text-foreground">5</p>
                <p className="text-xs text-muted-foreground">Problemas</p>
              </div>
              <div className="p-2 bg-muted/50 rounded">
                <p className="text-lg font-bold text-foreground">4h</p>
                <p className="text-xs text-muted-foreground">Duración</p>
              </div>
              <div className="p-2 bg-muted/50 rounded">
                <p className="text-lg font-bold text-foreground">312</p>
                <p className="text-xs text-muted-foreground">Envíos</p>
              </div>
            </div>

            <Button className="w-full gap-2" asChild>
              <Link href="/contests/1">
                <FileText className="h-4 w-4" />
                Ir al detalle del concurso
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* Tarjeta: Problemas más difíciles */}
        <Card className="shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              Problemas más difíciles
            </CardTitle>
            <CardDescription>Menor tasa de aceptación</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { title: "Graph Coloring Advanced", difficulty: "Hard", acceptance: 8 },
                { title: "Dynamic Programming II", difficulty: "Medium", acceptance: 23, warning: true },
                { title: "Tree Reconstruction", difficulty: "Hard", acceptance: 15 },
              ].map((problem, index) => (
                <div key={index} className="flex items-center justify-between p-2 border border-border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-foreground text-sm">{problem.title}</p>
                      {problem.warning && <TrendingDown className="h-3.5 w-3.5 text-warning" />}
                    </div>
                    <Badge variant="outline" className="text-xs mt-1">
                      {problem.difficulty}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-destructive">{problem.acceptance}%</div>
                    <div className="text-xs text-muted-foreground">AC</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
              <p className="text-xs text-foreground flex items-start gap-2">
                <AlertTriangle className="h-3.5 w-3.5 text-warning mt-0.5 flex-shrink-0" />
                Algunos problemas tuvieron menor aceptación de lo esperado.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Tarjeta: Uso del Asistente IA */}
        <Card className="shadow-sm border-primary/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary" />
              Uso del Asistente IA
            </CardTitle>
            <CardDescription>Uso por estudiantes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-2xl font-bold text-foreground">1,247</p>
                <p className="text-xs text-muted-foreground">Interacciones</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-foreground">14.3</p>
                <p className="text-xs text-muted-foreground">Promedio/estudiante</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Dudas de enunciado</span>
                <span className="font-medium text-foreground">42%</span>
              </div>
              <Progress value={42} className="h-1.5" />

              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Pedir pistas</span>
                <span className="font-medium text-foreground">35%</span>
              </div>
              <Progress value={35} className="h-1.5" />
            </div>

            <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-warning mt-0.5 flex-shrink-0" />
                <p className="text-xs text-foreground">37 intentos bloqueados de pedir solución completa</p>
              </div>
            </div>

            <Button variant="outline" className="w-full gap-2 bg-transparent" asChild>
              <Link href="/assistant">
                <BarChart3 className="h-4 w-4" />
                Ver análisis completo
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Fila media: Distribución de rendimiento */}
      <Card className="shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                Distribución de rendimiento
              </CardTitle>
              <CardDescription>Problemas resueltos por equipo</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Visualización simplificada de barras */}
            <div className="space-y-3">
              {[
                { range: "0-1 problemas", count: 8, percentage: 28, color: "bg-destructive" },
                { range: "2-3 problemas", count: 15, percentage: 52, color: "bg-warning" },
                { range: "4-5 problemas", count: 6, percentage: 21, color: "bg-success" },
              ].map((stat, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground">{stat.range}</span>
                    <span className="text-muted-foreground">
                      {stat.count} equipos ({stat.percentage}%)
                    </span>
                  </div>
                  <div className="h-8 bg-muted rounded-lg overflow-hidden">
                    <div
                      className={`h-full ${stat.color} flex items-center justify-center text-white text-xs font-medium`}
                      style={{ width: `${stat.percentage}%` }}
                    >
                      {stat.percentage}%
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <div className="flex items-start gap-3">
                <Activity className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">Análisis pedagógico</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    La mayoría de equipos resolvió al menos 2 problemas. Esto indica un buen ajuste de dificultad
                    general para el nivel del curso. Se recomienda revisar los problemas con baja tasa de aceptación.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fila inferior: Acciones rápidas */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Acciones rápidas</CardTitle>
          <CardDescription>Herramientas para organización</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Button className="w-full justify-start gap-2" size="lg" asChild>
              <Link href="/contests">
                <Plus className="h-4 w-4" />
                Crear nuevo concurso
              </Link>
            </Button>

            <Button variant="outline" className="w-full justify-start gap-2 bg-transparent" size="lg" asChild>
              <Link href="/problems">
                <Plus className="h-4 w-4" />
                Crear nuevo problema
              </Link>
            </Button>

            <Button variant="outline" className="w-full justify-start gap-2 bg-transparent" size="lg">
              <Download className="h-4 w-4" />
              Descargar reporte
            </Button>
          </div>

          <div className="mt-4 p-4 bg-primary/5 border border-primary/20 rounded-lg">
            <div className="flex items-start gap-3">
              <Bot className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Asistente para profesores</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Puedo ayudarte a generar un resumen automático del concurso para tus informes.
                </p>
                <Button variant="outline" className="w-full gap-2 bg-transparent mt-3" size="sm" asChild>
                  <Link href="/assistant">
                    <Bot className="h-4 w-4" />
                    Generar reporte automático
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
