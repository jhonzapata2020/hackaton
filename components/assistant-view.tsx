"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import {
  Bot,
  MessageSquare,
  Clock,
  BarChart3,
  XCircle,
  TrendingUp,
  AlertTriangle,
  Filter,
  CalendarIcon,
  RotateCcw,
  Users,
  User,
  FileText,
  Send,
  Download,
  Eye,
  Sparkles,
  Shield,
  GraduationCap,
  Building2,
  ChevronRight,
} from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface AssistantViewProps {
  role: "student" | "professor"
}

interface Conversation {
  id: string
  problemName: string
  date: string
  helpType: string
  messagesCount: number
}

const mockConversations: Conversation[] = [
  {
    id: "1",
    problemName: "Problema A: Suma de pares",
    date: "2025-02-08 14:35",
    helpType: "Pista conceptual",
    messagesCount: 5,
  },
  {
    id: "2",
    problemName: "Problema B: Búsqueda binaria",
    date: "2025-02-08 15:20",
    helpType: "Revisión de error",
    messagesCount: 8,
  },
  {
    id: "3",
    problemName: "Problema C: Ordenamiento",
    date: "2025-02-07 16:45",
    helpType: "Explicación de enunciado",
    messagesCount: 3,
  },
]

const mockMessages = [
  {
    type: "user",
    content: "No entiendo cómo abordar el problema B, ¿me puedes ayudar?",
    time: "15:20",
  },
  {
    type: "assistant",
    content:
      "Claro, puedo darte una pista. Este problema se resuelve eficientemente con búsqueda binaria. ¿Has considerado cómo dividir el espacio de búsqueda en cada paso?",
    time: "15:20",
  },
  {
    type: "user",
    content: "Sí, pero no sé cómo implementar la condición de parada",
    time: "15:22",
  },
  {
    type: "assistant",
    content:
      "La condición de parada típica en búsqueda binaria es cuando el índice izquierdo es mayor que el derecho. ¿Qué crees que debería retornar tu función en ese caso?",
    time: "15:22",
  },
  {
    type: "user",
    content: "Dame el código completo de la solución",
    time: "15:24",
  },
  {
    type: "assistant",
    content:
      "Lo siento, no puedo proporcionar código completo de la solución. Mi función es guiarte en el proceso de aprendizaje. ¿Qué parte específica del algoritmo te está causando dificultad?",
    time: "15:24",
    blocked: true,
  },
]

const mockProfessorChatMessages = [
  {
    type: "assistant",
    content:
      "Hola, soy el asistente de análisis para profesores. Puedo ayudarte a generar resúmenes, informes y análisis basados en las métricas del concurso. ¿En qué puedo ayudarte?",
    time: "10:00",
  },
  {
    type: "user",
    content: "Dame un resumen del último concurso para el informe semanal.",
    time: "10:02",
  },
  {
    type: "assistant",
    content:
      "Claro. En el concurso 'Hackatón Piloto – Universidad XYZ 2026' participaron 48 equipos y 136 estudiantes.\n\nEl promedio de problemas resueltos por equipo fue 3.2 de 7.\n\nEl problema más difícil fue el 'Problema E: Grafos – camino más corto' (tasa de AC 12%).\n\nPuedo generar un borrador de informe en formato texto si lo deseas.",
    time: "10:02",
  },
  {
    type: "user",
    content: "¿En qué problema se usó más el asistente y qué tipo de ayuda pidieron?",
    time: "10:05",
  },
  {
    type: "assistant",
    content:
      "El problema con mayor uso del asistente fue 'Problema E: Grafos – camino más corto', con 387 interacciones.\n\nLas ayudas más solicitadas fueron:\n1) Explicación del enunciado (45%)\n2) Pistas conceptuales (32%)\n3) Revisión de errores (18%)\n\nEsto sugiere que los estudiantes tuvieron dificultades principalmente para entender el planteamiento y diseñar el enfoque.",
    time: "10:05",
  },
]

export function AssistantView({ role }: AssistantViewProps) {
  const [selectedConversation, setSelectedConversation] = useState<string | null>("2")
  const [hintIntensity, setHintIntensity] = useState("normal")
  const [language, setLanguage] = useState("es")

  const [selectedContest, setSelectedContest] = useState("hackatonpiloto2026")
  const [dateRange, setDateRange] = useState("lastcontest")
  const [modality, setModality] = useState("all")
  const [university, setUniversity] = useState("all")
  const [activeView, setActiveView] = useState("general")
  const [mainTab, setMainTab] = useState("analysis")

  // Specific filters
  const [selectedProblem, setSelectedProblem] = useState("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState("all")
  const [studentSearch, setStudentSearch] = useState("")
  const [selectedTeam, setSelectedTeam] = useState("all")
  const [usageFilter, setUsageFilter] = useState("all")

  // Chat state
  const [chatMessages, setChatMessages] = useState(mockProfessorChatMessages)
  const [chatInput, setChatInput] = useState("")

  // Date picker state
  const [customDateFrom, setCustomDateFrom] = useState<Date | undefined>()
  const [customDateTo, setCustomDateTo] = useState<Date | undefined>()

  const resetFilters = () => {
    setSelectedContest("hackatonpiloto2026")
    setDateRange("lastcontest")
    setModality("all")
    setUniversity("all")
    setSelectedProblem("all")
    setSelectedDifficulty("all")
    setStudentSearch("")
    setSelectedTeam("all")
    setUsageFilter("all")
  }

  const handleSendMessage = () => {
    if (!chatInput.trim()) return

    const newUserMessage = {
      type: "user",
      content: chatInput,
      time: format(new Date(), "HH:mm"),
    }

    setChatMessages([...chatMessages, newUserMessage])
    setChatInput("")

    // Simulate AI response
    setTimeout(() => {
      const responses: Record<string, string> = {
        resumen:
          "Aquí tienes un resumen del concurso actual según los filtros seleccionados:\n\n- Participación: 48 equipos, 136 estudiantes\n- Problemas resueltos (media): 3.2/7\n- Uso del asistente: 1,247 interacciones\n- Tasa de éxito post-ayuda: 68%",
        equipos:
          "Los equipos con mayor número de interacciones fueron:\n\n- 'Los Recursivos': 96 interacciones, 5 problemas resueltos (por encima de la media).\n- 'Binary Masters': 88 interacciones, 4 problemas resueltos.\n\nEn general, los equipos con más interacciones tienden a tener mejor rendimiento.",
        informe:
          "He generado un borrador de informe con:\n- Contexto del concurso\n- Métricas principales de uso de IA\n- Tipos de ayuda más frecuentes\n- Patrones por dificultad de problema\n- Recomendaciones pedagógicas\n\nPuedes ajustar el texto antes de enviarlo.",
      }

      let responseContent =
        "Entendido. Basándome en los filtros actuales y las métricas disponibles, puedo ayudarte con análisis detallados. ¿Deseas que profundice en algún aspecto específico como problemas, equipos o tendencias de uso?"

      const lowerInput = chatInput.toLowerCase()
      if (lowerInput.includes("resumen") || lowerInput.includes("concurso")) {
        responseContent = responses["resumen"]
      } else if (lowerInput.includes("equipo")) {
        responseContent = responses["equipos"]
      } else if (lowerInput.includes("informe") || lowerInput.includes("borrador") || lowerInput.includes("reporte")) {
        responseContent = responses["informe"]
      }

      setChatMessages((prev) => [
        ...prev,
        {
          type: "assistant",
          content: responseContent,
          time: format(new Date(), "HH:mm"),
        },
      ])
    }, 1000)
  }

  const getFilterContext = () => {
    const contestName =
      selectedContest === "hackatonpiloto2026"
        ? "Hackatón Piloto 2026"
        : selectedContest === "interuniversitario2026"
          ? "Interuniversitario 2026"
          : "Todos los concursos"

    const dateLabel =
      dateRange === "lastweek"
        ? "Última semana"
        : dateRange === "lastmonth"
          ? "Último mes"
          : dateRange === "lastcontest"
            ? "Último concurso"
            : "Personalizado"

    const viewLabel =
      activeView === "general"
        ? "Vista general"
        : activeView === "problem"
          ? "Por problema"
          : activeView === "student"
            ? "Por estudiante"
            : "Por equipo"

    return `Concurso = ${contestName}, Rango = ${dateLabel}, Vista = ${viewLabel}`
  }

  if (role === "professor") {
    return (
      <div className="p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Bot className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Análisis del Asistente IA</h1>
              <p className="text-muted-foreground">Métricas y supervisión del uso de la IA por estudiantes</p>
            </div>
          </div>
        </div>

        <Tabs value={mainTab} onValueChange={setMainTab} className="mb-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="analysis" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Análisis
            </TabsTrigger>
            <TabsTrigger value="chat" className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              Asistente IA (chat)
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {mainTab === "analysis" ? (
          <>
            <Card className="p-4 mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Filtros generales</span>
              </div>
              <div className="flex flex-wrap items-end gap-4">
                {/* Contest selector */}
                <div className="flex-1 min-w-[200px]">
                  <Label className="text-xs text-muted-foreground mb-1.5 block">Concurso</Label>
                  <Select value={selectedContest} onValueChange={setSelectedContest}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos los concursos</SelectItem>
                      <SelectItem value="hackatonpiloto2026">Hackatón Piloto – Universidad XYZ 2026</SelectItem>
                      <SelectItem value="interuniversitario2026">Interuniversitario 2026</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Date range selector */}
                <div className="flex-1 min-w-[200px]">
                  <Label className="text-xs text-muted-foreground mb-1.5 block">Rango de fechas</Label>
                  <Select value={dateRange} onValueChange={setDateRange}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lastweek">Última semana</SelectItem>
                      <SelectItem value="lastmonth">Último mes</SelectItem>
                      <SelectItem value="lastcontest">Último concurso completo</SelectItem>
                      <SelectItem value="custom">Personalizado...</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Custom date range pickers */}
                {dateRange === "custom" && (
                  <>
                    <div className="min-w-[140px]">
                      <Label className="text-xs text-muted-foreground mb-1.5 block">Desde</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-start text-left font-normal bg-transparent"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {customDateFrom ? format(customDateFrom, "dd/MM/yyyy") : "Seleccionar"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" selected={customDateFrom} onSelect={setCustomDateFrom} locale={es} />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="min-w-[140px]">
                      <Label className="text-xs text-muted-foreground mb-1.5 block">Hasta</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-start text-left font-normal bg-transparent"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {customDateTo ? format(customDateTo, "dd/MM/yyyy") : "Seleccionar"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" selected={customDateTo} onSelect={setCustomDateTo} locale={es} />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </>
                )}

                {/* Modality selector */}
                <div className="min-w-[140px]">
                  <Label className="text-xs text-muted-foreground mb-1.5 block">Modalidad</Label>
                  <Select value={modality} onValueChange={setModality}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas</SelectItem>
                      <SelectItem value="individual">Individual</SelectItem>
                      <SelectItem value="teams">Equipos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* University selector */}
                <div className="min-w-[180px]">
                  <Label className="text-xs text-muted-foreground mb-1.5 block">Universidad</Label>
                  <Select value={university} onValueChange={setUniversity}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas las universidades</SelectItem>
                      <SelectItem value="xyz">Universidad XYZ</SelectItem>
                      <SelectItem value="abc">Universidad ABC</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Reset button */}
                <Button variant="ghost" size="sm" onClick={resetFilters} className="flex items-center gap-1.5">
                  <RotateCcw className="h-4 w-4" />
                  Restablecer
                </Button>
              </div>
            </Card>

            <div className="mb-6">
              <Tabs value={activeView} onValueChange={setActiveView}>
                <TabsList>
                  <TabsTrigger value="general" className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4" />
                    Vista general
                  </TabsTrigger>
                  <TabsTrigger value="problem" className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Por problema
                  </TabsTrigger>
                  <TabsTrigger value="student" className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Por estudiante
                  </TabsTrigger>
                  <TabsTrigger value="team" className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Por equipo
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            {activeView !== "general" && (
              <Card className="p-4 mb-6 bg-muted/30">
                <div className="flex items-center gap-2 mb-3">
                  <Filter className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">
                    Filtros específicos -{" "}
                    {activeView === "problem"
                      ? "Por problema"
                      : activeView === "student"
                        ? "Por estudiante"
                        : "Por equipo"}
                  </span>
                </div>
                <div className="flex flex-wrap items-end gap-4">
                  {activeView === "problem" && (
                    <>
                      <div className="flex-1 min-w-[220px]">
                        <Label className="text-xs text-muted-foreground mb-1.5 block">Problema</Label>
                        <Select value={selectedProblem} onValueChange={setSelectedProblem}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Todos los problemas</SelectItem>
                            <SelectItem value="a">A: Suma de pares</SelectItem>
                            <SelectItem value="b">B: Búsqueda binaria</SelectItem>
                            <SelectItem value="c">C: Ordenamiento eficiente</SelectItem>
                            <SelectItem value="d">D: Árbol binario de búsqueda</SelectItem>
                            <SelectItem value="e">E: Grafos - camino más corto</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="min-w-[140px]">
                        <Label className="text-xs text-muted-foreground mb-1.5 block">Dificultad</Label>
                        <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Todas</SelectItem>
                            <SelectItem value="easy">Easy</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="hard">Hard</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </>
                  )}
                  {activeView === "student" && (
                    <>
                      <div className="flex-1 min-w-[250px]">
                        <Label className="text-xs text-muted-foreground mb-1.5 block">Buscar estudiante</Label>
                        <Input
                          placeholder="Nombre, apellido o correo..."
                          value={studentSearch}
                          onChange={(e) => setStudentSearch(e.target.value)}
                        />
                      </div>
                      <div className="min-w-[200px]">
                        <Label className="text-xs text-muted-foreground mb-1.5 block">Mostrar</Label>
                        <Select value={usageFilter} onValueChange={setUsageFilter}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Todos los estudiantes</SelectItem>
                            <SelectItem value="highusage">Solo con uso alto de IA</SelectItem>
                            <SelectItem value="topusers">Top 10 usuarios por uso</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </>
                  )}
                  {activeView === "team" && (
                    <>
                      <div className="flex-1 min-w-[220px]">
                        <Label className="text-xs text-muted-foreground mb-1.5 block">Equipo</Label>
                        <Select value={selectedTeam} onValueChange={setSelectedTeam}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Todos los equipos</SelectItem>
                            <SelectItem value="recursivos">Los Recursivos</SelectItem>
                            <SelectItem value="binary">Binary Masters</SelectItem>
                            <SelectItem value="coders">Code Warriors</SelectItem>
                            <SelectItem value="algo">AlgoRitmos</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </>
                  )}
                </div>
              </Card>
            )}

            {/* Tarjetas de métricas - Updated based on view */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              {activeView === "general" && (
                <>
                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <MessageSquare className="h-8 w-8 text-primary" />
                      <h3 className="text-sm font-medium text-muted-foreground">Total Interacciones</h3>
                    </div>
                    <p className="text-3xl font-bold text-foreground">1,247</p>
                    <p className="text-sm text-muted-foreground mt-1">En el último concurso</p>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <TrendingUp className="h-8 w-8 text-green-600" />
                      <h3 className="text-sm font-medium text-muted-foreground">Pistas Útiles</h3>
                    </div>
                    <p className="text-3xl font-bold text-foreground">892</p>
                    <p className="text-sm text-muted-foreground mt-1">71% del total</p>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <XCircle className="h-8 w-8 text-destructive" />
                      <h3 className="text-sm font-medium text-muted-foreground">Intentos Bloqueados</h3>
                    </div>
                    <p className="text-3xl font-bold text-foreground">42</p>
                    <p className="text-sm text-muted-foreground mt-1">Intentos de obtener solución</p>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Clock className="h-8 w-8 text-amber-500" />
                      <h3 className="text-sm font-medium text-muted-foreground">Tiempo Promedio</h3>
                    </div>
                    <p className="text-3xl font-bold text-foreground">3.2 min</p>
                    <p className="text-sm text-muted-foreground mt-1">Por conversación</p>
                  </Card>
                </>
              )}

              {activeView === "problem" && (
                <>
                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <MessageSquare className="h-8 w-8 text-primary" />
                      <h3 className="text-sm font-medium text-muted-foreground">Interacciones</h3>
                    </div>
                    <p className="text-3xl font-bold text-foreground">
                      {selectedProblem === "e" ? "387" : selectedProblem === "all" ? "1,247" : "213"}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      En{" "}
                      {selectedProblem === "all" ? "todos los problemas" : `problema ${selectedProblem.toUpperCase()}`}
                    </p>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Users className="h-8 w-8 text-blue-600" />
                      <h3 className="text-sm font-medium text-muted-foreground">% Equipos con IA</h3>
                    </div>
                    <p className="text-3xl font-bold text-foreground">{selectedProblem === "e" ? "79%" : "64%"}</p>
                    <p className="text-sm text-muted-foreground mt-1">Usaron el asistente</p>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <XCircle className="h-8 w-8 text-destructive" />
                      <h3 className="text-sm font-medium text-muted-foreground">Intentos Bloqueados</h3>
                    </div>
                    <p className="text-3xl font-bold text-foreground">{selectedProblem === "e" ? "18" : "42"}</p>
                    <p className="text-sm text-muted-foreground mt-1">En este problema</p>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <TrendingUp className="h-8 w-8 text-green-600" />
                      <h3 className="text-sm font-medium text-muted-foreground">Éxito post-IA</h3>
                    </div>
                    <p className="text-3xl font-bold text-foreground">{selectedProblem === "e" ? "45%" : "68%"}</p>
                    <p className="text-sm text-muted-foreground mt-1">Resolvieron tras pedir ayuda</p>
                  </Card>
                </>
              )}

              {activeView === "student" && (
                <>
                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <MessageSquare className="h-8 w-8 text-primary" />
                      <h3 className="text-sm font-medium text-muted-foreground">Interacciones</h3>
                    </div>
                    <p className="text-3xl font-bold text-foreground">24</p>
                    <p className="text-sm text-muted-foreground mt-1">De este estudiante</p>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <FileText className="h-8 w-8 text-blue-600" />
                      <h3 className="text-sm font-medium text-muted-foreground">% Envíos con IA</h3>
                    </div>
                    <p className="text-3xl font-bold text-foreground">58%</p>
                    <p className="text-sm text-muted-foreground mt-1">De sus envíos usaron IA</p>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <XCircle className="h-8 w-8 text-destructive" />
                      <h3 className="text-sm font-medium text-muted-foreground">Bloqueados</h3>
                    </div>
                    <p className="text-3xl font-bold text-foreground">2</p>
                    <p className="text-sm text-muted-foreground mt-1">Intentos de pedir solución</p>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <TrendingUp className="h-8 w-8 text-green-600" />
                      <h3 className="text-sm font-medium text-muted-foreground">Tasa de éxito</h3>
                    </div>
                    <p className="text-3xl font-bold text-foreground">75%</p>
                    <p className="text-sm text-muted-foreground mt-1">Resolvió tras pedir ayuda</p>
                  </Card>
                </>
              )}

              {activeView === "team" && (
                <>
                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <MessageSquare className="h-8 w-8 text-primary" />
                      <h3 className="text-sm font-medium text-muted-foreground">Interacciones</h3>
                    </div>
                    <p className="text-3xl font-bold text-foreground">
                      {selectedTeam === "recursivos" ? "96" : selectedTeam === "all" ? "1,247" : "64"}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">Del equipo</p>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <FileText className="h-8 w-8 text-blue-600" />
                      <h3 className="text-sm font-medium text-muted-foreground">% Problemas con IA</h3>
                    </div>
                    <p className="text-3xl font-bold text-foreground">
                      {selectedTeam === "recursivos" ? "71%" : "58%"}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">Usaron IA en estos problemas</p>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <BarChart3 className="h-8 w-8 text-purple-600" />
                      <h3 className="text-sm font-medium text-muted-foreground">Percentil de uso</h3>
                    </div>
                    <p className="text-3xl font-bold text-foreground">
                      {selectedTeam === "recursivos" ? "P75" : "P50"}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">Comparado con otros equipos</p>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <TrendingUp className="h-8 w-8 text-green-600" />
                      <h3 className="text-sm font-medium text-muted-foreground">Problemas resueltos</h3>
                    </div>
                    <p className="text-3xl font-bold text-foreground">{selectedTeam === "recursivos" ? "5" : "3.2"}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {selectedTeam === "recursivos" ? "Por encima de la media" : "Promedio"}
                    </p>
                  </Card>
                </>
              )}
            </div>

            {/* Gráfico de tipos de ayuda */}
            <Card className="p-6 mb-8">
              <h3 className="text-lg font-semibold text-foreground mb-6">Tipos de ayuda más solicitados</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-foreground">Explicación del enunciado</span>
                    <span className="text-sm font-semibold text-foreground">453</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: "45%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-foreground">Pistas conceptuales</span>
                    <span className="text-sm font-semibold text-foreground">389</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-green-600" style={{ width: "39%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-foreground">Revisión de errores</span>
                    <span className="text-sm font-semibold text-foreground">312</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500" style={{ width: "31%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-foreground">Análisis de complejidad</span>
                    <span className="text-sm font-semibold text-foreground">93</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-chart-2" style={{ width: "9%" }}></div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Problemas con más uso de IA - Updated table based on view */}
            <Card className="p-6 mb-8">
              <h3 className="text-lg font-semibold text-foreground mb-6">
                {activeView === "student"
                  ? "Problemas donde este estudiante usó más IA"
                  : activeView === "team"
                    ? "Problemas donde el equipo pidió más ayuda"
                    : "Problemas donde más se usó el asistente"}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50 border-b border-border">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Problema</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Interacciones</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                        {activeView === "student" || activeView === "team" ? "Mensajes" : "Estudiantes"}
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                        {activeView === "problem" ? "% Equipos con IA" : "Promedio msg"}
                      </th>
                      {activeView === "problem" && (
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Bloqueados</th>
                      )}
                      {activeView === "team" && (
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Tipo frecuente</th>
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr className="hover:bg-muted/50">
                      <td className="px-6 py-4">
                        <span className="font-medium text-foreground">Problema E: Grafos - camino más corto</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-foreground">387</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-foreground">38</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-foreground">{activeView === "problem" ? "79%" : "10.2"}</span>
                      </td>
                      {activeView === "problem" && (
                        <td className="px-6 py-4">
                          <span className="text-foreground">18</span>
                        </td>
                      )}
                      {activeView === "team" && (
                        <td className="px-6 py-4">
                          <Badge variant="outline">Pista conceptual</Badge>
                        </td>
                      )}
                    </tr>
                    <tr className="hover:bg-muted/50">
                      <td className="px-6 py-4">
                        <span className="font-medium text-foreground">Problema D: Árbol binario de búsqueda</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-foreground">298</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-foreground">42</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-foreground">{activeView === "problem" ? "68%" : "7.1"}</span>
                      </td>
                      {activeView === "problem" && (
                        <td className="px-6 py-4">
                          <span className="text-foreground">12</span>
                        </td>
                      )}
                      {activeView === "team" && (
                        <td className="px-6 py-4">
                          <Badge variant="outline">Explicación</Badge>
                        </td>
                      )}
                    </tr>
                    <tr className="hover:bg-muted/50">
                      <td className="px-6 py-4">
                        <span className="font-medium text-foreground">Problema C: Ordenamiento eficiente</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-foreground">213</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-foreground">39</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-foreground">{activeView === "problem" ? "52%" : "5.5"}</span>
                      </td>
                      {activeView === "problem" && (
                        <td className="px-6 py-4">
                          <span className="text-foreground">8</span>
                        </td>
                      )}
                      {activeView === "team" && (
                        <td className="px-6 py-4">
                          <Badge variant="outline">Revisión error</Badge>
                        </td>
                      )}
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card>

            <Card className="p-6 bg-blue-50 border-blue-200">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center">
                    <BarChart3 className="h-6 w-6 text-blue-700" />
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-blue-900 text-lg mb-1">Uso educativo de datos</h4>
                  <p className="text-sm text-blue-800 mb-4">
                    Análisis de aprendizaje y mejora curricular con protección de la privacidad.
                  </p>

                  {/* Three bullets with icons */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <GraduationCap className="h-5 w-5 text-blue-700 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-blue-900">Finalidad educativa</p>
                        <p className="text-sm text-blue-800">
                          Las métricas del asistente IA se utilizan para comprender mejor cómo aprenden los estudiantes
                          y mejorar problemas, concursos y cursos de programación.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Shield className="h-5 w-5 text-blue-700 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-blue-900">Privacidad y anonimización</p>
                        <p className="text-sm text-blue-800">
                          Los datos se agregan y anonimizan en reportes públicos. Solo el personal autorizado puede
                          acceder a conversaciones individuales con fines pedagógicos.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Building2 className="h-5 w-5 text-blue-700 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-blue-900">Cumplimiento y consentimiento</p>
                        <p className="text-sm text-blue-800">
                          El uso de datos cumple con las regulaciones de privacidad de la institución. El alumnado puede
                          revisar y gestionar sus preferencias en la sección de Configuración.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Hint about AI assistant */}
                  <p className="text-sm text-blue-700 mb-4 flex items-center gap-2">
                    <Sparkles className="h-4 w-4" />
                    Usa el asistente IA para profesores para generar resúmenes, informes y análisis basados en estas
                    métricas.
                  </p>

                  {/* Action buttons */}
                  <div className="flex flex-wrap gap-3 mb-4">
                    <Button size="sm" className="bg-blue-700 hover:bg-blue-800 text-white">
                      <Download className="h-4 w-4 mr-2" />
                      Exportar reporte completo
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="bg-white border-blue-300 text-blue-800 hover:bg-blue-50"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      Ver conversaciones individuales
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="bg-white border-blue-300 text-blue-800 hover:bg-blue-50"
                      onClick={() => setMainTab("chat")}
                    >
                      <Sparkles className="h-4 w-4 mr-2" />
                      Pedir informe al Asistente IA
                    </Button>
                  </div>

                  {/* Disclaimer */}
                  <p className="text-xs text-blue-700/80">
                    Los reportes y análisis generados respetan los filtros de concurso, fechas y nivel de detalle
                    seleccionados, así como las políticas de privacidad de la universidad.
                  </p>
                </div>
              </div>
            </Card>
          </>
        ) : (
          /* Professor AI Chat Panel */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chat panel */}
            <Card className="lg:col-span-2 flex flex-col h-[700px]">
              <div className="p-4 border-b border-border">
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Asistente IA para profesores / organizadores</h3>
                    <p className="text-xs text-muted-foreground">
                      Haz preguntas sobre concursos, equipos y uso de la IA. El asistente genera resúmenes y reportes a
                      partir de las métricas filtradas.
                    </p>
                  </div>
                </div>
                {/* Context indicator */}
                <div className="mt-3 px-3 py-2 bg-muted/50 rounded-md">
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium">Contexto actual:</span> {getFilterContext()}
                  </p>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="px-4 py-2 bg-amber-50 border-b border-amber-200">
                <p className="text-xs text-amber-800 flex items-center gap-2">
                  <AlertTriangle className="h-3 w-3" />
                  Este asistente está orientado a análisis de datos y generación de reportes. No ofrece soluciones de
                  problemas ni código de programación.
                </p>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {chatMessages.map((message, index) => (
                  <div key={index} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[85%] rounded-lg p-4 ${
                        message.type === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                      }`}
                    >
                      {message.type === "assistant" && (
                        <div className="flex items-center gap-2 mb-2">
                          <Sparkles className="h-4 w-4 text-primary" />
                          <span className="text-xs font-medium text-primary">Asistente IA</span>
                        </div>
                      )}
                      <p
                        className={`text-sm whitespace-pre-line ${message.type === "user" ? "text-primary-foreground" : "text-foreground"}`}
                      >
                        {message.content}
                      </p>
                      <span
                        className={`text-xs mt-2 block ${message.type === "user" ? "text-primary-foreground/70" : "text-muted-foreground"}`}
                      >
                        {message.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input area */}
              <div className="p-4 border-t border-border">
                {/* Shortcut buttons */}
                <div className="flex flex-wrap gap-2 mb-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs bg-transparent"
                    onClick={() => setChatInput("Dame un resumen del concurso actual.")}
                  >
                    Resumen del concurso
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs bg-transparent"
                    onClick={() => setChatInput("¿Cuáles fueron los problemas más difíciles?")}
                  >
                    Problemas más difíciles
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs bg-transparent"
                    onClick={() => setChatInput("Muéstrame qué equipos usaron más la IA.")}
                  >
                    Equipos con más uso de IA
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs bg-transparent"
                    onClick={() =>
                      setChatInput("Genera un borrador de informe para enviar a la coordinación académica.")
                    }
                  >
                    Generar borrador de informe
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Input
                    placeholder="Pregúntale al asistente sobre el rendimiento, equipos, problemas o uso de la IA..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button onClick={handleSendMessage}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>

            {/* Side panel with quick stats */}
            <div className="space-y-6">
              <Card className="p-4">
                <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Métricas rápidas
                </h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Total interacciones</span>
                    <span className="font-semibold text-foreground">1,247</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Equipos</span>
                    <span className="font-semibold text-foreground">48</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Estudiantes</span>
                    <span className="font-semibold text-foreground">136</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Tasa AC</span>
                    <span className="font-semibold text-foreground">68%</span>
                  </div>
                </div>
              </Card>

              <Card className="p-4">
                <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Sugerencias de preguntas
                </h4>
                <div className="space-y-2">
                  <button
                    className="w-full text-left p-2 rounded-md hover:bg-muted text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
                    onClick={() => setChatInput("¿Qué patrones de aprendizaje observas en los datos?")}
                  >
                    <ChevronRight className="h-3 w-3" />
                    Patrones de aprendizaje
                  </button>
                  <button
                    className="w-full text-left p-2 rounded-md hover:bg-muted text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
                    onClick={() => setChatInput("Compara el rendimiento entre equipos que usaron IA y los que no.")}
                  >
                    <ChevronRight className="h-3 w-3" />
                    Comparativa uso de IA
                  </button>
                  <button
                    className="w-full text-left p-2 rounded-md hover:bg-muted text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
                    onClick={() => setChatInput("¿Qué recomendaciones pedagógicas puedes darme?")}
                  >
                    <ChevronRight className="h-3 w-3" />
                    Recomendaciones pedagógicas
                  </button>
                  <button
                    className="w-full text-left p-2 rounded-md hover:bg-muted text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
                    onClick={() =>
                      setChatInput(
                        "Genera un informe de 1 página sobre el uso del asistente IA en el último concurso para anexarlo a un proyecto de investigación.",
                      )
                    }
                  >
                    <ChevronRight className="h-3 w-3" />
                    Informe para investigación
                  </button>
                </div>
              </Card>

              <Card className="p-4 bg-blue-50 border-blue-200">
                <h4 className="font-semibold text-blue-900 mb-2 text-sm">Sobre este asistente</h4>
                <p className="text-xs text-blue-800">
                  El asistente IA para profesores analiza datos agregados del concurso y genera reportes. Tiene acceso a
                  métricas de uso, rendimiento de equipos y estadísticas de problemas según los filtros seleccionados.
                </p>
              </Card>
            </div>
          </div>
        )}
      </div>
    )
  }

  // Vista de estudiante
  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Bot className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Asistente IA oficial</h1>
            <p className="text-muted-foreground">Historial y preferencias de ayuda</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Columna izquierda: Historial de conversaciones */}
        <Card className="lg:col-span-1">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold text-foreground">Historial de conversaciones</h3>
          </div>
          <div className="divide-y divide-border">
            {mockConversations.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation.id)}
                className={`w-full p-4 text-left hover:bg-muted/50 transition-colors ${
                  selectedConversation === conversation.id ? "bg-muted/50" : ""
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <p className="font-medium text-sm text-foreground line-clamp-2">{conversation.problemName}</p>
                  <MessageSquare className="h-4 w-4 text-muted-foreground flex-shrink-0 ml-2" />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{conversation.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/20">
                    {conversation.helpType}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{conversation.messagesCount} mensajes</span>
                </div>
              </button>
            ))}
          </div>
        </Card>

        {/* Columna derecha: Vista de conversación */}
        <Card className="lg:col-span-2">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold text-foreground">Conversación: Problema B - Búsqueda binaria</h3>
            <p className="text-sm text-muted-foreground">2025-02-08 15:20</p>
          </div>
          <div className="p-6 space-y-4 max-h-[500px] overflow-y-auto">
            {mockMessages.map((message, index) => (
              <div key={index} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-lg p-4 ${
                    message.type === "user"
                      ? "bg-primary text-primary-foreground"
                      : message.blocked
                        ? "bg-destructive/10 border border-destructive/20"
                        : "bg-muted"
                  }`}
                >
                  {message.blocked && (
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      <span className="text-xs font-semibold text-destructive">Solicitud bloqueada</span>
                    </div>
                  )}
                  <p className={`text-sm ${message.type === "user" ? "text-primary-foreground" : "text-foreground"}`}>
                    {message.content}
                  </p>
                  <span
                    className={`text-xs mt-2 block ${message.type === "user" ? "text-primary-foreground/70" : "text-muted-foreground"}`}
                  >
                    {message.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Preferencias personales */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">Preferencias del Asistente IA</h3>
        <div className="space-y-6 max-w-2xl">
          <div className="space-y-3">
            <Label htmlFor="hint-intensity">Intensidad de pistas</Label>
            <Select value={hintIntensity} onValueChange={setHintIntensity}>
              <SelectTrigger id="hint-intensity">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="minimal">Mínima - Solo preguntas guía</SelectItem>
                <SelectItem value="normal">Normal - Pistas conceptuales equilibradas</SelectItem>
                <SelectItem value="high">Alta - Explicaciones más detalladas</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">
              Controla cuánta información te proporciona el asistente en sus respuestas
            </p>
          </div>

          <div className="space-y-3">
            <Label htmlFor="language">Idioma preferido</Label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger id="language">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="es">Español</SelectItem>
                <SelectItem value="en">Inglés</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900">
              <strong>Importante:</strong> El asistente está diseñado para apoyar tu aprendizaje, no para darte
              soluciones completas. Todas las interacciones son registradas con fines educativos y se mantienen de
              manera confidencial.
            </p>
          </div>

          <div className="flex justify-end">
            <Button>Guardar preferencias</Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
