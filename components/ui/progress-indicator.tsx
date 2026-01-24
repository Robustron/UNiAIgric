'use client'

import { motion } from 'framer-motion'
import { Loader } from 'lucide-react'

interface ProgressIndicatorProps {
  stage: 'idle' | 'uploading' | 'analyzing'
  progress: number
}

const stages = [
  { id: 'upload', label: 'Uploading soil data', color: 'from-accent' },
  { id: 'validate', label: 'Validating PDF', color: 'from-primary' },
  { id: 'location', label: 'Fetching location climate', color: 'from-secondary' },
  { id: 'analyze', label: 'Analyzing recommendations', color: 'from-accent' },
  { id: 'market', label: 'Checking market prices', color: 'from-primary' },
]

export default function ProgressIndicator({ stage, progress }: ProgressIndicatorProps) {
  const currentStageIndex = stages.findIndex(s => {
    if (stage === 'uploading') return s.id === 'upload' || s.id === 'validate'
    return s.id === 'location' || s.id === 'analyze' || s.id === 'market'
  })

  return (
    <motion.div
      className="w-full space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 15 }}
    >
      {/* Progress bar */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-foreground">
            {stage === 'uploading' ? 'Uploading...' : 'Analyzing...'}
          </span>
          <span className="text-sm font-medium text-accent">{Math.round(progress)}%</span>
        </div>

        <div className="relative h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            className={`absolute inset-y-0 left-0 bg-gradient-to-r ${
              stage === 'uploading'
                ? 'from-accent to-accent/60'
                : 'from-primary to-primary/60'
            } rounded-full shadow-lg shadow-accent/50`}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', stiffness: 50, damping: 20 }}
          />
        </div>
      </div>

      {/* Stage indicators */}
      <div className="space-y-3">
        {stages.map((s, idx) => (
          <motion.div
            key={s.id}
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            {/* Dot */}
            <motion.div
              className={`relative w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                idx <= currentStageIndex
                  ? `bg-gradient-to-br ${s.color} to-accent/40`
                  : 'bg-muted'
              }`}
              animate={idx === currentStageIndex ? { scale: [1, 1.1, 1] } : {}}
              transition={
                idx === currentStageIndex
                  ? { duration: 1.5, repeat: Infinity }
                  : {}
              }
            >
              {idx < currentStageIndex ? (
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              ) : idx === currentStageIndex ? (
                <Loader className="w-3 h-3 text-white animate-spin" />
              ) : null}
            </motion.div>

            {/* Label */}
            <span
              className={`text-sm ${
                idx <= currentStageIndex
                  ? 'text-foreground font-medium'
                  : 'text-muted-foreground'
              }`}
            >
              {s.label}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
