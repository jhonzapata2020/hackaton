"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Trophy, FileCode, Send, Bot, Settings, Users } from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Concursos", href: "/contests", icon: Trophy },
  { name: "Problemas", href: "/problems", icon: FileCode },
  { name: "Mis envíos", href: "/submissions", icon: Send, professorName: "Envíos de estudiantes" },
  { name: "Equipo", href: "/team", icon: Users, professorName: "Equipos" },
  { name: "Asistente IA", href: "/assistant", icon: Bot },
  { name: "Configuración", href: "/settings", icon: Settings },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r border-border bg-card flex flex-col">
      <div className="px-5 py-5 border-b border-border">
        {/* UNAD Logo placeholder - represents the official logo */}
        <div className="flex items-center gap-3 mb-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <span className="text-primary-foreground font-bold text-sm">U</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-foreground leading-tight">Universidad Nacional</span>
            <span className="text-xs font-semibold text-foreground leading-tight">Abierta y a Distancia</span>
          </div>
        </div>
        {/* Platform name */}
        <div className="flex items-center gap-2 pl-1">
          <Trophy className="h-4 w-4 text-primary" />
          <span className="text-sm font-bold text-foreground">Hackatón IA Judge</span>
        </div>
      </div>

      {/* Navegación */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href))
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              <Icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="px-5 py-4 border-t border-border">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Bot className="h-4 w-4 text-primary" />
          <span>IA responsable activada</span>
        </div>
      </div>
    </aside>
  )
}
