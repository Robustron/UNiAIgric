'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, CheckCircle2, Clock, AlertCircle } from 'lucide-react'
import TaskTimeline from '@/components/ui/task-timeline'

interface TaskDetailScreenProps {
  onNavigate: (screen: string) => void
}

const dayTasks = [
  {
    id: 1,
    title: 'Morning Soil Inspection',
    type: 'inspection',
    time: '6:00 AM',
    duration: '30 mins',
    description: 'Check soil moisture levels in north field',
    completed: false,
  },
  {
    id: 2,
    title: 'Irrigation Setup',
    type: 'watering',
    time: '8:30 AM',
    duration: '2 hours',
    description: 'Set up drip irrigation in corn rows 1-5',
    completed: false,
  },
  {
    id: 3,
    title: 'Fertilizer Application',
    type: 'fertilizing',
    time: '11:00 AM',
    duration: '1.5 hours',
    description: 'Apply nitrogen-rich fertilizer as recommended',
    completed: false,
  },
  {
    id: 4,
    title: 'Equipment Maintenance',
    type: 'maintenance',
    time: '3:00 PM',
    duration: '45 mins',
    description: 'Oil change for tractor, check filter',
    completed: false,
  },
]

export default function TaskDetailScreen({ onNavigate }: TaskDetailScreenProps) {
  const [tasks, setTasks] = useState(dayTasks)

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const completedCount = tasks.filter(t => t.completed).length

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5 flex flex-col px-4 pt-6 pb-12"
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
          onClick={() => onNavigate('calendar')}
          className="p-2 -ml-2 rounded-lg hover:bg-muted transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <h1 className="flex-1 text-center text-2xl font-bold text-foreground">
          April 15, 2025
        </h1>
        <div className="w-10" />
      </motion.div>

      {/* Progress */}
      <motion.div
        className="mb-6 p-4 rounded-xl bg-secondary/5 border border-secondary/20"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">Daily Progress</span>
          <span className="text-sm font-bold text-secondary">{completedCount}/{tasks.length}</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-secondary to-secondary/60"
            initial={{ width: 0 }}
            animate={{ width: `${(completedCount / tasks.length) * 100}%` }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          />
        </div>
      </motion.div>

      {/* Timeline */}
      <motion.div
        className="flex-1 space-y-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, staggerChildren: 0.1 }}
      >
        {tasks.map((task, idx) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => toggleTask(task.id)}
            className="p-4 rounded-xl bg-card border border-border hover:border-secondary/30 cursor-pointer transition-all"
          >
            <div className="flex items-start gap-4">
              {/* Checkbox */}
              <motion.button
                className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                  task.completed
                    ? 'bg-secondary border-secondary'
                    : 'border-border hover:border-secondary'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {task.completed && (
                  <motion.svg
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-4 h-4 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </motion.svg>
                )}
              </motion.button>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h3 className={`text-sm font-semibold transition-all ${
                  task.completed ? 'text-muted-foreground line-through' : 'text-foreground'
                }`}>
                  {task.title}
                </h3>
                <p className={`text-xs mt-1 transition-all ${
                  task.completed ? 'text-muted-foreground' : 'text-muted-foreground'
                }`}>
                  {task.description}
                </p>

                {/* Time and duration */}
                <div className="flex items-center gap-4 mt-2 flex-wrap">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" />
                    {task.time}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {task.duration}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom CTA */}
      <motion.button
        onClick={() => onNavigate('selling')}
        className="w-full mt-6 py-3 px-4 rounded-lg bg-primary text-primary-foreground font-medium text-sm transition-all active:scale-95 hover:shadow-lg"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        View Selling Strategy
      </motion.button>
    </motion.div>
  )
}
