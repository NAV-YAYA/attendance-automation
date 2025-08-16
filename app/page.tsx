"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Moon, Sun, Send, Eye, Copy, Plus, Zap, Cpu } from "lucide-react"
import { useTheme } from "next-themes"
import { toast } from "@/hooks/use-toast"
import { sendAttendanceEmail } from "./actions"
import { DateTimePicker } from "@/components/date-time-picker"
import { TimeRangePicker } from "@/components/time-range-picker"
import { SectionEntry, type Section } from "@/components/section-entry"
import type { Student } from "@/components/student-entry"
import { ProtectedLayout } from "@/components/protected-layout"
import { format } from "date-fns"

interface FormData {
  coordinatorEmail: string
  activityDate: Date | undefined
  activityTimeRange: { start: string; end: string }
  purpose: string
  sections: Section[]
}

function AttendanceEmailAppContent() {
  const { theme, setTheme } = useTheme()
  const [formData, setFormData] = useState<FormData>({
    coordinatorEmail: "",
    activityDate: undefined,
    activityTimeRange: { start: "", end: "" },
    purpose: "",
    sections: [
      {
        id: "1",
        name: "",
        subject: "",
        facultyName: "",
        facultyId: "",
        classTimeRange: { start: "", end: "" },
        students: [{ id: "1", name: "", studentId: "" }],
      },
    ],
  })
  const [showPreview, setShowPreview] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (field: keyof Omit<FormData, "sections">, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const addSection = () => {
    const newSection: Section = {
      id: Date.now().toString(),
      name: "",
      subject: "",
      facultyName: "",
      facultyId: "",
      classTimeRange: { start: "", end: "" },
      students: [{ id: Date.now().toString() + "_student", name: "", studentId: "" }],
    }
    setFormData((prev) => ({
      ...prev,
      sections: [...prev.sections, newSection],
    }))
  }

  const updateSection = (id: string, field: keyof Omit<Section, "id" | "students">, value: any) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) => (section.id === id ? { ...section, [field]: value } : section)),
    }))
  }

  const removeSection = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.filter((section) => section.id !== id),
    }))
  }

  const addStudent = (sectionId: string) => {
    const newStudent: Student = {
      id: Date.now().toString(),
      name: "",
      studentId: "",
    }
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId ? { ...section, students: [...section.students, newStudent] } : section,
      ),
    }))
  }

  const updateStudent = (sectionId: string, studentId: string, field: keyof Omit<Student, "id">, value: string) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              students: section.students.map((student) =>
                student.id === studentId ? { ...student, [field]: value } : student,
              ),
            }
          : section,
      ),
    }))
  }

  const removeStudent = (sectionId: string, studentId: string) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? { ...section, students: section.students.filter((student) => student.id !== studentId) }
          : section,
      ),
    }))
  }

  const formatDateForEmail = (date: Date | undefined) => {
    if (!date) return ""
    return format(date, "MMMM d, yyyy")
  }

  const formatTimeRangeForEmail = (timeRange: { start: string; end: string }) => {
    if (!timeRange.start || !timeRange.end) return ""
    return `${timeRange.start} - ${timeRange.end}`
  }

  const generateEmailContent = () => {
    const activityDateStr = formatDateForEmail(formData.activityDate)
    const activityTimeStr = formatTimeRangeForEmail(formData.activityTimeRange)

    const sectionsWithStudents = formData.sections.filter((section) =>
      section.students.some((student) => student.name.trim()),
    )

    let emailContent = `Dear Coordinator,

This is to certify that the following students were on duty for the activity mentioned below:

Activity Date and Time: ${activityDateStr}${activityTimeStr ? ` & ${activityTimeStr}` : ""}
Purpose: ${formData.purpose}

The following classes will be covered:

`

    sectionsWithStudents.forEach((section, index) => {
      const studentsWithNames = section.students.filter((student) => student.name.trim())
      const studentsList = studentsWithNames
        .map((student) => `${student.name}${student.studentId ? ` (${student.studentId})` : ""}`)
        .join(", ")

      const classTimeStr = formatTimeRangeForEmail(section.classTimeRange)

      emailContent += `${index + 1}. Section: ${section.name}
   Students: ${studentsList}
   Subject: ${section.subject}
   Faculty: ${section.facultyName}${section.facultyId ? ` [${section.facultyId}]` : ""}
   Time: ${classTimeStr}

`
    })

    emailContent += "Thank you."

    return emailContent
  }

  const handleSendEmail = async () => {
    const sectionsWithStudents = formData.sections.filter((section) =>
      section.students.some((student) => student.name.trim()),
    )

    const totalStudents = sectionsWithStudents.reduce(
      (total, section) => total + section.students.filter((student) => student.name.trim()).length,
      0,
    )

    if (!formData.coordinatorEmail || sectionsWithStudents.length === 0 || !formData.purpose) {
      toast({
        title: "Missing Information",
        description: "Please complete all required fields before transmission.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    try {
      const result = await sendAttendanceEmail({
        to: formData.coordinatorEmail,
        subject: `Off-Duty Attendance Certification - ${sectionsWithStudents.length} sections (${totalStudents} students)`,
        content: generateEmailContent(),
      })

      if (result.success) {
        toast({
          title: result.demo ? "Demo Mode Active" : "Email Sent Successfully",
          description: result.demo
            ? "Data logged to console (configure Resend for live transmission)"
            : `Attendance data transmitted for ${sectionsWithStudents.length} sections with ${totalStudents} students.`,
        })
        // Reset form
        setFormData({
          coordinatorEmail: "",
          activityDate: undefined,
          activityTimeRange: { start: "", end: "" },
          purpose: "",
          sections: [
            {
              id: "1",
              name: "",
              subject: "",
              facultyName: "",
              facultyId: "",
              classTimeRange: { start: "", end: "" },
              students: [{ id: "1", name: "", studentId: "" }],
            },
          ],
        })
        setShowPreview(false)
      } else {
        toast({
          title: "Failed to Send Email",
          description: result.error || "System error occurred during transmission. Please retry.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Failed to Send Email",
        description: "Critical error occurred during transmission. Please retry.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateEmailContent())
    toast({
      title: "Copied to Clipboard",
      description: "Email content has been copied to system clipboard.",
    })
  }

  const sectionsWithStudents = formData.sections.filter((section) =>
    section.students.some((student) => student.name.trim()),
  )
  const totalStudents = sectionsWithStudents.reduce(
    (total, section) => total + section.students.filter((student) => student.name.trim()).length,
    0,
  )

  return (
    <div className="min-h-screen bg-background tech-grid relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 hexagon animate-float opacity-10"></div>
        <div
          className="absolute top-40 right-32 hexagon animate-float opacity-15"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-32 left-40 hexagon animate-float opacity-12"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-20 right-20 hexagon animate-float opacity-10"
          style={{ animationDelay: "0.5s" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl relative z-10">
        {/* Cyber Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="relative">
              <div className="p-3 glass-card rounded-xl hover-glow">
                <Zap className="h-8 w-8 neon-blue" />
              </div>
              <div className="absolute -top-1 -right-1 status-dot status-online"></div>
            </div>
            <div>
              <h1 className="text-4xl font-orbitron font-bold neon-blue tracking-wider">ATTENDANCE EMAIL AUTOMATION</h1>
              <p className="text-muted-foreground font-rajdhani text-lg">Automate off-duty attendance marking emails</p>
            </div>
          </div>
          <div className="glass-card p-3 rounded-lg">
            <div className="flex items-center gap-2">
              <Sun className="h-4 w-4 neon-blue" />
              <Switch
                checked={theme === "dark"}
                onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
                className="data-[state=checked]:bg-neon-blue"
              />
              <Moon className="h-4 w-4 neon-purple" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center space-y-6">
          {/* Activity Information */}
          <Card className="glass-card border-0 shadow-2xl w-full max-w-4xl">
            <CardHeader className="bg-gradient-to-r from-neon-blue/20 to-neon-green/20 rounded-t-lg border-b border-white/10 text-center">
              <CardTitle className="font-orbitron neon-blue tracking-wide">Activity Details</CardTitle>
              <CardDescription className="text-muted-foreground font-rajdhani">
                Fill in the basic activity information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="coordinatorEmail" className="font-rajdhani font-medium neon-blue">
                    Coordinator Email *
                  </Label>
                  <Input
                    id="coordinatorEmail"
                    type="email"
                    placeholder="coordinator@university.edu"
                    value={formData.coordinatorEmail}
                    onChange={(e) => handleInputChange("coordinatorEmail", e.target.value)}
                    className="glass-input border-0 focus:ring-2 focus:ring-neon-blue font-rajdhani"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="font-rajdhani font-medium neon-blue">Purpose *</Label>
                  <Input
                    id="purpose"
                    placeholder="webinar"
                    value={formData.purpose}
                    onChange={(e) => handleInputChange("purpose", e.target.value)}
                    className="glass-input border-0 focus:ring-2 focus:ring-neon-blue font-rajdhani"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="font-rajdhani font-medium neon-blue">Activity Date *</Label>
                  <DateTimePicker
                    date={formData.activityDate}
                    onDateChange={(date) => handleInputChange("activityDate", date)}
                    placeholder="Select activity date and time"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="font-rajdhani font-medium neon-blue">Activity Time Range *</Label>
                  <TimeRangePicker
                    startTime={formData.activityTimeRange.start}
                    endTime={formData.activityTimeRange.end}
                    onTimeRangeChange={(start, end) => handleInputChange("activityTimeRange", { start, end })}
                    placeholder="Select activity time range"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sections */}
          <div className="w-full max-w-4xl space-y-4">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="flex items-center gap-3">
                <Cpu className="h-6 w-6 neon-green" />
                <h2 className="text-2xl font-orbitron font-bold neon-green tracking-wide">
                  Sections ({sectionsWithStudents.length})
                </h2>
              </div>
              <Button
                onClick={addSection}
                className="bg-gradient-to-r from-neon-purple to-neon-blue hover:from-neon-blue hover:to-neon-purple text-black font-orbitron font-bold hover-glow-purple"
                size="sm"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Section
              </Button>
            </div>

            {formData.sections.map((section, index) => (
              <div key={section.id} className="flex justify-center">
                <div className="w-full max-w-4xl">
                  <SectionEntry
                    section={section}
                    onUpdate={updateSection}
                    onUpdateStudent={updateStudent}
                    onAddStudent={addStudent}
                    onRemoveStudent={removeStudent}
                    onRemove={removeSection}
                    canRemove={formData.sections.length > 1}
                    sectionIndex={index}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full max-w-2xl">
            <Button
              onClick={() => setShowPreview(!showPreview)}
              variant="outline"
              className="flex-1 border-neon-green/30 text-neon-green hover:bg-neon-green/10 font-orbitron font-bold hover-glow-green"
            >
              <Eye className="h-4 w-4 mr-2" />
              {showPreview ? "Hide Preview" : "Preview Email"}
            </Button>
            <Button
              onClick={handleSendEmail}
              disabled={isLoading}
              className="flex-1 bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-purple hover:to-neon-blue text-black font-orbitron font-bold hover-glow transition-all duration-300"
            >
              <Send className="h-4 w-4 mr-2" />
              {isLoading
                ? "Sending..."
                : `Send Email (${sectionsWithStudents.length} sections, ${totalStudents} students)`}
            </Button>
          </div>

          {/* Preview Section */}
          {showPreview && (
            <Card className="glass-card border-0 shadow-2xl w-full max-w-4xl">
              <CardHeader className="bg-gradient-to-r from-neon-purple/20 to-neon-blue/20 rounded-t-lg border-b border-white/10">
                <div className="flex items-center justify-between">
                  <div className="text-center flex-1">
                    <CardTitle className="font-orbitron neon-purple tracking-wide">Email Preview</CardTitle>
                    <CardDescription className="text-muted-foreground font-rajdhani">
                      {sectionsWithStudents.length} sections, {totalStudents} students
                    </CardDescription>
                  </div>
                  <Button
                    onClick={copyToClipboard}
                    variant="outline"
                    size="sm"
                    className="border-neon-blue/30 text-neon-blue hover:bg-neon-blue/10 hover-glow bg-transparent"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="glass-card p-3 rounded-lg border border-white/10">
                  <div className="text-sm space-y-2 mb-3 p-3 glass-card rounded-md">
                    <div className="font-rajdhani font-medium text-xs text-center">
                      <span className="neon-blue">TO:</span> {formData.coordinatorEmail || "coordinator@university.edu"}
                    </div>
                    <div className="font-rajdhani font-medium text-xs text-center">
                      <span className="neon-blue">SUBJECT:</span> Off-Duty Attendance Certification -{" "}
                      {sectionsWithStudents.length} sections ({totalStudents} students)
                    </div>
                  </div>
                  <Textarea
                    value={generateEmailContent()}
                    readOnly
                    className="min-h-[400px] font-mono text-xs glass-input border-0 focus:ring-2 focus:ring-neon-blue"
                  />
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default function AttendanceEmailApp() {
  return (
    <ProtectedLayout>
      <AttendanceEmailAppContent />
    </ProtectedLayout>
  )
}
