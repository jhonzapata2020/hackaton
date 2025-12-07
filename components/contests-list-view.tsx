"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Search, Plus, Trophy, Users, User, Calendar, Clock } from "lucide-react"

interface Contest {
  id: string
  name: string
  mode: "individual" | "team"
  organizer: string
  status: "upcoming" | "active" | "finished"
  startDate: string
  endDate: string
  duration: string
  enrolled: boolean
  teamName?: string
}

const mockContests: Contest[] = [
  {
    id: "1",
    name: "Hackatón Primavera 2025",
    mode: "team",
    organizer: "Universidad XYZ",
    status: "upcoming",
    startDate: "2025-03-15",
    endDate: "2025-03-15",
    duration: "4 horas",
    enrolled: true,
    teamName: "Los Recursivos",
  },
  {
    id: "2",
    name: "Competencia de Algoritmos",
    mode: "individual",
    organizer: "Prof. García",
    status: "active",
    startDate: "2025-02-10",
    endDate: "2025-02-10",
    duration: "3 horas",
    enrolled: true,
  },
  {
    id: "3",
    name: "Hackatón Interuniversitaria",
    mode: "team",
    organizer: "Red de Universidades",
    status: "upcoming",
    startDate: "2025-04-20",
    endDate: "2025-04-21",
    duration: "2 días",
    enrolled: false,
  },
  {
    id: "4",
    name: "Práctica Semanal #8",
    mode: "individual",
    organizer: "Dra. Martínez",
    status: "finished",
    startDate: "2025-01-28",
    endDate: "2025-01-28",
    duration: "2 horas",
    enrolled: true,
  },
]

interface ContestsListViewProps {
  role: "student" | "professor"
}

export function ContestsListView({ role }: ContestsListViewProps) {
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [modeFilter, setModeFilter] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredContests = mockContests.filter((contest) => {
    const matchesStatus = statusFilter === "all" || contest.status === statusFilter
    const matchesMode = modeFilter === "all" || contest.mode === modeFilter
    const matchesSearch = contest.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesMode && matchesSearch
  })

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Trophy className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Concursos</h1>
              <p className="text-muted-foreground">Hackatones y competencias disponibles en la plataforma</p>
            </div>
          </div>
          {role === "professor" && (
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Crear concurso
            </Button>
          )}
        </div>
      </div>

      {/* Filtros y búsqueda */}
      <Card className="p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Búsqueda */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar concursos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Filtro por estado */}
          <div className="flex gap-2">
            <Button
              variant={statusFilter === "all" ? "default" : "outline"}
              onClick={() => setStatusFilter("all")}
              size="sm"
            >
              Todos
            </Button>
            <Button
              variant={statusFilter === "upcoming" ? "default" : "outline"}
              onClick={() => setStatusFilter("upcoming")}
              size="sm"
            >
              Próximos
            </Button>
            <Button
              variant={statusFilter === "active" ? "default" : "outline"}
              onClick={() => setStatusFilter("active")}
              size="sm"
            >
              En curso
            </Button>
            <Button
              variant={statusFilter === "finished" ? "default" : "outline"}
              onClick={() => setStatusFilter("finished")}
              size="sm"
            >
              Finalizados
            </Button>
          </div>

          {/* Filtro por tipo */}
          <div className="flex gap-2">
            <Button
              variant={modeFilter === "all" ? "default" : "outline"}
              onClick={() => setModeFilter("all")}
              size="sm"
            >
              Todos
            </Button>
            <Button
              variant={modeFilter === "individual" ? "default" : "outline"}
              onClick={() => setModeFilter("individual")}
              size="sm"
              className="gap-2"
            >
              <User className="h-4 w-4" />
              Individual
            </Button>
            <Button
              variant={modeFilter === "team" ? "default" : "outline"}
              onClick={() => setModeFilter("team")}
              size="sm"
              className="gap-2"
            >
              <Users className="h-4 w-4" />
              Equipos
            </Button>
          </div>
        </div>
      </Card>

      {/* Tabla de concursos */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Nombre del concurso</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Modo</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Organizador</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Estado</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Fecha</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredContests.map((contest) => (
                <tr key={contest.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">{contest.name}</span>
                        {role === "student" && contest.enrolled && (
                          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                            Inscrito
                          </Badge>
                        )}
                      </div>
                      {contest.teamName && (
                        <span className="text-sm text-muted-foreground">Equipo: {contest.teamName}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {contest.mode === "team" ? (
                        <>
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm text-foreground">Equipos</span>
                        </>
                      ) : (
                        <>
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm text-foreground">Individual</span>
                        </>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-foreground">{contest.organizer}</span>
                  </td>
                  <td className="px-6 py-4">
                    {contest.status === "upcoming" && (
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        Próximo
                      </Badge>
                    )}
                    {contest.status === "active" && (
                      <Badge className="bg-success text-success-foreground">En curso</Badge>
                    )}
                    {contest.status === "finished" && (
                      <Badge variant="outline" className="bg-muted text-muted-foreground border-border">
                        Finalizado
                      </Badge>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-sm text-foreground">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        {contest.startDate}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        {contest.duration}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {role === "student" ? (
                      <>
                        {contest.status === "upcoming" && !contest.enrolled && (
                          <Button size="sm" variant="outline">
                            {contest.mode === "team" ? "Unirse con mi equipo" : "Registrarme"}
                          </Button>
                        )}
                        {contest.status === "active" && contest.enrolled && (
                          <Button size="sm" asChild>
                            <Link href={`/contest`}>Entrar al concurso</Link>
                          </Button>
                        )}
                        {contest.status === "finished" && (
                          <Button size="sm" variant="outline" asChild>
                            <Link href={`/contests/${contest.id}`}>Ver resultados</Link>
                          </Button>
                        )}
                        {(contest.status === "upcoming" && contest.enrolled) ||
                          (contest.status === "active" && !contest.enrolled && (
                            <Button size="sm" variant="outline" asChild>
                              <Link href={`/contests/${contest.id}`}>Ver detalles</Link>
                            </Button>
                          ))}
                      </>
                    ) : (
                      <div className="flex gap-2 justify-end">
                        <Button size="sm" variant="outline" asChild>
                          <Link href={`/contests/${contest.id}`}>Administrar</Link>
                        </Button>
                        <Button size="sm" variant="ghost">
                          Ver estadísticas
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

      {filteredContests.length === 0 && (
        <div className="text-center py-12">
          <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No se encontraron concursos</p>
        </div>
      )}
    </div>
  )
}
