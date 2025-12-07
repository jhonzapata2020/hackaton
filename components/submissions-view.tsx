"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SubmissionDetail } from "@/components/submission-detail"
import { Send, Eye, CheckCircle2, XCircle, Clock, AlertCircle, Loader2, Search, Users } from "lucide-react"

interface SubmissionsViewProps {
  role: "student" | "professor"
}

// Datos de ejemplo - envíos de estudiante
const studentSubmissions = [
  {
    id: 1234,
    date: "2024-01-15 14:32:15",
    problem: "A - Suma de números",
    language: "C++17",
    status: "accepted",
    time: "0.12s",
    memory: "2.4 MB",
  },
  {
    id: 1235,
    date: "2024-01-15 14:45:22",
    problem: "B - Caminos en el grafo",
    language: "Python 3",
    status: "evaluating",
    time: "-",
    memory: "-",
  },
  {
    id: 1236,
    date: "2024-01-15 15:10:08",
    problem: "B - Caminos en el grafo",
    language: "C++17",
    status: "compile-error",
    time: "-",
    memory: "-",
  },
  {
    id: 1237,
    date: "2024-01-15 15:18:42",
    problem: "C - Subcadenas",
    language: "Java 11",
    status: "wrong-answer",
    time: "1.24s",
    memory: "45.2 MB",
  },
]

// Datos de ejemplo - envíos de todos los estudiantes (para profesor)
const allSubmissions = [
  {
    id: 2001,
    date: "2024-01-15 14:32:15",
    contest: "Hackatón Piloto 2026",
    problem: "A - Suma de números",
    team: "Los Recursivos",
    student: "María Castro",
    language: "C++17",
    status: "accepted",
    time: "0.12s",
    memory: "2.4 MB",
  },
  {
    id: 2002,
    date: "2024-01-15 14:35:42",
    contest: "Hackatón Piloto 2026",
    problem: "B - Caminos en el grafo",
    team: "Code Masters",
    student: "Luis Pérez",
    language: "Python 3",
    status: "wrong-answer",
    time: "0.45s",
    memory: "8.2 MB",
  },
  {
    id: 2003,
    date: "2024-01-15 14:40:18",
    contest: "Hackatón Piloto 2026",
    problem: "A - Suma de números",
    team: "Binary Brains",
    student: "Ana García",
    language: "C++17",
    status: "accepted",
    time: "0.08s",
    memory: "2.1 MB",
  },
  {
    id: 2004,
    date: "2024-01-15 14:42:55",
    contest: "Hackatón Piloto 2026",
    problem: "C - Subcadenas",
    team: "Stack Overflow",
    student: "Pedro Sánchez",
    language: "Java 11",
    status: "time-limit",
    time: "> 3.00s",
    memory: "52.3 MB",
  },
  {
    id: 2005,
    date: "2024-01-15 14:48:30",
    contest: "Hackatón Piloto 2026",
    problem: "B - Caminos en el grafo",
    team: "Los Recursivos",
    student: "Carlos Ruiz",
    language: "C++17",
    status: "accepted",
    time: "0.23s",
    memory: "4.5 MB",
  },
  {
    id: 2006,
    date: "2024-01-15 14:52:11",
    contest: "Hackatón Piloto 2026",
    problem: "D - Optimización",
    team: "Code Masters",
    student: "Elena Díaz",
    language: "Python 3",
    status: "runtime-error",
    time: "0.02s",
    memory: "3.8 MB",
  },
]

const statusConfig = {
  accepted: {
    label: "Accepted",
    icon: CheckCircle2,
    className: "bg-success/10 text-success hover:bg-success/20",
  },
  "wrong-answer": {
    label: "Wrong Answer",
    icon: XCircle,
    className: "bg-destructive/10 text-destructive hover:bg-destructive/20",
  },
  "compile-error": {
    label: "Compile Error",
    icon: AlertCircle,
    className: "bg-destructive/10 text-destructive hover:bg-destructive/20",
  },
  "time-limit": {
    label: "Time Limit Exceeded",
    icon: Clock,
    className: "bg-warning/10 text-warning hover:bg-warning/20",
  },
  "runtime-error": {
    label: "Runtime Error",
    icon: XCircle,
    className: "bg-destructive/10 text-destructive hover:bg-destructive/20",
  },
  evaluating: {
    label: "Evaluando...",
    icon: Loader2,
    className: "bg-warning/10 text-warning hover:bg-warning/20",
  },
  queued: {
    label: "En cola",
    icon: Clock,
    className: "bg-muted text-muted-foreground hover:bg-muted/80",
  },
}

export function SubmissionsView({ role }: SubmissionsViewProps) {
  const [selectedSubmission, setSelectedSubmission] = useState<number | null>(null)
  const [contestFilter, setContestFilter] = useState("all")
  const [problemFilter, setProblemFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [teamFilter, setTeamFilter] = useState("all")

  if (selectedSubmission) {
    return (
      <SubmissionDetail
        submissionId={selectedSubmission}
        onBack={() => setSelectedSubmission(null)}
        isProfessorView={role === "professor"}
      />
    )
  }

  const submissions = role === "student" ? studentSubmissions : allSubmissions

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
          <Send className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            {role === "student" ? "Mis envíos" : "Envíos de estudiantes"}
          </h1>
          <p className="text-muted-foreground">
            {role === "student"
              ? "Revisa el estado de todos tus envíos y su evaluación en tiempo real"
              : "Supervisa y analiza los envíos de todos los estudiantes"}
          </p>
        </div>
      </div>

      {/* Filtros */}
      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-4">
          {role === "professor" && (
            <>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-foreground">Concurso:</span>
                <Select value={contestFilter} onValueChange={setContestFilter}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos los concursos</SelectItem>
                    <SelectItem value="hackaton-2026">Hackatón Piloto 2026</SelectItem>
                    <SelectItem value="regional">Regional 2026</SelectItem>
                    <SelectItem value="practica">Práctica semanal</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-foreground">Equipo:</span>
                <Select value={teamFilter} onValueChange={setTeamFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos los equipos</SelectItem>
                    <SelectItem value="recursivos">Los Recursivos</SelectItem>
                    <SelectItem value="code-masters">Code Masters</SelectItem>
                    <SelectItem value="binary-brains">Binary Brains</SelectItem>
                    <SelectItem value="stack-overflow">Stack Overflow</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </>
          )}

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">Problema:</span>
            <Select value={problemFilter} onValueChange={setProblemFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los problemas</SelectItem>
                <SelectItem value="a">A - Suma de números</SelectItem>
                <SelectItem value="b">B - Caminos en el grafo</SelectItem>
                <SelectItem value="c">C - Subcadenas</SelectItem>
                <SelectItem value="d">D - Optimización</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">Estado:</span>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="accepted">Accepted</SelectItem>
                <SelectItem value="wrong-answer">Wrong Answer</SelectItem>
                <SelectItem value="time-limit">Time Limit Exceeded</SelectItem>
                <SelectItem value="compile-error">Compile Error</SelectItem>
                <SelectItem value="runtime-error">Runtime Error</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {role === "professor" && (
            <div className="flex-1">
              <div className="relative max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar estudiante..." className="pl-10" />
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Info box para envíos en evaluación (solo estudiante) */}
      {role === "student" && (
        <Card className="border-warning/50 bg-warning/5 p-4">
          <div className="flex items-start gap-3">
            <Loader2 className="mt-0.5 h-5 w-5 animate-spin text-warning" />
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">Envíos en evaluación</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Tienes 1 envío siendo compilado y ejecutado contra los casos de prueba. Esto puede tardar unos segundos.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Tabla de envíos */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">#</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Fecha / Hora</th>
                {role === "professor" && (
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Concurso</th>
                )}
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Problema</th>
                {role === "professor" && (
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Equipo / Estudiante</th>
                )}
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Lenguaje</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Estado</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Tiempo</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Memoria</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Detalles</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {submissions.map((submission) => {
                const config = statusConfig[submission.status as keyof typeof statusConfig]
                const Icon = config.icon
                return (
                  <tr key={submission.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 text-sm font-mono text-muted-foreground">{submission.id}</td>
                    <td className="px-4 py-3 text-sm text-foreground">{submission.date}</td>
                    {role === "professor" && "contest" in submission && (
                      <td className="px-4 py-3 text-sm text-foreground">{submission.contest}</td>
                    )}
                    <td className="px-4 py-3 text-sm font-medium text-foreground">{submission.problem}</td>
                    {role === "professor" && "team" in submission && (
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-sm font-medium text-foreground">{submission.team}</p>
                            <p className="text-xs text-muted-foreground">{submission.student}</p>
                          </div>
                        </div>
                      </td>
                    )}
                    <td className="px-4 py-3 text-sm text-muted-foreground">{submission.language}</td>
                    <td className="px-4 py-3">
                      <Badge variant="outline" className={`gap-1.5 ${config.className}`}>
                        <Icon className={`h-3.5 w-3.5 ${submission.status === "evaluating" ? "animate-spin" : ""}`} />
                        {config.label}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm font-mono text-muted-foreground">{submission.time}</td>
                    <td className="px-4 py-3 text-sm font-mono text-muted-foreground">{submission.memory}</td>
                    <td className="px-4 py-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedSubmission(submission.id)}
                        className="gap-2 text-primary hover:text-primary"
                      >
                        <Eye className="h-4 w-4" />
                        Ver
                      </Button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {submissions.length === 0 && (
        <div className="text-center py-12">
          <Send className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">
            {role === "student" ? "Aún no has realizado ningún envío" : "No se encontraron envíos con estos filtros"}
          </p>
        </div>
      )}
    </div>
  )
}
