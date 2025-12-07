import { Clock, Trophy, User, Sparkles, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function ContestHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-card px-6">
      {/* Logo y nombre del concurso */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-sm font-semibold leading-tight">Hackatón Piloto – Universidad XYZ 2026</h1>
          </div>
        </div>
      </div>

      {/* Centro: Tiempo restante y badge de IA */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-lg bg-warning/10 px-4 py-2 border border-warning/20">
          <Clock className="h-5 w-5 text-warning" />
          <span className="text-lg font-mono font-semibold text-warning-foreground">02:13:45</span>
          <span className="text-xs text-muted-foreground">restante</span>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-1.5 border border-primary/20">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-xs font-medium text-primary">Asistente IA oficial</span>
        </div>
      </div>

      {/* Usuario */}
      <div className="flex items-center gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary text-primary-foreground text-sm">JD</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium">Juan Díaz</span>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              Mi perfil
            </DropdownMenuItem>
            <DropdownMenuItem>Cerrar sesión</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
