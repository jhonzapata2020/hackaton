"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Settings, User, Bell, Bot, Shield, FileText, Upload } from "lucide-react"

interface SettingsViewProps {
  role: "student" | "professor"
}

export function SettingsView({ role }: SettingsViewProps) {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Settings className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Configuración</h1>
            <p className="text-muted-foreground">
              {role === "student"
                ? "Gestiona tu perfil y preferencias de la plataforma"
                : "Gestiona políticas del concurso y configuración avanzada"}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Sección: Perfil */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <User className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-semibold text-foreground">Perfil</h2>
          </div>

          <div className="space-y-6">
            {/* Avatar */}
            <div className="flex items-center gap-6">
              <Avatar className="h-24 w-24">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl">MC</AvatarFallback>
              </Avatar>
              <div>
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Upload className="h-4 w-4" />
                  Cambiar imagen
                </Button>
                <p className="text-sm text-muted-foreground mt-2">JPG, PNG o GIF. Máximo 2MB.</p>
              </div>
            </div>

            {/* Campos del perfil */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="first-name">Nombre</Label>
                <Input id="first-name" defaultValue="María" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="last-name">Apellido</Label>
                <Input id="last-name" defaultValue="Castro" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Correo institucional</Label>
              <Input id="email" type="email" defaultValue="maria.castro@unad.edu.co" disabled />
              <p className="text-sm text-muted-foreground">El correo institucional no se puede modificar</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="university">Universidad</Label>
              <Input id="university" defaultValue="Universidad Nacional Abierta y a Distancia - UNAD" disabled />
            </div>

            {role === "professor" && (
              <div className="space-y-2">
                <Label htmlFor="department">Departamento / Facultad</Label>
                <Input id="department" defaultValue="Escuela de Ciencias Básicas, Tecnología e Ingeniería" />
              </div>
            )}
          </div>
        </Card>

        {/* Sección: Preferencias de la plataforma */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <Settings className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-semibold text-foreground">Preferencias de la plataforma</h2>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="interface-language">Idioma de la interfaz</Label>
              <Select defaultValue="es">
                <SelectTrigger id="interface-language">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="es">Español</SelectItem>
                  <SelectItem value="en">Inglés</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="time-format">Formato de hora</Label>
              <Select defaultValue="24h">
                <SelectTrigger id="time-format">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="24h">24 horas (14:30)</SelectItem>
                  <SelectItem value="12h">12 horas (2:30 PM)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="timezone">Zona horaria</Label>
              <Select defaultValue="america-bogota">
                <SelectTrigger id="timezone">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="america-bogota">América/Bogotá (GMT-5)</SelectItem>
                  <SelectItem value="america-mexico">América/Ciudad de México (GMT-6)</SelectItem>
                  <SelectItem value="america-ny">América/Nueva York (GMT-5)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Sección: Notificaciones */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <Bell className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-semibold text-foreground">Notificaciones</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="notif-contest-start">Inicio de concurso</Label>
                <p className="text-sm text-muted-foreground">Recibir notificación cuando comience un concurso</p>
              </div>
              <Switch id="notif-contest-start" defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="notif-time-reminder">Recordatorio de tiempo restante</Label>
                <p className="text-sm text-muted-foreground">Alertas cuando quede poco tiempo en el concurso</p>
              </div>
              <Switch id="notif-time-reminder" defaultChecked />
            </div>

            {role === "student" && (
              <>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="notif-new-problems">Nuevos problemas sugeridos</Label>
                    <p className="text-sm text-muted-foreground">
                      Notificarme cuando haya problemas recomendados para mí
                    </p>
                  </div>
                  <Switch id="notif-new-problems" defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="notif-ai-summary">Resumen semanal del asistente IA</Label>
                    <p className="text-sm text-muted-foreground">
                      Recibir estadísticas de uso del asistente cada semana
                    </p>
                  </div>
                  <Switch id="notif-ai-summary" />
                </div>
              </>
            )}

            {role === "professor" && (
              <>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="notif-new-submissions">Nuevos envíos en concursos activos</Label>
                    <p className="text-sm text-muted-foreground">
                      Alertas de actividad en concursos que estoy organizando
                    </p>
                  </div>
                  <Switch id="notif-new-submissions" />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="notif-contest-end">Finalización de concurso</Label>
                    <p className="text-sm text-muted-foreground">Notificarme cuando termine un concurso</p>
                  </div>
                  <Switch id="notif-contest-end" defaultChecked />
                </div>
              </>
            )}
          </div>
        </Card>

        {/* Sección: Preferencias del Asistente IA (estudiante) */}
        {role === "student" && (
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <Bot className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Preferencias del Asistente IA</h2>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="hint-level">Intensidad de pistas</Label>
                <Select defaultValue="normal">
                  <SelectTrigger id="hint-level">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="minimal">Mínima - Solo preguntas guía</SelectItem>
                    <SelectItem value="normal">Normal - Pistas conceptuales equilibradas</SelectItem>
                    <SelectItem value="detailed">Alta - Explicaciones más detalladas</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-muted-foreground">
                  Controla cuánta información te proporciona el asistente en sus respuestas
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="ai-language">Idioma de respuestas del asistente</Label>
                <Select defaultValue="es">
                  <SelectTrigger id="ai-language">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="en">Inglés</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <p className="text-sm text-foreground">
                  <strong>Recordatorio:</strong> El asistente está diseñado para apoyar tu aprendizaje, no para darte
                  soluciones completas. Todas las interacciones son registradas con fines educativos.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Sección: Ajustes de concursos por defecto (profesor) */}
        {role === "professor" && (
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Ajustes de concursos por defecto</h2>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="default-duration">Duración estándar de nuevos concursos</Label>
                <Select defaultValue="4h">
                  <SelectTrigger id="default-duration">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2h">2 horas</SelectItem>
                    <SelectItem value="3h">3 horas</SelectItem>
                    <SelectItem value="4h">4 horas</SelectItem>
                    <SelectItem value="5h">5 horas</SelectItem>
                    <SelectItem value="custom">Personalizado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="default-mode">Modalidad por defecto</Label>
                <Select defaultValue="team">
                  <SelectTrigger id="default-mode">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="individual">Individual</SelectItem>
                    <SelectItem value="team">Equipos</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label>Lenguajes permitidos por defecto</Label>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="default-python" defaultChecked className="rounded accent-primary" />
                    <label htmlFor="default-python" className="text-sm text-foreground">
                      Python 3
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="default-cpp" defaultChecked className="rounded accent-primary" />
                    <label htmlFor="default-cpp" className="text-sm text-foreground">
                      C++17
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="default-csharp" defaultChecked className="rounded accent-primary" />
                    <label htmlFor="default-csharp" className="text-sm text-foreground">
                      C#
                    </label>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="scoreboard-policy">Política de scoreboard</Label>
                <Select defaultValue="always-visible">
                  <SelectTrigger id="scoreboard-policy">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="always-visible">Siempre visible</SelectItem>
                    <SelectItem value="freeze-last-hour">Congelar última hora</SelectItem>
                    <SelectItem value="hidden-until-end">Oculto hasta el final</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>
        )}

        {/* Sección: Políticas del Asistente IA (profesor) */}
        {role === "professor" && (
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <Bot className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Políticas del Asistente IA</h2>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="allow-ai">Permitir uso de Asistente IA en concursos por defecto</Label>
                  <p className="text-sm text-muted-foreground">Los estudiantes podrán usar el asistente IA oficial</p>
                </div>
                <Switch id="allow-ai" defaultChecked />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ai-restriction-level">Nivel de restricción del asistente</Label>
                <Select defaultValue="medium">
                  <SelectTrigger id="ai-restriction-level">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Bajo - Explicaciones detalladas permitidas</SelectItem>
                    <SelectItem value="medium">Medio - Solo pistas conceptuales</SelectItem>
                    <SelectItem value="high">Alto - Mínima ayuda, máxima restricción</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-muted-foreground">
                  Define cuánta ayuda puede proporcionar el asistente en los concursos
                </p>
              </div>

              <div className="space-y-3">
                <Label>Funcionalidades permitidas por defecto</Label>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="allow-hints" defaultChecked className="rounded accent-primary" />
                    <label htmlFor="allow-hints" className="text-sm text-foreground">
                      Solo pistas conceptuales (recomendado)
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="allow-debug" defaultChecked className="rounded accent-primary" />
                    <label htmlFor="allow-debug" className="text-sm text-foreground">
                      Permitir ayuda en debugging (sin mostrar solución)
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="block-code" defaultChecked className="rounded accent-primary" />
                    <label htmlFor="block-code" className="text-sm text-foreground">
                      Bloquear cualquier sugerencia de código literal
                    </label>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
                <p className="text-sm text-foreground">
                  <strong>Nota importante:</strong> Todas las interacciones con el asistente IA son registradas y pueden
                  ser revisadas. Esto ayuda a garantizar la integridad académica y permite análisis educativo.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Sección: Reportes y exportación (profesor) */}
        {role === "professor" && (
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Reportes y exportación</h2>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Exporta datos de concursos y estadísticas para análisis académico e investigación educativa.
              </p>

              <div className="flex flex-wrap gap-3">
                <Button variant="outline" className="bg-transparent">
                  Exportar datos de concursos (CSV)
                </Button>
                <Button variant="outline" className="bg-transparent">
                  Exportar estadísticas de uso de IA (PDF)
                </Button>
                <Button variant="outline" className="bg-transparent">
                  Exportar rendimiento de estudiantes
                </Button>
              </div>

              <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <p className="text-sm text-foreground">
                  Los datos exportados son anónimos en reportes agregados y cumplen con todas las regulaciones de
                  privacidad y protección de datos personales de la UNAD.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Botones de acción */}
        <div className="flex justify-end gap-3 pt-4">
          <Button variant="outline" className="bg-transparent">
            Cancelar
          </Button>
          <Button>Guardar cambios</Button>
        </div>
      </div>
    </div>
  )
}
