"use client"

import * as React from "react"
import { format } from "date-fns"
import { CalendarIcon, Clock } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface DateTimePickerProps {
  date?: Date
  onDateChange?: (date: Date | undefined) => void
  placeholder?: string
  className?: string
}

export function DateTimePicker({
  date,
  onDateChange,
  placeholder = "Pick a date and time",
  className,
}: DateTimePickerProps) {
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(date)
  const [isOpen, setIsOpen] = React.useState(false)

  const hours = Array.from({ length: 12 }, (_, i) => i + 1)
  const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, "0"))

  const handleDateSelect = (newDate: Date | undefined) => {
    if (newDate) {
      const updatedDate = selectedDate ? new Date(selectedDate) : new Date()
      updatedDate.setFullYear(newDate.getFullYear())
      updatedDate.setMonth(newDate.getMonth())
      updatedDate.setDate(newDate.getDate())
      setSelectedDate(updatedDate)
      onDateChange?.(updatedDate)
    }
  }

  const handleTimeChange = (type: "hour" | "minute" | "ampm", value: string) => {
    if (!selectedDate) {
      const newDate = new Date()
      setSelectedDate(newDate)
      onDateChange?.(newDate)
      return
    }

    const updatedDate = new Date(selectedDate)

    if (type === "hour") {
      const hour = Number.parseInt(value)
      const currentHour = updatedDate.getHours()
      const isPM = currentHour >= 12
      updatedDate.setHours(isPM ? (hour === 12 ? 12 : hour + 12) : hour === 12 ? 0 : hour)
    } else if (type === "minute") {
      updatedDate.setMinutes(Number.parseInt(value))
    } else if (type === "ampm") {
      const currentHour = updatedDate.getHours()
      if (value === "AM" && currentHour >= 12) {
        updatedDate.setHours(currentHour - 12)
      } else if (value === "PM" && currentHour < 12) {
        updatedDate.setHours(currentHour + 12)
      }
    }

    setSelectedDate(updatedDate)
    onDateChange?.(updatedDate)
  }

  const formatDisplayDate = (date: Date) => {
    return format(date, "PPP 'at' h:mm a")
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-full justify-start text-left font-rajdhani glass-input border-0 focus:ring-2 focus:ring-neon-blue hover:bg-white/10",
            !selectedDate && "text-muted-foreground",
            className,
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4 neon-blue" />
          {selectedDate ? formatDisplayDate(selectedDate) : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 glass-card border-0 shadow-2xl" align="start">
        <div className="p-3 border-b border-white/10">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={handleDateSelect}
            initialFocus
            className="rounded-md border-0"
          />
        </div>
        <div className="p-3 space-y-3">
          <div className="flex items-center gap-2 text-sm font-orbitron font-bold neon-blue tracking-wide">
            <Clock className="h-4 w-4" />
            Select Time
          </div>
          <div className="flex items-center gap-2">
            <Select
              value={selectedDate ? (selectedDate.getHours() % 12 || 12).toString() : ""}
              onValueChange={(value) => handleTimeChange("hour", value)}
            >
              <SelectTrigger className="w-20 glass-input border-0 focus:ring-2 focus:ring-neon-blue font-rajdhani">
                <SelectValue placeholder="Hr" />
              </SelectTrigger>
              <SelectContent className="glass-card border-0">
                {hours.map((hour) => (
                  <SelectItem key={hour} value={hour.toString()} className="font-rajdhani hover:bg-white/10">
                    {hour}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span className="neon-blue font-bold">:</span>
            <Select
              value={selectedDate ? selectedDate.getMinutes().toString().padStart(2, "0") : ""}
              onValueChange={(value) => handleTimeChange("minute", value)}
            >
              <SelectTrigger className="w-20 glass-input border-0 focus:ring-2 focus:ring-neon-blue font-rajdhani">
                <SelectValue placeholder="Min" />
              </SelectTrigger>
              <SelectContent className="glass-card border-0">
                {minutes
                  .filter((_, i) => i % 5 === 0)
                  .map((minute) => (
                    <SelectItem key={minute} value={minute} className="font-rajdhani hover:bg-white/10">
                      {minute}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
            <Select
              value={selectedDate ? (selectedDate.getHours() >= 12 ? "PM" : "AM") : ""}
              onValueChange={(value) => handleTimeChange("ampm", value)}
            >
              <SelectTrigger className="w-20 glass-input border-0 focus:ring-2 focus:ring-neon-blue font-rajdhani">
                <SelectValue placeholder="AM/PM" />
              </SelectTrigger>
              <SelectContent className="glass-card border-0">
                <SelectItem value="AM" className="font-rajdhani hover:bg-white/10">
                  AM
                </SelectItem>
                <SelectItem value="PM" className="font-rajdhani hover:bg-white/10">
                  PM
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button
            onClick={() => setIsOpen(false)}
            className="w-full bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-purple hover:to-neon-blue text-black font-orbitron font-bold hover-glow"
            size="sm"
          >
            Done
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
