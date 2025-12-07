import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Trophy, Copy, UserPlus } from "lucide-react"

export function TeamInfo() {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
              <Users className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">Los Recursivos</h2>
              <p className="text-sm text-muted-foreground">Creado el 15 de enero de 2026</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="border-primary text-primary">
              <Trophy className="h-3 w-3 mr-1" />
              Posición #12
            </Badge>
            <Badge variant="secondary">3 problemas resueltos</Badge>
            <Badge variant="secondary">4 miembros</Badge>
          </div>

          <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
            <span className="text-sm font-mono text-foreground">TEAM-REC-2026</span>
            <Button variant="ghost" size="sm" className="h-7 px-2">
              <Copy className="h-3 w-3" />
            </Button>
            <span className="text-xs text-muted-foreground">Código de invitación</span>
          </div>
        </div>

        <Button>
          <UserPlus className="h-4 w-4 mr-2" />
          Invitar miembro
        </Button>
      </div>
    </Card>
  )
}
