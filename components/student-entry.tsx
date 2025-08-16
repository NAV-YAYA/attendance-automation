"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Trash2 } from "lucide-react"

export interface Student {
  id: string
  name: string
  studentId: string
}

interface StudentEntryProps {
  student: Student
  onUpdate: (id: string, field: keyof Omit<Student, "id">, value: string) => void
  onRemove: (id: string) => void
  canRemove: boolean
}

export function StudentEntry({ student, onUpdate, onRemove, canRemove }: StudentEntryProps) {
  return (
    <div className="flex items-end gap-3 p-4 glass-card rounded-lg border border-white/10">
      <div className="flex-1 space-y-2">
        <Label className="font-rajdhani font-medium neon-purple text-sm">Student Name *</Label>
        <Input
          placeholder="Aditya Tiwari"
          value={student.name}
          onChange={(e) => onUpdate(student.id, "name", e.target.value)}
          className="glass-input border-0 focus:ring-2 focus:ring-neon-purple font-rajdhani"
        />
      </div>
      <div className="flex-1 space-y-2">
        <Label className="font-rajdhani font-medium neon-purple text-sm">Student ID</Label>
        <Input
          placeholder="A60205224097"
          value={student.studentId}
          onChange={(e) => onUpdate(student.id, "studentId", e.target.value)}
          className="glass-input border-0 focus:ring-2 focus:ring-neon-purple font-rajdhani"
        />
      </div>
      {canRemove && (
        <Button
          onClick={() => onRemove(student.id)}
          variant="outline"
          size="sm"
          className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-500 hover-glow-purple"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      )}
    </div>
  )
}
