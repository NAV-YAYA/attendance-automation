"use client"

import type { ReactNode } from "react"
import { useAuth } from "./auth-provider"
import { LoginForm } from "./login-form"
import { Button } from "@/components/ui/button"
import { LogOut, User, Shield, Activity } from "lucide-react"
import { toast } from "@/hooks/use-toast"

interface ProtectedLayoutProps {
  children: ReactNode
}

export function ProtectedLayout({ children }: ProtectedLayoutProps) {
  const { isAuthenticated, logout } = useAuth()

  const handleLogout = () => {
    logout()
    toast({
      title: "Session Terminated",
      description: "You have been securely logged out.",
    })
  }

  if (!isAuthenticated) {
    return <LoginForm />
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Cyber Header */}
      <div className="glass-card border-b border-white/10 shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 neon-green" />
              <span className="font-orbitron font-bold neon-blue tracking-wider">SECURE SESSION</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-rajdhani">
              <User className="h-4 w-4 neon-blue" />
              <span className="text-foreground">coordinator@acc</span>
              <div className="status-dot status-online ml-2"></div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm font-rajdhani">
              <Activity className="h-4 w-4 neon-green animate-pulse" />
              <span className="neon-green">SYSTEM ONLINE</span>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-500 font-rajdhani hover-glow-purple bg-transparent"
            >
              <LogOut className="h-4 w-4 mr-2" />
              TERMINATE
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      {children}
    </div>
  )
}
