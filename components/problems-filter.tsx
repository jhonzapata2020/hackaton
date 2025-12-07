"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Filter, X } from "lucide-react"

const origins = ["Todos", "Concursos", "Práctica"]
const difficulties = ["Easy", "Medium", "Hard"]
const topics = ["Grafos", "DP", "Estructuras de datos", "Búsqueda", "Matemáticas", "Strings"]

export function ProblemsFilter() {
  return (
    <div className="space-y-4">
      {/* Filtro de origen */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Filter className="h-4 w-4" />
          <span>Origen</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {origins.map((origin) => (
            <Button
              key={origin}
              variant={origin === "Todos" ? "default" : "outline"}
              size="sm"
              className="rounded-full"
            >
              {origin}
            </Button>
          ))}
        </div>
      </div>

      {/* Filtro de dificultad */}
      <div className="space-y-2">
        <div className="text-sm font-medium text-foreground">Dificultad</div>
        <div className="flex flex-wrap gap-2">
          {difficulties.map((difficulty) => (
            <Badge
              key={difficulty}
              variant="outline"
              className={`cursor-pointer hover:bg-accent ${
                difficulty === "Easy"
                  ? "border-success text-success"
                  : difficulty === "Medium"
                    ? "border-warning text-warning"
                    : "border-destructive text-destructive"
              }`}
            >
              {difficulty}
            </Badge>
          ))}
        </div>
      </div>

      {/* Filtro de temas */}
      <div className="space-y-2">
        <div className="text-sm font-medium text-foreground">Temas</div>
        <div className="flex flex-wrap gap-2">
          {topics.map((topic) => (
            <Badge
              key={topic}
              variant="secondary"
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
            >
              {topic}
            </Badge>
          ))}
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
            <X className="h-3 w-3 mr-1" />
            Limpiar filtros
          </Button>
        </div>
      </div>
    </div>
  )
}
