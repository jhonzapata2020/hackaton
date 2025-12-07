"use client"

import { useState } from "react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  FileCode,
  Plus,
  Search,
  CheckCircle2,
  Circle,
  AlertCircle,
  Edit,
  LinkIcon,
  EyeOff,
  BarChart3,
  Bot,
  Sparkles,
} from "lucide-react"

interface ProblemsViewProps {
  role: "student" | "professor"
}

const problems = [
  {
    id: "P001",
    title: "Camino más corto en grafo",
    difficulty: "Medium",
    topics: ["Grafos", "BFS"],
    status: "attempted",
    origin: "Hackatón Piloto 2026",
    usedInContests: 3,
    acceptanceRate: 45,
  },
  {
    id: "P002",
    title: "Subsecuencia común más larga",
    difficulty: "Hard",
    topics: ["DP", "Strings"],
    status: "not-attempted",
    origin: "Práctica sugerida",
    usedInContests: 5,
    acceptanceRate: 22,
  },
  {
    id: "P003",
    title: "Ordenamiento con restricciones",
    difficulty: "Easy",
    topics: ["Ordenamiento"],
    status: "solved",
    origin: "Práctica libre",
    usedInContests: 8,
    acceptanceRate: 78,
  },
  {
    id: "P004",
    title: "Árbol binario de búsqueda",
    difficulty: "Medium",
    topics: ["Árboles", "Estructuras de datos"],
    status: "solved",
    origin: "Hackatón Piloto 2026",
    usedInContests: 4,
    acceptanceRate: 52,
  },
  {
    id: "P005",
    title: "Números primos eficientes",
    difficulty: "Easy",
    topics: ["Matemáticas"],
    status: "not-attempted",
    origin: "Práctica libre",
    usedInContests: 6,
    acceptanceRate: 85,
  },
  {
    id: "P006",
    title: "Subsuma de arreglo máxima",
    difficulty: "Medium",
    topics: ["DP", "Arrays"],
    status: "attempted",
    origin: "Práctica sugerida",
    usedInContests: 7,
    acceptanceRate: 38,
  },
]

export function ProblemsView({ role }: ProblemsViewProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [difficultyFilter, setDifficultyFilter] = useState("all")

  const filteredProblems = problems.filter((problem) => {
    const matchesSearch = problem.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDifficulty = difficultyFilter === "all" || problem.difficulty === difficultyFilter
    return matchesSearch && matchesDifficulty
  })

  return (
    <div className="container max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <FileCode className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Problemas</h1>
            <p className="text-muted-foreground">
              {role === "student"
                ? "Practica y mejora tus habilidades con problemas de concursos y ejercicios personalizados"
                : "Gestiona el catálogo de problemas y crea nuevos ejercicios"}
            </p>
          </div>
        </div>
        {role === "professor" && (
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Crear problema
          </Button>
        )}
      </div>

      {/* Filtros */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar problemas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Dificultad" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="Easy">Fácil</SelectItem>
                <SelectItem value="Medium">Media</SelectItem>
                <SelectItem value="Hard">Difícil</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="all">
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Tema" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los temas</SelectItem>
                <SelectItem value="graphs">Grafos</SelectItem>
                <SelectItem value="dp">Programación Dinámica</SelectItem>
                <SelectItem value="trees">Árboles</SelectItem>
                <SelectItem value="math">Matemáticas</SelectItem>
              </SelectContent>
            </Select>

            {role === "student" && (
              <Select defaultValue="all">
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="solved">Resueltos</SelectItem>
                  <SelectItem value="attempted">Intentados</SelectItem>
                  <SelectItem value="not-attempted">No intentados</SelectItem>
                </SelectContent>
              </Select>
            )}
          </div>
        </div>
      </Card>

      {/* Problemas sugeridos (solo estudiante) */}
      {role === "student" && (
        <Card className="p-6 border-primary/20">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Problemas sugeridos para ti</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Búsqueda binaria avanzada", difficulty: "Medium", reason: "Basado en tu progreso" },
              { title: "Grafos: BFS y DFS", difficulty: "Medium", reason: "Tema recomendado" },
              { title: "Algoritmos voraces", difficulty: "Easy", reason: "Para reforzar" },
            ].map((problem, index) => (
              <div key={index} className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <p className="font-medium text-foreground text-sm">{problem.title}</p>
                  <Badge
                    variant="outline"
                    className={
                      problem.difficulty === "Easy"
                        ? "border-success text-success"
                        : problem.difficulty === "Medium"
                          ? "border-warning text-warning"
                          : "border-destructive text-destructive"
                    }
                  >
                    {problem.difficulty}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Bot className="h-3 w-3 text-primary" />
                  <span className="text-xs text-muted-foreground">{problem.reason}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Tabla de problemas */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-[100px]">ID</TableHead>
                <TableHead>Problema</TableHead>
                <TableHead className="w-[120px]">Dificultad</TableHead>
                <TableHead>Temas</TableHead>
                {role === "student" && <TableHead className="w-[150px]">Estado</TableHead>}
                {role === "professor" && (
                  <>
                    <TableHead className="w-[100px]">Usos</TableHead>
                    <TableHead className="w-[100px]">Tasa AC</TableHead>
                  </>
                )}
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProblems.map((problem) => (
                <TableRow key={problem.id} className="hover:bg-muted/50">
                  <TableCell className="font-mono text-sm">{problem.id}</TableCell>
                  <TableCell>
                    <Link
                      href={`/problems/${problem.id}`}
                      className="font-medium text-foreground hover:text-primary transition-colors"
                    >
                      {problem.title}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        problem.difficulty === "Easy"
                          ? "border-success text-success"
                          : problem.difficulty === "Medium"
                            ? "border-warning text-warning"
                            : "border-destructive text-destructive"
                      }
                    >
                      {problem.difficulty}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {problem.topics.map((topic) => (
                        <Badge key={topic} variant="secondary" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  {role === "student" && (
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {problem.status === "solved" && (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-success" />
                            <span className="text-sm text-success">Resuelto</span>
                          </>
                        )}
                        {problem.status === "attempted" && (
                          <>
                            <AlertCircle className="h-4 w-4 text-warning" />
                            <span className="text-sm text-warning">Intentado</span>
                          </>
                        )}
                        {problem.status === "not-attempted" && (
                          <>
                            <Circle className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">No intentado</span>
                          </>
                        )}
                      </div>
                    </TableCell>
                  )}
                  {role === "professor" && (
                    <>
                      <TableCell>
                        <span className="text-sm text-foreground">{problem.usedInContests} concursos</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <BarChart3 className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium text-foreground">{problem.acceptanceRate}%</span>
                        </div>
                      </TableCell>
                    </>
                  )}
                  <TableCell className="text-right">
                    {role === "student" ? (
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/problems/${problem.id}`}>Resolver</Link>
                      </Button>
                    ) : (
                      <div className="flex gap-2 justify-end">
                        <Button variant="ghost" size="sm" className="gap-1">
                          <Edit className="h-3 w-3" />
                          Editar
                        </Button>
                        <Button variant="ghost" size="sm" className="gap-1">
                          <LinkIcon className="h-3 w-3" />
                          Asignar
                        </Button>
                        <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground">
                          <EyeOff className="h-3 w-3" />
                          Desactivar
                        </Button>
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {filteredProblems.length === 0 && (
        <div className="text-center py-12">
          <FileCode className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No se encontraron problemas</p>
        </div>
      )}
    </div>
  )
}
