import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Crown } from "lucide-react"

const members = [
  {
    id: 1,
    name: "María González",
    email: "maria.gonzalez@universidad.edu",
    role: "captain",
    joined: "15 ene 2026",
    contributions: 12,
  },
  {
    id: 2,
    name: "Juan Pérez",
    email: "juan.perez@universidad.edu",
    role: "member",
    joined: "15 ene 2026",
    contributions: 8,
  },
  {
    id: 3,
    name: "Ana Martínez",
    email: "ana.martinez@universidad.edu",
    role: "member",
    joined: "16 ene 2026",
    contributions: 15,
  },
  {
    id: 4,
    name: "Carlos López",
    email: "carlos.lopez@universidad.edu",
    role: "member",
    joined: "16 ene 2026",
    contributions: 5,
  },
]

export function TeamMembers() {
  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-foreground">Miembros del equipo</h3>
        <Badge variant="secondary">{members.length} miembros</Badge>
      </div>

      <div className="space-y-3">
        {members.map((member) => (
          <Card key={member.id} className="p-4 hover:shadow-sm transition-shadow">
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-foreground">{member.name}</h4>
                  {member.role === "captain" && (
                    <Badge variant="outline" className="border-warning text-warning">
                      <Crown className="h-3 w-3 mr-1" />
                      Capitán
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{member.email}</p>
              </div>

              <div className="text-right">
                <p className="text-sm font-medium text-foreground">{member.contributions} interacciones con IA</p>
                <p className="text-xs text-muted-foreground">Se unió el {member.joined}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Card>
  )
}
