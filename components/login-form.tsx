"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Mail, Lock, Eye, EyeOff, AlertCircle, Zap } from "lucide-react"
import { useAuth } from "./auth-provider"
import { toast } from "@/hooks/use-toast"

export function LoginForm() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const { login } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Simulate a brief loading delay for better UX
    await new Promise((resolve) => setTimeout(resolve, 800))

    const success = login(username, password)

    if (success) {
      toast({
        title: "Access Granted",
        description: "Welcome to the Attendance Email Automation system!",
      })
    } else {
      setError("Access Denied. Invalid credentials.")
      toast({
        title: "Access Denied",
        description: "Invalid credentials. Please verify your access codes.",
        variant: "destructive",
      })
    }

    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-background tech-grid flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 hexagon animate-float opacity-20"></div>
        <div
          className="absolute top-40 right-32 hexagon animate-float opacity-30"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-32 left-40 hexagon animate-float opacity-25"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-20 right-20 hexagon animate-float opacity-20"
          style={{ animationDelay: "0.5s" }}
        ></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="p-4 glass-card rounded-2xl hover-glow">
                <Zap className="h-10 w-10 neon-blue" />
              </div>
              <div className="absolute -top-1 -right-1 status-dot status-online"></div>
            </div>
          </div>
          <h1 className="text-4xl font-orbitron font-bold neon-blue mb-2 tracking-wider">ATTENDANCE EMAIL</h1>
          <p className="text-muted-foreground font-rajdhani text-lg">SECURE ACCESS PORTAL</p>
          <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-neon-blue to-transparent mx-auto mt-4"></div>
        </div>

        {/* Login Card */}
        <Card className="glass-card border-0 shadow-2xl scan-line">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl font-orbitron neon-green tracking-wide">COORDINATOR ACCESS</CardTitle>
            <CardDescription className="text-muted-foreground font-rajdhani">
              Enter your security credentials
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username Field */}
              <div className="space-y-2">
                <Label htmlFor="username" className="font-rajdhani font-medium neon-blue">
                  USERNAME
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 neon-blue" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="coordinator@acc"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-10 glass-input border-0 focus:ring-2 focus:ring-neon-blue font-rajdhani"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password" className="font-rajdhani font-medium neon-blue">
                  PASSWORD
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 neon-blue" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter access code"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 glass-input border-0 focus:ring-2 focus:ring-neon-blue font-rajdhani"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 neon-blue hover:neon-purple transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="flex items-center gap-2 p-3 glass-card border border-red-500/30 rounded-lg">
                  <AlertCircle className="h-4 w-4 text-red-400" />
                  <span className="text-sm text-red-400 font-rajdhani">{error}</span>
                </div>
              )}

              {/* Login Button */}
              <Button
                type="submit"
                disabled={isLoading || !username || !password}
                className="w-full bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-purple hover:to-neon-blue text-black font-orbitron font-bold py-3 hover-glow transition-all duration-300 disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black"></div>
                    AUTHENTICATING...
                  </div>
                ) : (
                  "INITIALIZE ACCESS"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-muted-foreground font-rajdhani">
          <p>© 2024 ATTENDANCE EMAIL AUTOMATION SYSTEM</p>
          <p className="neon-green">SECURE • AUTOMATED • EFFICIENT</p>
        </div>
      </div>
    </div>
  )
}
