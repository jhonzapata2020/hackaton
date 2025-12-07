import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Calendar,
  Clock,
  Trophy,
  CheckCircle2,
  XCircle,
  AlertCircle,
  TrendingUp,
  Bot,
  ChevronRight,
  Target,
} from "lucide-react"

export function StudentDashboard() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Dashboard de estudiante</h2>
        <p className="text-muted-foreground mt-1">Bienvenida de vuelta, María. Aquí está tu progreso.</p>
      </div>

      {/* Fila superior: Próximo concurso + Mi progreso + Uso del asistente IA */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Tarjeta: Próximo concurso */}
        <Card className="border-primary/20 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Trophy className="h-5 w-5 text-primary" />
                Próximo concurso
              </CardTitle>
              <Badge className="gap-1 bg-warning/15 text-warning-foreground border-warning/30">
                <Clock className="h-3 w-3" />
                En 3 días
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-foreground text-base">Hackatón Piloto – UNAD 2026</h3>
              <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>15 de enero, 2026 - 14:00 hrs</span>
              </div>
            </div>

            <div className="flex items-center gap-2 p-3 bg-primary/5 rounded-lg border border-primary/10">
              <Clock className="h-4 w-4 text-primary" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Comienza en:</p>
                <p className="text-xs text-muted-foreground">3 días, 4 horas, 23 minutos</p>
              </div>
            </div>

            <Button className="w-full gap-2" asChild>
              <Link href="/contests/1">
                Ver detalles del concurso
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* Tarjeta: Mi progreso */}
        <Card className="shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-success" />
              Mi progreso
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-2xl font-bold text-foreground">47</p>
                <p className="text-xs text-muted-foreground">Problemas resueltos</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-foreground">12</p>
                <p className="text-xs text-muted-foreground">Concursos participados</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Nivel actual</span>
                <span className="font-medium text-foreground">Intermedio</span>
              </div>
              <Progress value={65} className="h-2" />
              <p className="text-xs text-muted-foreground">65% hacia nivel avanzado</p>
            </div>

            <div className="flex items-start gap-2 p-3 bg-success/5 border border-success/20 rounded-lg">
              <Target className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
              <p className="text-xs text-foreground">Estás entre el 30% con más problemas resueltos en la UNAD.</p>
            </div>
          </CardContent>
        </Card>

        {/* Tarjeta: Uso del asistente IA */}
        <Card className="shadow-sm border-primary/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary" />
              Uso del asistente IA
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-2xl font-bold text-foreground">23</p>
                <p className="text-xs text-muted-foreground">Consultas (7 días)</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-foreground">8</p>
                <p className="text-xs text-muted-foreground">Pistas recibidas</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <Badge variant="secondary" className="text-xs">
                Pistas conceptuales
              </Badge>
              <Badge variant="secondary" className="text-xs">
                Explicación
              </Badge>
              <Badge variant="secondary" className="text-xs">
                Debugging
              </Badge>
            </div>

            <div className="p-3 bg-primary/5 border border-primary/10 rounded-lg">
              <p className="text-xs text-foreground">
                Recuerda: el asistente está para ayudarte a aprender, no para darte la solución completa.
              </p>
            </div>

            <Button variant="outline" className="w-full gap-2 bg-transparent" asChild>
              <Link href="/assistant">
                <Bot className="h-4 w-4" />
                Abrir asistente
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Fila media: Problemas recientes */}
      <Card className="shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Problemas recientes / pendientes</CardTitle>
              <CardDescription>Problemas relevantes para tu progreso</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/problems">Ver todos</Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { title: "Two Sum", difficulty: "Easy", status: "solved", contest: "Práctica" },
              { title: "Binary Search Tree", difficulty: "Medium", status: "attempted", contest: "Hackatón 2025" },
              { title: "Dynamic Programming I", difficulty: "Medium", status: "not-attempted", contest: "Práctica" },
              { title: "Graph Traversal", difficulty: "Hard", status: "not-attempted", contest: "Regional 2026" },
              { title: "Greedy Algorithms", difficulty: "Easy", status: "solved", contest: "Práctica" },
            ].map((problem, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className="flex-shrink-0">
                    {problem.status === "solved" && <CheckCircle2 className="h-5 w-5 text-success" />}
                    {problem.status === "attempted" && <AlertCircle className="h-5 w-5 text-warning" />}
                    {problem.status === "not-attempted" && <XCircle className="h-5 w-5 text-muted-foreground" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm">{problem.title}</p>
                    <p className="text-xs text-muted-foreground">{problem.contest}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge
                    variant="outline"
                    className={
                      problem.difficulty === "Easy"
                        ? "border-success/50 text-success bg-success/5"
                        : problem.difficulty === "Medium"
                          ? "border-warning/50 text-warning-foreground bg-warning/10"
                          : "border-destructive/50 text-destructive bg-destructive/5"
                    }
                  >
                    {problem.difficulty}
                  </Badge>
                  <Button variant="ghost" size="sm" className="h-8" asChild>
                    <Link href="/problems/P001">
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Fila inferior: Actividad reciente */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Actividad reciente de envíos</CardTitle>
          <CardDescription>Tus últimos intentos de solución</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { problem: "Two Sum", verdict: "AC", time: "Hace 2 horas" },
              { problem: "Binary Search Tree", verdict: "WA", time: "Hace 5 horas" },
              { problem: "Binary Search Tree", verdict: "TLE", time: "Hace 6 horas" },
              { problem: "Greedy Algorithms", verdict: "AC", time: "Hace 1 día" },
              { problem: "Graph Traversal", verdict: "CE", time: "Hace 2 días" },
            ].map((submission, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div className="flex items-center gap-3">
                  <Badge
                    className={
                      submission.verdict === "AC"
                        ? "bg-success text-success-foreground"
                        : submission.verdict === "WA"
                          ? "bg-destructive text-destructive-foreground"
                          : submission.verdict === "TLE"
                            ? "bg-warning text-warning-foreground"
                            : "bg-muted text-muted-foreground"
                    }
                  >
                    {submission.verdict}
                  </Badge>
                  <p className="text-sm font-medium text-foreground">{submission.problem}</p>
                </div>
                <p className="text-xs text-muted-foreground">{submission.time}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
