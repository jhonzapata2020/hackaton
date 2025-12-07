"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Play, Send, Loader2, Terminal, Clock, CheckCircle2, XCircle, AlertTriangle, ExternalLink } from "lucide-react"
import { toast } from "sonner"
import Link from "next/link"

interface Submission {
  id: string
  timestamp: Date
  language: string
  verdict: "queued" | "accepted" | "wrong_answer" | "time_limit" | "runtime_error" | "compile_error"
  time?: string
  memory?: string
}

export function CodeEditor() {
  const [language, setLanguage] = useState("python")
  const [isRunning, setIsRunning] = useState(false)
  const [output, setOutput] = useState("")

  const [submitState, setSubmitState] = useState<"idle" | "sending" | "evaluating">("idle")
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [hasSubmittedBefore, setHasSubmittedBefore] = useState(false)
  const [submissions, setSubmissions] = useState<Submission[]>([])

  const handleCompile = () => {
    setIsRunning(true)
    setOutput("Ejecutando tu código...\n")
    setTimeout(() => {
      setOutput("Entrada de prueba: 5 6 1 5\nSalida: 2\n✓ Resultado correcto para el ejemplo 1")
      setIsRunning(false)
    }, 2000)
  }

  const handleSubmitClick = () => {
    if (!hasSubmittedBefore) {
      setShowConfirmModal(true)
    } else {
      executeSubmission()
    }
  }

  const executeSubmission = () => {
    setShowConfirmModal(false)
    setHasSubmittedBefore(true)
    setSubmitState("sending")

    const newSubmission: Submission = {
      id: `sub-${Date.now()}`,
      timestamp: new Date(),
      language: language === "python" ? "Python 3" : language === "cpp" ? "C++17" : "C#",
      verdict: "queued",
    }

    setSubmissions((prev) => [newSubmission, ...prev])

    toast.info("Tu envío fue enviado al juez. Evaluando tu solución…", {
      duration: 3000,
    })

    setTimeout(() => {
      setSubmitState("evaluating")

      setTimeout(() => {
        setSubmitState("idle")

        const verdicts: Array<Submission["verdict"]> = ["accepted", "wrong_answer", "time_limit"]
        const randomVerdict = verdicts[Math.floor(Math.random() * verdicts.length)]

        setSubmissions((prev) =>
          prev.map((sub) =>
            sub.id === newSubmission.id
              ? {
                  ...sub,
                  verdict: randomVerdict,
                  time: randomVerdict === "accepted" ? "45ms" : randomVerdict === "time_limit" ? ">1000ms" : "32ms",
                  memory: randomVerdict === "accepted" ? "12.4 MB" : "8.2 MB",
                }
              : sub,
          ),
        )

        if (randomVerdict === "accepted") {
          toast.success("Veredicto: Accepted", {
            description: "Tu solución pasó todos los casos de prueba.",
            action: {
              label: "Ver detalles",
              onClick: () => (window.location.href = "/submissions"),
            },
          })
        } else {
          toast.error(`Veredicto: ${getVerdictLabel(randomVerdict)}`, {
            description: "Tu solución no pasó todos los casos.",
            action: {
              label: "Ver detalles",
              onClick: () => (window.location.href = "/submissions"),
            },
          })
        }
      }, 2000)
    }, 1500)
  }

  const getVerdictLabel = (verdict: Submission["verdict"]) => {
    switch (verdict) {
      case "queued":
        return "En cola"
      case "accepted":
        return "Accepted"
      case "wrong_answer":
        return "Wrong Answer"
      case "time_limit":
        return "Time Limit Exceeded"
      case "runtime_error":
        return "Runtime Error"
      case "compile_error":
        return "Compile Error"
      default:
        return verdict
    }
  }

  const getVerdictBadge = (verdict: Submission["verdict"]) => {
    switch (verdict) {
      case "queued":
        return (
          <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20 gap-1">
            <Clock className="h-3 w-3" />
            En cola
          </Badge>
        )
      case "accepted":
        return (
          <Badge variant="outline" className="bg-success/10 text-success border-success/20 gap-1">
            <CheckCircle2 className="h-3 w-3" />
            Accepted
          </Badge>
        )
      case "wrong_answer":
        return (
          <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20 gap-1">
            <XCircle className="h-3 w-3" />
            Wrong Answer
          </Badge>
        )
      case "time_limit":
        return (
          <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20 gap-1">
            <AlertTriangle className="h-3 w-3" />
            Time Limit
          </Badge>
        )
      case "runtime_error":
        return (
          <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20 gap-1">
            <XCircle className="h-3 w-3" />
            Runtime Error
          </Badge>
        )
      case "compile_error":
        return (
          <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20 gap-1">
            <XCircle className="h-3 w-3" />
            Compile Error
          </Badge>
        )
      default:
        return null
    }
  }

  const getSubmitButtonContent = () => {
    switch (submitState) {
      case "sending":
        return (
          <>
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            Enviando…
          </>
        )
      case "evaluating":
        return (
          <>
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            Evaluando…
          </>
        )
      default:
        return (
          <>
            <Send className="h-4 w-4 mr-2" />
            Enviar al juez
          </>
        )
    }
  }

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Barra superior del editor - sticky header */}
      <div className="sticky top-0 z-10 border-b border-border bg-muted/30 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-foreground">Lenguaje:</span>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="python">
                  <span className="flex items-center gap-2">🐍 Python 3</span>
                </SelectItem>
                <SelectItem value="cpp">
                  <span className="flex items-center gap-2">⚡ C++17</span>
                </SelectItem>
                <SelectItem value="csharp">
                  <span className="flex items-center gap-2"># C#</span>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleCompile} disabled={isRunning || submitState !== "idle"}>
              {isRunning ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Ejecutando...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Compilar y probar
                </>
              )}
            </Button>
            <Button
              size="sm"
              onClick={handleSubmitClick}
              disabled={submitState !== "idle" || isRunning}
              className="bg-primary hover:bg-primary/90"
            >
              {getSubmitButtonContent()}
            </Button>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          <strong>Compilar y probar</strong> usa casos de ejemplo. <strong>Enviar al juez</strong> evalúa con todos los
          casos de prueba oficiales.
        </p>
      </div>

      <div className="p-4 bg-muted/10 min-h-[320px]">
        <div className="font-mono text-sm space-y-0 bg-card border border-border rounded-lg p-4">
          <div className="flex gap-4">
            <div className="text-muted-foreground select-none space-y-0 leading-relaxed">
              <div>1</div>
              <div>2</div>
              <div>3</div>
              <div>4</div>
              <div>5</div>
              <div>6</div>
              <div>7</div>
              <div>8</div>
              <div>9</div>
              <div>10</div>
              <div>11</div>
              <div>12</div>
            </div>
            <div className="flex-1 space-y-0 leading-relaxed">
              <div className="text-foreground">
                {language === "python" && (
                  <>
                    <div>
                      <span className="text-purple-600">from</span> collections{" "}
                      <span className="text-purple-600">import</span> deque
                    </div>
                    <div>&nbsp;</div>
                    <div>
                      <span className="text-purple-600">def</span> <span className="text-blue-600">shortest_path</span>
                      (n, edges, s, t):
                    </div>
                    <div className="pl-4"># Tu código aquí</div>
                    <div className="pl-4">
                      <span className="text-muted-foreground"># Construye el grafo como lista de adyacencia</span>
                    </div>
                    <div className="pl-4">
                      graph = [[] <span className="text-purple-600">for</span> _{" "}
                      <span className="text-purple-600">in</span> range(n + 1)]
                    </div>
                    <div className="pl-4">
                      <span className="text-purple-600">for</span> u, v <span className="text-purple-600">in</span>{" "}
                      edges:
                    </div>
                    <div className="pl-8">graph[u].append(v)</div>
                    <div className="pl-8">graph[v].append(u)</div>
                    <div className="pl-4">&nbsp;</div>
                    <div className="pl-4">
                      <span className="text-muted-foreground"># Implementa BFS aquí...</span>
                    </div>
                    <div className="pl-4">
                      <span className="text-purple-600">pass</span>
                    </div>
                  </>
                )}
                {language === "cpp" && (
                  <>
                    <div>
                      <span className="text-purple-600">#include</span> &lt;iostream&gt;
                    </div>
                    <div>
                      <span className="text-purple-600">#include</span> &lt;vector&gt;
                    </div>
                    <div>
                      <span className="text-purple-600">#include</span> &lt;queue&gt;
                    </div>
                    <div>
                      <span className="text-purple-600">using namespace</span> std;
                    </div>
                    <div>&nbsp;</div>
                    <div>
                      <span className="text-blue-600">int</span> shortest_path(
                      <span className="text-blue-600">int</span> n, <span className="text-blue-600">int</span> m,{" "}
                      <span className="text-blue-600">int</span> s, <span className="text-blue-600">int</span> t) {"{"}
                    </div>
                    <div className="pl-4">
                      <span className="text-muted-foreground">// Tu código aquí</span>
                    </div>
                    <div className="pl-4">
                      <span className="text-muted-foreground">// Construye el grafo como vector de vectores</span>
                    </div>
                    <div className="pl-4">
                      vector&lt;vector&lt;<span className="text-blue-600">int</span>&gt;&gt; graph(n + 1);
                    </div>
                    <div className="pl-4">&nbsp;</div>
                    <div className="pl-4">
                      <span className="text-muted-foreground">// Implementa BFS aquí...</span>
                    </div>
                    <div>{"}"}</div>
                  </>
                )}
                {language === "csharp" && (
                  <>
                    <div>
                      <span className="text-purple-600">using</span> System;
                    </div>
                    <div>
                      <span className="text-purple-600">using</span> System.Collections.Generic;
                    </div>
                    <div>&nbsp;</div>
                    <div>
                      <span className="text-purple-600">class</span> Solution {"{"}
                    </div>
                    <div className="pl-4">
                      <span className="text-purple-600">public static int</span> ShortestPath(
                      <span className="text-purple-600">int</span> n, <span className="text-purple-600">int</span> m,{" "}
                      <span className="text-purple-600">int</span> s, <span className="text-purple-600">int</span> t){" "}
                      {"{"}
                    </div>
                    <div className="pl-8">
                      <span className="text-muted-foreground">// Tu código aquí</span>
                    </div>
                    <div className="pl-8">
                      <span className="text-muted-foreground">// Construye el grafo como lista de listas</span>
                    </div>
                    <div className="pl-8">
                      var graph = <span className="text-purple-600">new</span> List&lt;List&lt;
                      <span className="text-purple-600">int</span>&gt;&gt;();
                    </div>
                    <div className="pl-8">&nbsp;</div>
                    <div className="pl-8">
                      <span className="text-muted-foreground">// Implementa BFS aquí...</span>
                    </div>
                    <div className="pl-4">{"}"}</div>
                    <div>{"}"}</div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border bg-muted/30 p-4 space-y-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Terminal className="h-4 w-4" />
          Salida de prueba
        </div>
        {output ? (
          <pre className="text-sm font-mono whitespace-pre-wrap text-foreground bg-card border border-border rounded p-3 max-h-32 overflow-y-auto">
            {output}
          </pre>
        ) : (
          <p className="text-sm text-muted-foreground">
            Haz clic en &quot;Compilar y probar&quot; para ver la salida de tu código.
          </p>
        )}
      </div>

      <div className="border-t border-border bg-card p-4 space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            Historial de envíos para este problema
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            Estos son tus envíos oficiales al juez para este problema.
          </p>
        </div>

        {submissions.length === 0 ? (
          <div className="text-center py-4 text-sm text-muted-foreground bg-muted/30 rounded-lg border border-dashed border-border">
            <Clock className="h-6 w-6 mx-auto mb-2 text-muted-foreground/50" />
            <p>Aún no has enviado este problema al juez.</p>
            <p className="text-xs mt-1">Usa &quot;Enviar al juez&quot; para crear tu primer envío oficial.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  <th className="px-2 py-1.5 text-left text-xs font-semibold text-foreground">Fecha / hora</th>
                  <th className="px-2 py-1.5 text-left text-xs font-semibold text-foreground">Lenguaje</th>
                  <th className="px-2 py-1.5 text-left text-xs font-semibold text-foreground">Veredicto</th>
                  <th className="px-2 py-1.5 text-left text-xs font-semibold text-foreground">Tiempo / Mem</th>
                  <th className="px-2 py-1.5 text-right text-xs font-semibold text-foreground"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {submissions.slice(0, 3).map((submission) => (
                  <tr key={submission.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-2 py-1.5 text-xs text-muted-foreground">
                      {submission.timestamp.toLocaleString("es-CO", {
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                    <td className="px-2 py-1.5 text-xs font-medium text-foreground">{submission.language}</td>
                    <td className="px-2 py-1.5">{getVerdictBadge(submission.verdict)}</td>
                    <td className="px-2 py-1.5 text-xs text-muted-foreground font-mono">
                      {submission.time && submission.memory ? `${submission.time} / ${submission.memory}` : "–"}
                    </td>
                    <td className="px-2 py-1.5 text-right">
                      <Link
                        href="/submissions"
                        className="text-xs text-primary hover:underline inline-flex items-center gap-1"
                      >
                        Ver
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Link to all submissions */}
        {submissions.length > 0 && (
          <div className="text-center pt-2 border-t border-border">
            <Link
              href="/submissions?problem=current"
              className="text-xs text-primary hover:underline inline-flex items-center gap-1"
            >
              Ver todos mis envíos
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        )}
      </div>

      {/* Modal de confirmación */}
      <Dialog open={showConfirmModal} onOpenChange={setShowConfirmModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Send className="h-5 w-5 text-primary" />
              Confirmar envío al juez
            </DialogTitle>
            <DialogDescription className="pt-2">
              Este envío será evaluado por el juez y contará oficialmente para el concurso. ¿Deseas continuar?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setShowConfirmModal(false)}>
              Cancelar
            </Button>
            <Button onClick={executeSubmission} className="bg-primary hover:bg-primary/90">
              <Send className="h-4 w-4 mr-2" />
              Enviar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
