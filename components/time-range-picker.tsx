"use client"

import * as React from "react"
import { Clock } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface TimeRangePickerProps {
  startTime?: string
  endTime?: string
  onTimeRangeChange?: (startTime: string, endTime: string) => void
  placeholder?: string
  className?: string
}

export function TimeRangePicker({
  startTime,
  endTime,
  onTimeRangeChange,
  placeholder = "Select time range",
  className,
}: TimeRangePickerProps) {
  const [isOpen, setIsOpen] = React.useState(false)
  const [internalStartTime, setInternalStartTime] = React.useState(startTime || "")
  const [internalEndTime, setInternalEndTime] = React.useState(endTime || "")

  const hours = Array.from({ length: 12 }, (_, i) => i + 1)
  const minutes = ["00", "15", "30", "45"]

  const formatTime = (hour: string, minute: string, ampm: string) => {
    return `${hour}:${minute} ${ampm}`
  }

  const parseTime = (timeStr: string) => {
    if (!timeStr) return { hour: "", minute: "", ampm: "" }
    const match = timeStr.match(/(\d+):(\d+) (AM|PM)/)
    if (match) {
      return { hour: match[1], minute: match[2], ampm: match[3] }
    }
    return { hour: "", minute: "", ampm: "" }
  }

  const handleTimeChange = (type: "start" | "end", component: "hour" | "minute" | "ampm", value: string) => {
    const currentTime = type === "start" ? internalStartTime : internalEndTime
    const parsed = parseTime(currentTime)

    const updated = { ...parsed, [component]: value }

    if (updated.hour && updated.minute && updated.ampm) {
      const newTime = formatTime(updated.hour, updated.minute, updated.ampm)

      if (type === "start") {
        setInternalStartTime(newTime)
        onTimeRangeChange?.(newTime, internalEndTime)
      } else {
        setInternalEndTime(newTime)
        onTimeRangeChange?.(internalStartTime, newTime)
      }
    }
  }

  const displayText = () => {
    if (internalStartTime && internalEndTime) {
      return `${internalStartTime} - ${internalEndTime}`
    }
    return placeholder
  }

  const startParsed = parseTime(internalStartTime)
  const endParsed = parseTime(internalEndTime)

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-full justify-start text-left font-rajdhani glass-input border-0 focus:ring-2 focus:ring-neon-blue hover:bg-white/10",
            !internalStartTime && !internalEndTime && "text-muted-foreground",
            className,
          )}
        >
          <Clock className="mr-2 h-4 w-4 neon-blue" />
          {displayText()}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0 glass-card border-0 shadow-2xl" align="start">
        <div className="p-4 space-y-4">
          <div className="text-sm font-orbitron font-bold neon-blue text-center tracking-wide">Select Time Range</div>

          {/* Start Time */}
          <div className="space-y-2">
            <div className="text-xs font-rajdhani font-medium neon-green">Start Time</div>
            <div className="flex items-center gap-2">
              <Select value={startParsed.hour} onValueChange={(value) => handleTimeChange("start", "hour", value)}>
                <SelectTrigger className="w-16 glass-input border-0 focus:ring-2 focus:ring-neon-blue font-rajdhani">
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
              <Select value={startParsed.minute} onValueChange={(value) => handleTimeChange("start", "minute", value)}>
                <SelectTrigger className="w-16 glass-input border-0 focus:ring-2 focus:ring-neon-blue font-rajdhani">
                  <SelectValue placeholder="Min" />
                </SelectTrigger>
                <SelectContent className="glass-card border-0">
                  {minutes.map((minute) => (
                    <SelectItem key={minute} value={minute} className="font-rajdhani hover:bg-white/10">
                      {minute}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={startParsed.ampm} onValueChange={(value) => handleTimeChange("start", "ampm", value)}>
                <SelectTrigger className="w-16 glass-input border-0 focus:ring-2 focus:ring-neon-blue font-rajdhani">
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
          </div>

          {/* End Time */}
          <div className="space-y-2">
            <div className="text-xs font-rajdhani font-medium neon-purple">End Time</div>
            <div className="flex items-center gap-2">
              <Select value={endParsed.hour} onValueChange={(value) => handleTimeChange("end", "hour", value)}>
                <SelectTrigger className="w-16 glass-input border-0 focus:ring-2 focus:ring-neon-purple font-rajdhani">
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
              <span className="neon-purple font-bold">:</span>
              <Select value={endParsed.minute} onValueChange={(value) => handleTimeChange("end", "minute", value)}>
                <SelectTrigger className="w-16 glass-input border-0 focus:ring-2 focus:ring-neon-purple font-rajdhani">
                  <SelectValue placeholder="Min" />
                </SelectTrigger>
                <SelectContent className="glass-card border-0">
                  {minutes.map((minute) => (
                    <SelectItem key={minute} value={minute} className="font-rajdhani hover:bg-white/10">
                      {minute}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={endParsed.ampm} onValueChange={(value) => handleTimeChange("end", "ampm", value)}>
                <SelectTrigger className="w-16 glass-input border-0 focus:ring-2 focus:ring-neon-purple font-rajdhani">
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
