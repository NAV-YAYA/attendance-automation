"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StudentEntry, type Student } from "@/components/student-entry"
import { TimeRangePicker } from "@/components/time-range-picker"
import { Trash2, Plus, Users, Cpu } from "lucide-react"

export interface Section {
  id: string
  name: string
  subject: string
  facultyName: string
  facultyId: string
  classTimeRange: { start: string; end: string }
  students: Student[]
}

interface SectionEntryProps {
  section: Section
  onUpdate: (id: string, field: keyof Omit<Section, "id" | "students">, value: any) => void
  onUpdateStudent: (sectionId: string, studentId: string, field: keyof Omit<Student, "id">, value: string) => void
  onAddStudent: (sectionId: string) => void
  onRemoveStudent: (sectionId: string, studentId: string) => void
  onRemove: (id: string) => void
  canRemove: boolean
  sectionIndex: number
}

export function SectionEntry({
  section,
  onUpdate,
  onUpdateStudent,
  onAddStudent,
  onRemoveStudent,
  onRemove,
  canRemove,
  sectionIndex,
}: SectionEntryProps) {
  const studentsWithNames = section.students.filter((student) => student.name.trim())

  return (
    <Card className="glass-card border-0 shadow-2xl">
      <CardHeader className="bg-gradient-to-r from-neon-green/20 to-neon-purple/20 rounded-t-lg border-b border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="h-5 w-5 neon-green" />
            <CardTitle className="font-orbitron neon-green tracking-wide">Section {sectionIndex + 1}</CardTitle>
          </div>
          {canRemove && (
            <Button
              onClick={() => onRemove(section.id)}
              variant="outline"
              size="sm"
              className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-500 hover-glow-purple"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4 pt-6">
        {/* Section Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="font-rajdhani font-medium neon-blue">Section Name *</Label>
            <Input
              placeholder="CSE-C"
              value={section.name}
              onChange={(e) => onUpdate(section.id, "name", e.target.value)}
              className="glass-input border-0 focus:ring-2 focus:ring-neon-blue font-rajdhani"
            />
          </div>
          <div className="space-y-2">
            <Label className="font-rajdhani font-medium neon-blue">Subject</Label>
            <Input
              placeholder="CSE301 PYTHON LECTURE"
              value={section.subject}
              onChange={(e) => onUpdate(section.id, "subject", e.target.value)}
              className="glass-input border-0 focus:ring-2 focus:ring-neon-blue font-rajdhani"
            />
          </div>
        </div>

        {/* Faculty Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="font-rajdhani font-medium neon-blue">Faculty Name</Label>
            <Input
              placeholder="Dr. Aditya Tiwari"
              value={section.facultyName}
              onChange={(e) => onUpdate(section.id, "facultyName", e.target.value)}
              className="glass-input border-0 focus:ring-2 focus:ring-neon-blue font-rajdhani"
            />
          </div>
          <div className="space-y-2">
            <Label className="font-rajdhani font-medium neon-blue">Faculty ID</Label>
            <Input
              placeholder="8749023"
              value={section.facultyId}
              onChange={(e) => onUpdate(section.id, "facultyId", e.target.value)}
              className="glass-input border-0 focus:ring-2 focus:ring-neon-blue font-rajdhani"
            />
          </div>
        </div>

        {/* Class Time */}
        <div className="space-y-2">
          <Label className="font-rajdhani font-medium neon-blue">Class Time Range</Label>
          <TimeRangePicker
            startTime={section.classTimeRange.start}
            endTime={section.classTimeRange.end}
            onTimeRangeChange={(start, end) => onUpdate(section.id, "classTimeRange", { start, end })}
            placeholder="Select class time range"
          />
        </div>

        {/* Students Section */}
        <div className="border-t border-white/10 pt-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 neon-green" />
              <h4 className="font-orbitron font-bold neon-green tracking-wide">
                Students ({studentsWithNames.length})
              </h4>
            </div>
            <Button
              onClick={() => onAddStudent(section.id)}
              variant="outline"
              size="sm"
              className="border-neon-blue/30 text-neon-blue hover:bg-neon-blue/10 font-rajdhani hover-glow"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Student
            </Button>
          </div>

          <div className="space-y-3">
            {section.students.map((student) => (
              <StudentEntry
                key={student.id}
                student={student}
                onUpdate={(studentId, field, value) => onUpdateStudent(section.id, studentId, field, value)}
                onRemove={(studentId) => onRemoveStudent(section.id, studentId)}
                canRemove={section.students.length > 1}
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
