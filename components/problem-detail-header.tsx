import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Users } from "lucide-react"
import Link from "next/link"

export function ProblemDetailHeader() {
  return (
    <header className="border-b border-border bg-card px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/problems">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver a Problemas
            </Button>
          </Link>
          <div className="h-6 w-px bg-border" />
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-semibold text-foreground">P001: Camino más corto en grafo</h1>
            <Badge variant="outline" className="border-warning text-warning">
              Medium
            </Badge>
          </div>
        </div>

        {/* Indicador de equipo */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-lg border border-primary/20">
            <Users className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Equipo: Los Recursivos</span>
          </div>
          <Link href="/team">
            <Button variant="outline" size="sm">
              Ver equipo
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
