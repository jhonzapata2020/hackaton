"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Trophy,
  Calendar,
  Clock,
  Users,
  FileCode,
  Award,
  Plus,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
} from "lucide-react"

interface ContestDetailViewProps {
  role: "student" | "professor"
}

export function ContestDetailView({ role }: ContestDetailViewProps) {
  const [activeTab, setActiveTab] = useState("summary")

  // Mock data
  const contest = {
    name: "Hackatón Primavera 2025",
    description:
      "Competencia de programación enfocada en algoritmos y estructuras de datos. Los equipos resolverán problemas de dificultad creciente.",
    status: "upcoming",
    startDate: "15 de marzo, 2025 - 14:00",
    endDate: "15 de marzo, 2025 - 18:00",
    duration: "4 horas",
    mode: "team",
    enrolled: true,
    teamName: "Los Recursivos",
    participants: 45,
    teams: 15,
    problems: 8,
  }

  const problems = [
    { id: "A", title: "Suma de pares", difficulty: "Fácil", solved: false, attempts: 2 },
    { id: "B", title: "Búsqueda binaria", difficulty: "Fácil", solved: true, attempts: 1 },
    { id: "C", title: "Ordenamiento eficiente", difficulty: "Media", solved: false, attempts: 0 },
    { id: "D", title: "Árbol binario de búsqueda", difficulty: "Media", solved: false, attempts: 0 },
    { id: "E", title: "Grafos: camino más corto", difficulty: "Difícil", solved: false, attempts: 0 },
  ]

  const teams = [
    { rank: 1, name: "Code Masters", members: 3, solved: 5, penalty: 245, university: "Universidad XYZ" },
    { rank: 2, name: "Los Recursivos", members: 3, solved: 4, penalty: 312, university: "Universidad XYZ" },
    { rank: 3, name: "Binary Brains", members: 3, solved: 4, penalty: 398, university: "Universidad ABC" },
    { rank: 4, name: "Stack Overflow", members: 3, solved: 3, penalty: 201, university: "Universidad XYZ" },
  ]

  const participants = [
    { name: "Code Masters", members: ["Ana García", "Luis Pérez", "María Castro"], status: "active" },
    { name: "Los Recursivos", members: ["Carlos Ruiz", "Elena Díaz", "Juan López"], status: "active" },
    { name: "Binary Brains", members: ["Sofia Martín", "Pedro Sánchez", "Laura Gómez"], status: "active" },
  ]

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header del concurso */}
      <div className="mb-8">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10">
              <Trophy className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">{contest.name}</h1>
              <p className="text-muted-foreground">{contest.description}</p>
            </div>
          </div>
          {role === "student" && contest.status === "active" && contest.enrolled && (
            <Button size="lg" className="gap-2">
              <Trophy className="h-5 w-5" />
              Ir a competir
            </Button>
          )}
        </div>

        {/* Información básica */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Inicio</p>
                <p className="font-semibold text-foreground">{contest.startDate}</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Duración</p>
                <p className="font-semibold text-foreground">{contest.duration}</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Participantes</p>
                <p className="font-semibold text-foreground">
                  {contest.teams} equipos ({contest.participants} personas)
                </p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <FileCode className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Problemas</p>
                <p className="font-semibold text-foreground">{contest.problems} problemas</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Pestañas de contenido */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="summary">Resumen</TabsTrigger>
          <TabsTrigger value="problems">Problemas del concurso</TabsTrigger>
          <TabsTrigger value="participants">Participantes / Equipos</TabsTrigger>
          <TabsTrigger value="scoreboard">Scoreboard</TabsTrigger>
          {role === "professor" && <TabsTrigger value="config">Configuración</TabsTrigger>}
        </TabsList>

        {/* Pestaña: Resumen */}
        <TabsContent value="summary" className="space-y-6">
          {role === "student" ? (
            <>
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Estado de participación</h3>
                {contest.enrolled ? (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-8 w-8 text-success" />
                      <div>
                        <p className="font-medium text-foreground">Inscrito como equipo "{contest.teamName}"</p>
                        <p className="text-sm text-muted-foreground">Estás listo para competir</p>
                      </div>
                    </div>
                    {contest.status === "upcoming" && (
                      <Button variant="outline" className="text-destructive bg-transparent">
                        Cancelar inscripción
                      </Button>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="h-8 w-8 text-warning" />
                      <div>
                        <p className="font-medium text-foreground">No estás inscrito</p>
                        <p className="text-sm text-muted-foreground">Únete con tu equipo para participar</p>
                      </div>
                    </div>
                    <Button>Inscribirme con mi equipo</Button>
                  </div>
                )}
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Información del concurso</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Modalidad:</span>
                    <span className="font-medium text-foreground">Equipos de 3 personas</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Lenguajes permitidos:</span>
                    <span className="font-medium text-foreground">Python, C++, C#</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Asistente IA:</span>
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      Permitido (solo pistas)
                    </Badge>
                  </div>
                </div>
              </Card>
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="h-8 w-8 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">Participación</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Equipos inscritos:</span>
                      <span className="text-2xl font-bold text-foreground">{contest.teams}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Total participantes:</span>
                      <span className="text-xl font-semibold text-foreground">{contest.participants}</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <FileCode className="h-8 w-8 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">Problemas</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Total problemas:</span>
                      <span className="text-2xl font-bold text-foreground">{contest.problems}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Dificultad:</span>
                      <span className="text-sm font-medium text-foreground">Fácil a Difícil</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <TrendingUp className="h-8 w-8 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">Actividad</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Total envíos:</span>
                      <span className="text-2xl font-bold text-foreground">0</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Estado:</span>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        Próximo
                      </Badge>
                    </div>
                  </div>
                </Card>
              </div>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-foreground">Acciones rápidas</h3>
                </div>
                <div className="flex gap-3">
                  <Button>Ver estadísticas detalladas</Button>
                  <Button variant="outline">Exportar datos</Button>
                  <Button variant="outline">Configurar concurso</Button>
                </div>
              </Card>
            </>
          )}
        </TabsContent>

        {/* Pestaña: Problemas del concurso */}
        <TabsContent value="problems" className="space-y-6">
          <Card>
            {role === "professor" && (
              <div className="p-4 border-b border-border flex justify-between items-center">
                <h3 className="text-lg font-semibold text-foreground">Gestionar problemas</h3>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    Reordenar
                  </Button>
                  <Button size="sm" className="gap-2">
                    <Plus className="h-4 w-4" />
                    Agregar problema
                  </Button>
                </div>
              </div>
            )}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50 border-b border-border">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Título</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Dificultad</th>
                    {role === "student" && (
                      <>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Estado</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Intentos</th>
                      </>
                    )}
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {problems.map((problem) => (
                    <tr key={problem.id} className="hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-mono font-semibold text-primary">{problem.id}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-medium text-foreground">{problem.title}</span>
                      </td>
                      <td className="px-6 py-4">
                        {problem.difficulty === "Fácil" && (
                          <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                            Fácil
                          </Badge>
                        )}
                        {problem.difficulty === "Media" && (
                          <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
                            Media
                          </Badge>
                        )}
                        {problem.difficulty === "Difícil" && (
                          <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">
                            Difícil
                          </Badge>
                        )}
                      </td>
                      {role === "student" && (
                        <>
                          <td className="px-6 py-4">
                            {problem.solved ? (
                              <div className="flex items-center gap-2 text-success">
                                <CheckCircle2 className="h-4 w-4" />
                                <span className="text-sm font-medium">Resuelto</span>
                              </div>
                            ) : problem.attempts > 0 ? (
                              <div className="flex items-center gap-2 text-warning">
                                <AlertCircle className="h-4 w-4" />
                                <span className="text-sm font-medium">Intentado</span>
                              </div>
                            ) : (
                              <span className="text-sm text-muted-foreground">No intentado</span>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-sm text-foreground">{problem.attempts}</span>
                          </td>
                        </>
                      )}
                      <td className="px-6 py-4 text-right">
                        {role === "student" ? (
                          <Button size="sm" variant="outline">
                            Ver problema
                          </Button>
                        ) : (
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" variant="outline">
                              Editar
                            </Button>
                            <Button size="sm" variant="ghost" className="text-destructive">
                              Quitar
                            </Button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        {/* Pestaña: Participantes / Equipos */}
        <TabsContent value="participants" className="space-y-6">
          <Card>
            <div className="p-4 border-b border-border">
              <h3 className="text-lg font-semibold text-foreground">Equipos participantes</h3>
            </div>
            <div className="divide-y divide-border">
              {participants.map((team, index) => (
                <div key={index} className="p-6 hover:bg-muted/50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">{team.name}</h4>
                      <div className="space-y-1">
                        {team.members.map((member, idx) => (
                          <p key={idx} className="text-sm text-muted-foreground">
                            {idx + 1}. {member}
                          </p>
                        ))}
                      </div>
                      <Badge variant="outline" className="mt-2 bg-success/10 text-success border-success/20">
                        Activo
                      </Badge>
                    </div>
                    {role === "professor" && (
                      <Button size="sm" variant="outline">
                        Ver detalle del equipo
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Pestaña: Scoreboard */}
        <TabsContent value="scoreboard" className="space-y-6">
          <Card>
            <div className="p-4 border-b border-border">
              <h3 className="text-lg font-semibold text-foreground">Tablero de posiciones</h3>
              <p className="text-sm text-muted-foreground">El scoreboard se actualizará cuando comience el concurso</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50 border-b border-border">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Posición</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Equipo</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">A</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">B</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">C</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">D</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">E</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Resueltos</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Penalización</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {teams.map((team) => (
                    <tr
                      key={team.rank}
                      className={`hover:bg-muted/50 transition-colors ${
                        role === "student" && team.name === "Los Recursivos" ? "bg-primary/5" : ""
                      }`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {team.rank === 1 && <Award className="h-5 w-5 text-yellow-500" />}
                          <span className="font-semibold text-foreground">{team.rank}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-foreground">{team.name}</p>
                          <p className="text-xs text-muted-foreground">{team.university}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <CheckCircle2 className="h-5 w-5 text-success mx-auto" />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <CheckCircle2 className="h-5 w-5 text-success mx-auto" />
                      </td>
                      <td className="px-6 py-4 text-center">
                        {team.solved >= 3 ? <CheckCircle2 className="h-5 w-5 text-success mx-auto" /> : "-"}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {team.solved >= 4 ? <CheckCircle2 className="h-5 w-5 text-success mx-auto" /> : "-"}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {team.solved >= 5 ? <CheckCircle2 className="h-5 w-5 text-success mx-auto" /> : "-"}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="font-semibold text-foreground">{team.solved}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="text-muted-foreground">{team.penalty}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        {/* Pestaña: Configuración (solo profesor) */}
        {role === "professor" && (
          <TabsContent value="config" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Configuración del concurso</h3>
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="contest-name">Nombre del concurso</Label>
                  <Input id="contest-name" defaultValue={contest.name} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contest-desc">Descripción</Label>
                  <Textarea id="contest-desc" defaultValue={contest.description} rows={3} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="start-date">Fecha y hora de inicio</Label>
                    <Input id="start-date" type="datetime-local" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="end-date">Fecha y hora de fin</Label>
                    <Input id="end-date" type="datetime-local" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Modalidad</Label>
                  <Select defaultValue="team">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="individual">Individual</SelectItem>
                      <SelectItem value="team">Equipos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label>Lenguajes permitidos</Label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="lang-python" defaultChecked className="rounded" />
                      <label htmlFor="lang-python" className="text-sm text-foreground">
                        Python
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="lang-cpp" defaultChecked className="rounded" />
                      <label htmlFor="lang-cpp" className="text-sm text-foreground">
                        C++
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="lang-csharp" defaultChecked className="rounded" />
                      <label htmlFor="lang-csharp" className="text-sm text-foreground">
                        C#
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Reglas del Asistente IA</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="ai-enabled">Permitir asistente IA oficial durante el concurso</Label>
                    <p className="text-sm text-muted-foreground">
                      Los estudiantes podrán usar el asistente con las restricciones configuradas
                    </p>
                  </div>
                  <Switch id="ai-enabled" defaultChecked />
                </div>

                <div className="space-y-2">
                  <Label>Nivel de restricción del asistente</Label>
                  <Select defaultValue="medium">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Bajo - Explicaciones detalladas</SelectItem>
                      <SelectItem value="medium">Medio - Solo pistas conceptuales</SelectItem>
                      <SelectItem value="high">Alto - Mínima ayuda</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label>Funcionalidades permitidas</Label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="hints" defaultChecked className="rounded" />
                      <label htmlFor="hints" className="text-sm text-foreground">
                        Solo pistas conceptuales
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="debug-help" defaultChecked className="rounded" />
                      <label htmlFor="debug-help" className="text-sm text-foreground">
                        Permitir ayuda en debugging (sin mostrar solución)
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="block-code" defaultChecked className="rounded" />
                      <label htmlFor="block-code" className="text-sm text-foreground">
                        Bloquear cualquier sugerencia de código literal
                      </label>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-900">
                    <strong>Nota:</strong> Todas las interacciones con el asistente IA son registradas y podrás
                    revisarlas en las estadísticas del concurso.
                  </p>
                </div>
              </div>
            </Card>

            <div className="flex justify-end gap-3">
              <Button variant="outline">Cancelar</Button>
              <Button>Guardar cambios</Button>
            </div>
          </TabsContent>
        )}
      </Tabs>
    </div>
  )
}
