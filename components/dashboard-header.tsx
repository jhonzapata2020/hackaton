"use client"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bot, ChevronDown } from "lucide-react"
import Link from "next/link"

interface DashboardHeaderProps {
  role: "student" | "professor"
  onRoleChange: (role: "student" | "professor") => void
  title?: string
}

export function DashboardHeader({ role, onRoleChange, title }: DashboardHeaderProps) {
  return (
    <header className="flex items-center justify-between border-b border-border bg-card px-6 py-4">
      <div className="flex items-center gap-6">
        {title && <h1 className="text-lg font-semibold text-foreground">{title}</h1>}
      </div>

      {/* Center - Role selector */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">Ver dashboard como:</span>
        <Select value={role} onValueChange={(value) => onRoleChange(value as "student" | "professor")}>
          <SelectTrigger className="w-[200px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="student">Estudiante</SelectItem>
            <SelectItem value="professor">Profesor / Organizador</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Right - User actions */}
      <div className="flex items-center gap-4">
        <Button variant="outline" className="gap-2 bg-transparent border-primary/30 hover:bg-primary/5" asChild>
          <Link href="/assistant">
            <Bot className="h-4 w-4 text-primary" />
            <span className="text-foreground">Asistente IA oficial</span>
          </Link>
        </Button>

        {/* User menu with UNAD reference */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="gap-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary text-primary-foreground text-sm">MC</AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start">
                <span className="text-sm font-medium text-foreground">María Castro</span>
                <span className="text-xs text-muted-foreground">UNAD</span>
              </div>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Mi cuenta</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/settings">Mi perfil</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/settings">Configuración</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">Cerrar sesión</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
