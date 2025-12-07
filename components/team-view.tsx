"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Users, Trophy, Copy, UserPlus, Search, Eye, CheckCircle2, Send, Bot, BarChart3, Crown } from "lucide-react"

interface TeamViewProps {
  role: "student" | "professor"
}

// Datos para vista de estudiante
const myTeam = {
  name: "Los Recursivos",
  code: "TEAM-REC-2026",
  rank: 12,
  solved: 3,
  members: [
    { name: "María Castro", role: "Líder", avatar: "MC", submissions: 15, solved: 3 },
    { name: "Carlos Ruiz", role: "Miembro", avatar: "CR", submissions: 12, solved: 2 },
    { name: "Elena Díaz", role: "Miembro", avatar: "ED", submissions: 8, solved: 2 },
    { name: "Juan López", role: "Miembro", avatar: "JL", submissions: 5, solved: 1 },
  ],
  progress: [
    { problem: "A - Suma de números", status: "solved", solvedBy: "María Castro" },
    { problem: "B - Caminos en el grafo", status: "solved", solvedBy: "Carlos Ruiz" },
    { problem: "C - Subcadenas", status: "solved", solvedBy: "Elena Díaz" },
    { problem: "D - Optimización", status: "attempted", solvedBy: null },
    { problem: "E - Grafos avanzados", status: "not-attempted", solvedBy: null },
  ],
}

// Datos para vista de profesor
const allTeams = [
  {
    id: 1,
    name: "Code Masters",
    members: 3,
    university: "Universidad XYZ",
    solved: 5,
    rank: 1,
    submissions: 28,
    aiInteractions: 45,
  },
  {
    id: 2,
    name: "Los Recursivos",
    members: 4,
    university: "Universidad XYZ",
    solved: 4,
    rank: 2,
    submissions: 35,
    aiInteractions: 62,
  },
  {
    id: 3,
    name: "Binary Brains",
    members: 3,
    university: "Universidad ABC",
    solved: 4,
    rank: 3,
    submissions: 22,
    aiInteractions: 38,
  },
  {
    id: 4,
    name: "Stack Overflow",
    members: 3,
    university: "Universidad XYZ",
    solved: 3,
    rank: 4,
    submissions: 18,
    aiInteractions: 25,
  },
  {
    id: 5,
    name: "Algorithm Avengers",
    members: 3,
    university: "Universidad DEF",
    solved: 3,
    rank: 5,
    submissions: 15,
    aiInteractions: 30,
  },
  {
    id: 6,
    name: "Null Pointers",
    members: 2,
    university: "Universidad ABC",
    solved: 2,
    rank: 6,
    submissions: 12,
    aiInteractions: 20,
  },
]

export function TeamView({ role }: TeamViewProps) {
  const [selectedTeam, setSelectedTeam] = useState<number | null>(null)
  const [contestFilter, setContestFilter] = useState("hackaton-2026")

  if (role === "professor") {
    // Vista detallada de un equipo
    if (selectedTeam !== null) {
      const team = allTeams.find((t) => t.id === selectedTeam)
      if (!team) return null

      return (
        <div className="container max-w-6xl mx-auto p-6 space-y-6">
          <Button variant="ghost" onClick={() => setSelectedTeam(null)} className="gap-2 mb-4">
            <Users className="h-4 w-4" />
            Volver a la lista de equipos
          </Button>

          {/* Header del equipo */}
          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary">
                  <Users className="h-8 w-8 text-primary-foreground" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-bold text-foreground">{team.name}</h1>
                    {team.rank === 1 && <Crown className="h-5 w-5 text-warning" />}
                  </div>
                  <p className="text-muted-foreground">{team.university}</p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="outline" className="border-primary text-primary">
                      <Trophy className="h-3 w-3 mr-1" />
                      Posición #{team.rank}
                    </Badge>
                    <Badge variant="secondary">{team.solved} problemas resueltos</Badge>
                    <Badge variant="secondary">{team.members} miembros</Badge>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Estadísticas del equipo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <Send className="h-6 w-6 text-primary" />
                <h3 className="font-semibold text-foreground">Envíos totales</h3>
              </div>
              <p className="text-3xl font-bold text-foreground">{team.submissions}</p>
              <p className="text-sm text-muted-foreground mt-1">En este concurso</p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle2 className="h-6 w-6 text-success" />
                <h3 className="font-semibold text-foreground">Tasa de aceptación</h3>
              </div>
              <p className="text-3xl font-bold text-foreground">
                {Math.round((team.solved / team.submissions) * 100)}%
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {team.solved} de {team.submissions} envíos aceptados
              </p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <Bot className="h-6 w-6 text-primary" />
                <h3 className="font-semibold text-foreground">Uso del Asistente IA</h3>
              </div>
              <p className="text-3xl font-bold text-foreground">{team.aiInteractions}</p>
              <p className="text-sm text-muted-foreground mt-1">Interacciones totales</p>
            </Card>
          </div>

          {/* Miembros del equipo */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Miembros del equipo</h3>
            <div className="space-y-4">
              {myTeam.members.map((member, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary text-primary-foreground">{member.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-foreground">{member.name}</p>
                      <p className="text-sm text-muted-foreground">{member.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-sm font-medium text-foreground">{member.submissions}</p>
                      <p className="text-xs text-muted-foreground">Envíos</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-success">{member.solved}</p>
                      <p className="text-xs text-muted-foreground">Resueltos</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )
    }

    // Lista de todos los equipos (vista profesor)
    return (
      <div className="container max-w-7xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Equipos</h1>
            <p className="text-muted-foreground">Gestiona y supervisa los equipos participantes en los concursos</p>
          </div>
        </div>

        {/* Filtros */}
        <Card className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-foreground">Concurso:</span>
              <Select value={contestFilter} onValueChange={setContestFilter}>
                <SelectTrigger className="w-[220px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hackaton-2026">Hackatón Piloto 2026</SelectItem>
                  <SelectItem value="regional">Regional 2026</SelectItem>
                  <SelectItem value="practica">Práctica semanal</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1">
              <div className="relative max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar equipo..." className="pl-10" />
              </div>
            </div>
          </div>
        </Card>

        {/* Tabla de equipos */}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border bg-muted/50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Posición</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Nombre del equipo</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Miembros</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Universidad</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Problemas resueltos</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {allTeams.map((team) => (
                  <tr key={team.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {team.rank <= 3 && <Crown className="h-4 w-4 text-warning" />}
                        <span className="font-semibold text-foreground">#{team.rank}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-medium text-foreground">{team.name}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-foreground">{team.members}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-muted-foreground">{team.university}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">{team.solved}</span>
                        <Progress value={(team.solved / 5) * 100} className="w-20 h-2" />
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="outline" size="sm" onClick={() => setSelectedTeam(team.id)} className="gap-2">
                        <Eye className="h-4 w-4" />
                        Ver detalle
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    )
  }

  // Vista de estudiante - Mi equipo
  return (
    <div className="container max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Mi equipo</h1>
        <p className="text-muted-foreground">Gestiona tu equipo y revisa el progreso en el concurso</p>
      </div>

      {/* Información del equipo */}
      <Card className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                <Users className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">{myTeam.name}</h2>
                <p className="text-sm text-muted-foreground">Creado el 15 de enero de 2026</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="border-primary text-primary">
                <Trophy className="h-3 w-3 mr-1" />
                Posición #{myTeam.rank}
              </Badge>
              <Badge variant="secondary">{myTeam.solved} problemas resueltos</Badge>
              <Badge variant="secondary">{myTeam.members.length} miembros</Badge>
            </div>

            <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
              <span className="text-sm font-mono text-foreground">{myTeam.code}</span>
              <Button variant="ghost" size="sm" className="h-7 px-2">
                <Copy className="h-3 w-3" />
              </Button>
              <span className="text-xs text-muted-foreground">Código de invitación</span>
            </div>
          </div>

          <Button>
            <UserPlus className="h-4 w-4 mr-2" />
            Invitar miembro
          </Button>
        </div>
      </Card>

      {/* Miembros del equipo */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Miembros del equipo</h3>
        <div className="space-y-4">
          {myTeam.members.map((member, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center gap-4">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary text-primary-foreground">{member.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-foreground">{member.name}</p>
                    {member.role === "Líder" && <Crown className="h-4 w-4 text-warning" />}
                  </div>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">{member.submissions}</p>
                  <p className="text-xs text-muted-foreground">Envíos</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-success">{member.solved}</p>
                  <p className="text-xs text-muted-foreground">Resueltos</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Progreso del equipo */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Progreso en el concurso</h3>
        </div>
        <div className="space-y-3">
          {myTeam.progress.map((problem, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center gap-3">
                {problem.status === "solved" ? (
                  <CheckCircle2 className="h-5 w-5 text-success" />
                ) : problem.status === "attempted" ? (
                  <Send className="h-5 w-5 text-warning" />
                ) : (
                  <div className="h-5 w-5 rounded-full border-2 border-muted-foreground" />
                )}
                <span className="font-medium text-foreground">{problem.problem}</span>
              </div>
              <div>
                {problem.status === "solved" && (
                  <span className="text-sm text-success">Resuelto por {problem.solvedBy}</span>
                )}
                {problem.status === "attempted" && (
                  <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
                    En progreso
                  </Badge>
                )}
                {problem.status === "not-attempted" && (
                  <span className="text-sm text-muted-foreground">No intentado</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
