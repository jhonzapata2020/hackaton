"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Eye, CheckCircle2, XCircle, Clock, AlertCircle, Loader2 } from "lucide-react"

interface SubmissionsTableProps {
  onViewDetails: (id: number) => void
}

// Datos de ejemplo de envíos
const submissions = [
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
  {
    id: 1238,
    date: "2024-01-15 15:30:55",
    problem: "C - Subcadenas",
    language: "Java 11",
    status: "time-limit",
    time: "> 3.00s",
    memory: "48.1 MB",
  },
  {
    id: 1239,
    date: "2024-01-15 15:45:12",
    problem: "A - Suma de números",
    language: "Python 3",
    status: "runtime-error",
    time: "0.08s",
    memory: "3.1 MB",
  },
  {
    id: 1240,
    date: "2024-01-15 16:02:33",
    problem: "D - Optimización",
    language: "C++17",
    status: "queued",
    time: "-",
    memory: "-",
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

export function SubmissionsTable({ onViewDetails }: SubmissionsTableProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Mis envíos</h1>
        <p className="mt-2 text-muted-foreground">
          Revisa el estado de todos tus envíos y su evaluación en tiempo real
        </p>
      </div>

      {/* Filtros */}
      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">Problema:</span>
            <Select defaultValue="all">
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
            <Select defaultValue="all">
              <SelectTrigger className="w-[200px]">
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

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">Lenguaje:</span>
            <Select defaultValue="all">
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="cpp">C++17</SelectItem>
                <SelectItem value="python">Python 3</SelectItem>
                <SelectItem value="java">Java 11</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Info box para envíos en evaluación */}
      <Card className="border-warning/50 bg-warning/5 p-4">
        <div className="flex items-start gap-3">
          <Loader2 className="mt-0.5 h-5 w-5 animate-spin text-warning" />
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">Envíos en evaluación</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Tienes 2 envíos siendo compilados y ejecutados contra los casos de prueba. Esto puede tardar unos
              segundos.
            </p>
          </div>
        </div>
      </Card>

      {/* Tabla de envíos */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">#</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Fecha / Hora</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Problema</th>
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
                    <td className="px-4 py-3 text-sm font-medium text-foreground">{submission.problem}</td>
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
                        onClick={() => onViewDetails(submission.id)}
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
    </div>
  )
}
