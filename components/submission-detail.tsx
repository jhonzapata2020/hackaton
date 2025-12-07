"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, CheckCircle2, XCircle, Clock, AlertCircle, Bot, Check, X, Minus, Users } from "lucide-react"
import { SubmissionPipeline } from "@/components/submission-pipeline"

interface SubmissionDetailProps {
  submissionId: number
  onBack: () => void
  isProfessorView?: boolean
}

// Datos de ejemplo según el ID
const submissionData: Record<number, any> = {
  1234: {
    id: 1234,
    problem: "A - Suma de números",
    language: "C++17",
    date: "2024-01-15 14:32:15",
    status: "accepted",
    statusLabel: "Accepted",
    statusIcon: CheckCircle2,
    statusColor: "success",
    time: "0.12s",
    memory: "2.4 MB",
    testCases: [
      { id: 1, result: "ok", time: "0.03s", note: "" },
      { id: 2, result: "ok", time: "0.04s", note: "" },
      { id: 3, result: "ok", time: "0.05s", note: "" },
    ],
    pipelineSteps: ["received", "compiling", "testing", "completed"],
    currentStep: "completed",
  },
  2001: {
    id: 2001,
    problem: "A - Suma de números",
    language: "C++17",
    date: "2024-01-15 14:32:15",
    contest: "Hackatón Piloto 2026",
    team: "Los Recursivos",
    student: "María Castro",
    status: "accepted",
    statusLabel: "Accepted",
    statusIcon: CheckCircle2,
    statusColor: "success",
    time: "0.12s",
    memory: "2.4 MB",
    testCases: [
      { id: 1, result: "ok", time: "0.03s", note: "" },
      { id: 2, result: "ok", time: "0.04s", note: "" },
      { id: 3, result: "ok", time: "0.05s", note: "" },
    ],
    pipelineSteps: ["received", "compiling", "testing", "completed"],
    currentStep: "completed",
  },
  2002: {
    id: 2002,
    problem: "B - Caminos en el grafo",
    language: "Python 3",
    date: "2024-01-15 14:35:42",
    contest: "Hackatón Piloto 2026",
    team: "Code Masters",
    student: "Luis Pérez",
    status: "wrong-answer",
    statusLabel: "Wrong Answer",
    statusIcon: XCircle,
    statusColor: "destructive",
    time: "0.45s",
    memory: "8.2 MB",
    testCases: [
      { id: 1, result: "ok", time: "0.18s", note: "" },
      { id: 2, result: "fail", time: "0.27s", note: "Output diferente" },
    ],
    pipelineSteps: ["received", "compiling", "testing", "completed"],
    currentStep: "completed",
  },
  1235: {
    id: 1235,
    problem: "B - Caminos en el grafo",
    language: "Python 3",
    date: "2024-01-15 14:45:22",
    status: "evaluating",
    statusLabel: "Evaluando...",
    statusIcon: Clock,
    statusColor: "warning",
    time: "-",
    memory: "-",
    testCases: [
      { id: 1, result: "ok", time: "0.18s", note: "" },
      { id: 2, result: "ok", time: "0.22s", note: "" },
    ],
    pipelineSteps: ["received", "compiling", "testing", "completed"],
    currentStep: "testing",
    inProgress: true,
  },
  1236: {
    id: 1236,
    problem: "B - Caminos en el grafo",
    language: "C++17",
    date: "2024-01-15 15:10:08",
    status: "compile-error",
    statusLabel: "Compile Error",
    statusIcon: AlertCircle,
    statusColor: "destructive",
    time: "-",
    memory: "-",
    testCases: [],
    compileError: `error: 'vectr' was not declared in this scope
   15 |     vectr<int> v(n);
      |     ^~~~~
      |     vector
error: expected ';' before 'v'
   15 |     vectr<int> v(n);
      |                ^
      |                ;
2 errores de compilación`,
    pipelineSteps: ["received", "compiling", "testing", "completed"],
    currentStep: "compiling",
    errorStep: "compiling",
  },
  1237: {
    id: 1237,
    problem: "C - Subcadenas",
    language: "Java 11",
    date: "2024-01-15 15:18:42",
    status: "wrong-answer",
    statusLabel: "Wrong Answer",
    statusIcon: XCircle,
    statusColor: "destructive",
    time: "1.24s",
    memory: "45.2 MB",
    testCases: [
      { id: 1, result: "ok", time: "0.18s", note: "" },
      { id: 2, result: "ok", time: "0.24s", note: "" },
      { id: 3, result: "fail", time: "0.42s", note: "Output diferente" },
      { id: 4, result: "fail", time: "0.40s", note: "Output diferente" },
    ],
    pipelineSteps: ["received", "compiling", "testing", "completed"],
    currentStep: "completed",
  },
  1238: {
    id: 1238,
    problem: "C - Subcadenas",
    language: "Java 11",
    date: "2024-01-15 15:30:55",
    status: "time-limit",
    statusLabel: "Time Limit Exceeded",
    statusIcon: Clock,
    statusColor: "warning",
    time: "> 3.00s",
    memory: "48.1 MB",
    testCases: [
      { id: 1, result: "ok", time: "0.22s", note: "" },
      { id: 2, result: "ok", time: "0.28s", note: "" },
      { id: 3, result: "tle", time: "> 3.00s", note: "Tiempo límite excedido" },
      { id: 4, result: "skip", time: "-", note: "No ejecutado" },
    ],
    pipelineSteps: ["received", "compiling", "testing", "completed"],
    currentStep: "completed",
  },
  1239: {
    id: 1239,
    problem: "A - Suma de números",
    language: "Python 3",
    date: "2024-01-15 15:45:12",
    status: "runtime-error",
    statusLabel: "Runtime Error",
    statusIcon: XCircle,
    statusColor: "destructive",
    time: "0.08s",
    memory: "3.1 MB",
    testCases: [
      { id: 1, result: "ok", time: "0.02s", note: "" },
      { id: 2, result: "runtime-error", time: "0.03s", note: "IndexError: list index out of range" },
      { id: 3, result: "skip", time: "-", note: "No ejecutado" },
    ],
    pipelineSteps: ["received", "compiling", "testing", "completed"],
    currentStep: "completed",
    runtimeErrorMessage:
      "Tu programa se detuvo con un error durante la ejecución. Revisa los accesos a arrays, divisiones por cero, o llamadas a funciones con parámetros inválidos.",
  },
}

export function SubmissionDetail({ submissionId, onBack, isProfessorView = false }: SubmissionDetailProps) {
  const data = submissionData[submissionId] || submissionData[1234]
  const StatusIcon = data.statusIcon

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header con botón de regreso */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          {isProfessorView ? "Volver a envíos de estudiantes" : "Volver a mis envíos"}
        </Button>
      </div>

      {isProfessorView && data.team && (
        <Card className="p-4 bg-primary/5 border-primary/20">
          <div className="flex items-center gap-3">
            <Users className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Inspeccionando envío de: <span className="text-primary">{data.student}</span>
              </p>
              <p className="text-xs text-muted-foreground">
                Equipo: {data.team} | Concurso: {data.contest}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Resumen general del envío */}
      <Card className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-4 flex-1">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-foreground">Envío #{data.id}</h1>
                <Badge
                  variant="outline"
                  className={`gap-2 px-3 py-1 text-base ${
                    data.statusColor === "success"
                      ? "bg-success/10 text-success"
                      : data.statusColor === "warning"
                        ? "bg-warning/10 text-warning"
                        : "bg-destructive/10 text-destructive"
                  }`}
                >
                  <StatusIcon className={`h-5 w-5 ${data.inProgress ? "animate-spin" : ""}`} />
                  {data.statusLabel}
                </Badge>
              </div>
              <p className="mt-2 text-muted-foreground">{data.problem}</p>
            </div>

            <div className="grid grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Lenguaje</p>
                <p className="text-sm font-medium text-foreground">{data.language}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Fecha y hora</p>
                <p className="text-sm font-medium text-foreground">{data.date}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tiempo de ejecución</p>
                <p className="text-sm font-mono font-medium text-foreground">{data.time}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Memoria utilizada</p>
                <p className="text-sm font-mono font-medium text-foreground">{data.memory}</p>
              </div>
            </div>
          </div>

          {/* Mensaje según estado */}
          <div className="ml-6">
            {data.status === "accepted" && (
              <div className="rounded-lg bg-success/10 p-4 max-w-xs">
                <p className="text-sm font-medium text-success">
                  {isProfessorView
                    ? "La solución pasó todos los casos de prueba."
                    : "¡Tu solución pasó todos los casos de prueba!"}
                </p>
              </div>
            )}
            {data.status === "wrong-answer" && (
              <div className="rounded-lg bg-destructive/10 p-4 max-w-xs">
                <p className="text-sm font-medium text-destructive">
                  {isProfessorView
                    ? "El programa compila, pero la salida no coincide con la esperada en algunos casos."
                    : "Tu programa compila, pero la salida no coincide con la esperada en algunos casos."}
                </p>
              </div>
            )}
            {data.status === "compile-error" && (
              <div className="rounded-lg bg-destructive/10 p-4 max-w-xs">
                <p className="text-sm font-medium text-destructive">
                  {isProfessorView
                    ? "Hubo errores al compilar el código."
                    : "Hubo errores al compilar tu código. Revisa los mensajes del compilador abajo."}
                </p>
              </div>
            )}
            {data.status === "time-limit" && (
              <div className="rounded-lg bg-warning/10 p-4 max-w-xs">
                <p className="text-sm font-medium text-warning">
                  {isProfessorView
                    ? "La solución tarda demasiado en algunos casos."
                    : "Tu solución tarda demasiado en algunos casos. Revisa la complejidad de tu algoritmo."}
                </p>
              </div>
            )}
            {data.status === "evaluating" && (
              <div className="rounded-lg bg-warning/10 p-4 max-w-xs">
                <p className="text-sm font-medium text-warning">
                  {isProfessorView
                    ? "El envío está siendo evaluado."
                    : "Tu envío está siendo evaluado. Los resultados se actualizarán automáticamente."}
                </p>
              </div>
            )}
            {data.status === "runtime-error" && (
              <div className="rounded-lg bg-destructive/10 p-4 max-w-xs">
                <p className="text-sm font-medium text-destructive">
                  {isProfessorView
                    ? "El programa se detuvo con un error durante la ejecución."
                    : data.runtimeErrorMessage}
                </p>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Pipeline de evaluación */}
      <SubmissionPipeline currentStep={data.currentStep} errorStep={data.errorStep} status={data.status} />

      {/* Errores de compilación si aplica */}
      {data.compileError && (
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Errores de compilación</h2>
          <div className="rounded-lg bg-muted p-4 font-mono text-sm text-foreground whitespace-pre-wrap border border-destructive/30">
            {data.compileError}
          </div>
          {!isProfessorView && (
            <p className="mt-4 text-sm text-muted-foreground">
              Revisa los errores de sintaxis en tu código y asegúrate de que todos los identificadores estén
              correctamente escritos.
            </p>
          )}
        </Card>
      )}

      {/* Resultados por caso de prueba */}
      {data.testCases.length > 0 && (
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Resultados por caso de prueba</h2>
          {data.inProgress && (
            <div className="mb-4 rounded-lg bg-warning/10 p-3 border border-warning/30">
              <p className="text-sm text-warning">Evaluación en progreso. Mostrando casos completados hasta ahora...</p>
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Caso de prueba</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Resultado</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Tiempo</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Notas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {data.testCases.map((testCase: any) => (
                  <tr key={testCase.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 text-sm text-foreground">Caso #{testCase.id}</td>
                    <td className="px-4 py-3">
                      {testCase.result === "ok" && (
                        <Badge variant="outline" className="gap-1.5 bg-success/10 text-success">
                          <Check className="h-3.5 w-3.5" />
                          OK
                        </Badge>
                      )}
                      {testCase.result === "fail" && (
                        <Badge variant="outline" className="gap-1.5 bg-destructive/10 text-destructive">
                          <X className="h-3.5 w-3.5" />
                          Fallo
                        </Badge>
                      )}
                      {testCase.result === "tle" && (
                        <Badge variant="outline" className="gap-1.5 bg-warning/10 text-warning">
                          <Clock className="h-3.5 w-3.5" />
                          TLE
                        </Badge>
                      )}
                      {testCase.result === "runtime-error" && (
                        <Badge variant="outline" className="gap-1.5 bg-destructive/10 text-destructive">
                          <AlertCircle className="h-3.5 w-3.5" />
                          Runtime Error
                        </Badge>
                      )}
                      {testCase.result === "skip" && (
                        <Badge variant="outline" className="gap-1.5 bg-muted text-muted-foreground">
                          <Minus className="h-3.5 w-3.5" />
                          No ejecutado
                        </Badge>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm font-mono text-muted-foreground">{testCase.time}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{testCase.note || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Por seguridad, no se muestran los inputs y outputs de los casos de prueba ocultos.
          </p>
        </Card>
      )}

      {/* Botón para pedir ayuda al asistente IA - solo para estudiantes */}
      {!isProfessorView && data.status !== "accepted" && data.status !== "evaluating" && (
        <Card className="border-primary/30 bg-primary/5 p-4">
          <div className="flex items-start gap-3">
            <Bot className="mt-0.5 h-5 w-5 text-primary flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">¿Necesitas ayuda con este problema?</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Puedes preguntarle al asistente IA oficial por pistas sobre tu enfoque. Recuerda que no te dará la
                solución completa, pero te ayudará a identificar problemas en tu lógica.
              </p>
              <Button
                variant="outline"
                className="mt-3 gap-2 border-primary text-primary hover:bg-primary/10 bg-transparent"
              >
                <Bot className="h-4 w-4" />
                Preguntar al asistente IA
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
