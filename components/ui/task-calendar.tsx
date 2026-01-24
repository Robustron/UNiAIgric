'use client'

import { motion } from 'framer-motion'

interface TaskCalendarProps {
  month: Date
  onDayClick: (day: number) => void
}

const taskIntensity: Record<number, number> = {
  1: 0, 2: 2, 3: 3, 4: 1, 5: 2, 6: 0, 7: 4,
  8: 3, 9: 2, 10: 1, 11: 3, 12: 0, 13: 2, 14: 1,
  15: 4, 16: 3, 17: 2, 18: 1, 19: 3, 20: 2, 21: 0,
  22: 2, 23: 1, 24: 4, 25: 3, 26: 2, 27: 1, 28: 3,
  29: 0, 30: 2, 31: 1,
}

export default function TaskCalendar({ month, onDayClick }: TaskCalendarProps) {
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(month.getFullYear(), month.getMonth(), 1).getDay()
  const days = Array(firstDayOfMonth).fill(null).concat(Array.from({ length: daysInMonth }, (_, i) => i + 1))

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const getIntensityColor = (intensity: number) => {
    if (intensity === 0) return 'bg-muted'
    if (intensity === 1) return 'bg-secondary/30'
    if (intensity === 2) return 'bg-secondary/50'
    if (intensity === 3) return 'bg-primary/50'
    return 'bg-primary'
  }

  const getTextColor = (intensity: number) => {
    return intensity >= 2 ? 'text-white' : 'text-foreground'
  }

  return (
    <div className="space-y-4">
      {/* Week days header */}
      <div className="grid grid-cols-7 gap-2">
        {weekDays.map((day) => (
          <div key={day} className="text-center text-xs font-semibold text-muted-foreground py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((day, idx) => {
          const intensity = day ? (taskIntensity[day] || 0) : 0
          return (
            <motion.button
              key={idx}
              onClick={() => day && onDayClick(day)}
              disabled={!day}
              className={`aspect-square rounded-lg font-medium text-sm transition-all ${
                day
                  ? `${getIntensityColor(intensity)} ${getTextColor(intensity)} hover:shadow-md cursor-pointer`
                  : 'bg-transparent cursor-default'
              }`}
              whileHover={day ? { scale: 1.1 } : {}}
              whileTap={day ? { scale: 0.95 } : {}}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.02 }}
            >
              {day}
            </motion.button>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-6 pt-4 border-t border-border flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-muted" />
          <span className="text-xs text-muted-foreground">None</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-secondary/30" />
          <span className="text-xs text-muted-foreground">Light</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-primary/50" />
          <span className="text-xs text-muted-foreground">Medium</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-primary" />
          <span className="text-xs text-muted-foreground">Heavy</span>
        </div>
      </div>
    </div>
  )
}
