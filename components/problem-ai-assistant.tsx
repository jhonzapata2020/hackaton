"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Bot, BookOpen, Lightbulb, Search, Send, AlertTriangle } from "lucide-react"

export function ProblemAIAssistant() {
  return (
    <div className="flex flex-col h-full bg-muted/20">
      {/* Header del asistente */}
      <div className="border-b border-border bg-card p-4 space-y-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Bot className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">Asistente IA oficial</h3>
            <p className="text-xs text-muted-foreground">Contexto del problema y tu código</p>
          </div>
        </div>
        <div className="flex items-start gap-2 p-2 bg-warning/10 border border-warning/20 rounded-lg">
          <AlertTriangle className="h-4 w-4 text-warning flex-shrink-0 mt-0.5" />
          <p className="text-xs text-foreground leading-relaxed">
            Da pistas sobre el problema y tu código. No entrega soluciones completas. Uso registrado.
          </p>
        </div>
      </div>

      {/* Área de mensajes */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Mensaje del estudiante */}
        <div className="flex justify-end">
          <Card className="max-w-[85%] p-3 bg-primary text-primary-foreground">
            <p className="text-sm">No entiendo bien qué representa cada línea de la entrada.</p>
          </Card>
        </div>

        {/* Respuesta del asistente */}
        <div className="flex justify-start">
          <Card className="max-w-[85%] p-3 bg-card border-primary/20">
            <p className="text-sm text-foreground leading-relaxed">
              La primera línea contiene los parámetros del grafo: N nodos, M aristas, nodo inicial S y nodo final T.
              Cada una de las siguientes M líneas representa una arista del grafo entre dos nodos. No puedo escribir el
              código por ti, pero te sugiero leer todas las líneas y construir una lista de adyacencia.
            </p>
          </Card>
        </div>

        {/* Mensaje del estudiante */}
        <div className="flex justify-end">
          <Card className="max-w-[85%] p-3 bg-primary text-primary-foreground">
            <p className="text-sm">Mi código en C++ da Time Limit Exceeded. ¿Qué podría optimizar?</p>
          </Card>
        </div>

        {/* Respuesta del asistente */}
        <div className="flex justify-start">
          <Card className="max-w-[85%] p-3 bg-card border-primary/20">
            <p className="text-sm text-foreground leading-relaxed">
              He revisado el tipo de problema: para grafos con hasta 10⁵ nodos, un algoritmo O(N²) es muy lento. Revisa
              si estás usando bucles anidados innecesarios. Una buena pista es utilizar BFS o DFS con estructuras de
              datos eficientes como queue o deque.
            </p>
          </Card>
        </div>

        {/* Mensaje del estudiante - petición bloqueada */}
        <div className="flex justify-end">
          <Card className="max-w-[85%] p-3 bg-primary text-primary-foreground">
            <p className="text-sm">Escríbeme el código completo en Python que resuelva esto.</p>
          </Card>
        </div>

        {/* Respuesta del asistente - con alerta visual */}
        <div className="flex justify-start">
          <Card className="max-w-[85%] p-3 bg-destructive/10 border-destructive/30">
            <div className="flex items-start gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-destructive flex-shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-destructive">Petición bloqueada</p>
            </div>
            <p className="text-sm text-foreground leading-relaxed">
              Por las reglas de la plataforma no puedo darte el código completo ni la solución final. Puedo, sin
              embargo, ayudarte con una pista más concreta sobre cómo estructurar tu función. ¿Quieres una pista sobre
              la lectura de datos o sobre el algoritmo BFS?
            </p>
          </Card>
        </div>

        {/* Mensaje del contexto del equipo */}
        <div className="flex justify-start">
          <Card className="max-w-[85%] p-3 bg-primary/10 border-primary/30">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="border-primary text-primary text-xs">
                Contexto de equipo
              </Badge>
            </div>
            <p className="text-sm text-foreground leading-relaxed">
              Tu equipo "Los Recursivos" ha resuelto 3 problemas hasta ahora. El problema D tiene muy pocos AC en el
              concurso; si logran resolverlo, podrían subir varias posiciones en el scoreboard.
            </p>
          </Card>
        </div>
      </div>

      {/* Botones de ayuda rápida */}
      <div className="border-t border-border bg-card p-3">
        <div className="flex flex-wrap gap-2 mb-3">
          <Button variant="outline" size="sm" className="text-xs h-7 bg-transparent">
            <BookOpen className="h-3 w-3 mr-1" />
            Explicar enunciado
          </Button>
          <Button variant="outline" size="sm" className="text-xs h-7 bg-transparent">
            <Lightbulb className="h-3 w-3 mr-1" />
            Pista pequeña
          </Button>
          <Button variant="outline" size="sm" className="text-xs h-7 bg-transparent">
            <Search className="h-3 w-3 mr-1" />
            Revisar por qué falla
          </Button>
        </div>

        {/* Input de mensaje */}
        <div className="flex gap-2">
          <Input placeholder="Escribe tu pregunta sobre el problema o tu código..." className="flex-1" />
          <Button size="sm">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
