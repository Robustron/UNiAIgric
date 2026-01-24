'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react'
import TaskCalendar from '@/components/ui/task-calendar'

interface TaskCalendarScreenProps {
  onNavigate: (screen: string) => void
}

export default function TaskCalendarScreen({ onNavigate }: TaskCalendarScreenProps) {
  const [month, setMonth] = useState(new Date(2025, 3)) // April 2025

  const nextMonth = () => {
    setMonth(new Date(month.getFullYear(), month.getMonth() + 1))
  }

  const prevMonth = () => {
    setMonth(new Date(month.getFullYear(), month.getMonth() - 1))
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex flex-col px-4 pt-6 pb-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <motion.div
        className="flex items-center justify-between mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <button
          onClick={() => onNavigate('explanation')}
          className="p-2 -ml-2 rounded-lg hover:bg-muted transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <h1 className="flex-1 text-center text-2xl font-bold text-foreground">
          Task Calendar
        </h1>
        <div className="w-10" />
      </motion.div>

      {/* Month selector */}
      <motion.div
        className="flex items-center justify-between mb-6 px-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <button
          onClick={prevMonth}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-muted-foreground" />
        </button>
        <h2 className="font-semibold text-lg text-foreground">
          {month.toLocaleString('default', { month: 'long', year: 'numeric' })}
        </h2>
        <button
          onClick={nextMonth}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </button>
      </motion.div>

      {/* Calendar */}
      <motion.div
        className="flex-1"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100, damping: 15 }}
      >
        <TaskCalendar month={month} onDayClick={(day) => onNavigate('task')} />
      </motion.div>

      {/* Info */}
      <motion.div
        className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <p className="text-sm font-medium text-foreground">
          📅 Click a date to see daily tasks
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Color intensity indicates task volume
        </p>
      </motion.div>
    </motion.div>
  )
}
