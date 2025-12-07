import { Sparkles, Send, AlertTriangle, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

const messages = [
  {
    role: "user",
    content: "No entiendo bien el formato de entrada de este problema.",
  },
  {
    role: "assistant",
    content:
      "Claro. Primero lees un entero N (número de nodos). Luego lees M (número de aristas). Después hay M líneas, cada una con dos enteros u y v que representan una arista entre esos nodos. No puedo darte el código, pero te recomiendo representar el grafo con una lista de adyacencia.",
  },
  {
    role: "user",
    content: "Dame el código completo en C++ que resuelva este problema.",
  },
  {
    role: "assistant",
    content:
      "Por las reglas de la hackatón no puedo darte el código completo ni la solución final. Puedo darte una pista: este problema se puede resolver con una búsqueda en anchura (BFS) usando una cola. ¿Quieres una pista más detallada sobre cómo estructurar los datos sin ver el código final?",
    isWarning: true,
  },
  {
    role: "user",
    content: "¿Cuántos intentos fallidos llevo en este problema?",
  },
  {
    role: "assistant",
    content:
      "He revisado tu historial: llevas 3 envíos para este problema (2 'Wrong Answer' y 1 'Time Limit Exceeded'). La mayoría de los errores parecen relacionados con casos grandes. Revisa la complejidad de tu solución actual.",
    isSystemData: true,
  },
]

export function AIAssistant() {
  return (
    <div className="flex h-full flex-col">
      {/* Encabezado */}
      <div className="border-b border-border p-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-semibold">Asistente IA oficial</h2>
            <p className="text-xs text-muted-foreground">Da pistas, no soluciones completas. Uso registrado.</p>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-lg bg-muted/50 p-3 text-xs leading-relaxed">
          <Info className="h-4 w-4 shrink-0 text-primary mt-0.5" />
          <p className="text-muted-foreground">
            El asistente solo proporciona explicaciones y pistas. No entrega soluciones completas. Todas las
            interacciones se registran para fines académicos.
          </p>
        </div>
      </div>

      {/* Área de mensajes */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message, index) => (
            <div key={index} className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[85%] rounded-lg px-4 py-2.5 text-sm leading-relaxed",
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : message.isWarning
                      ? "bg-warning/10 text-foreground border border-warning/20"
                      : message.isSystemData
                        ? "bg-accent text-foreground border border-border"
                        : "bg-muted text-foreground",
                )}
              >
                {message.isWarning && (
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-4 w-4 text-warning" />
                    <span className="text-xs font-medium text-warning">Limitación del sistema</span>
                  </div>
                )}
                {message.isSystemData && (
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <span className="text-xs font-medium text-primary">Datos del concurso</span>
                  </div>
                )}
                {message.content}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Botones de ayuda rápida */}
      <div className="border-t border-border p-3 bg-muted/30">
        <p className="text-xs text-muted-foreground mb-2 px-1">Ayuda rápida:</p>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" className="text-xs h-7 bg-transparent">
            Explicar enunciado
          </Button>
          <Button variant="outline" size="sm" className="text-xs h-7 bg-transparent">
            Pista pequeña
          </Button>
          <Button variant="outline" size="sm" className="text-xs h-7 bg-transparent">
            ¿Por qué falla?
          </Button>
        </div>
      </div>

      {/* Input de mensaje */}
      <div className="border-t border-border p-4">
        <div className="flex gap-2">
          <Input placeholder="Escribe tu pregunta aquí..." className="flex-1" />
          <Button size="icon" className="shrink-0">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
