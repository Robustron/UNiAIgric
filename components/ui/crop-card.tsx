'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Info } from 'lucide-react'

interface Crop {
  id: number
  name: string
  suitability: number
  reason: string
  tips: string[]
}

interface CropCardProps {
  crop: Crop
  isExpanded: boolean
  onExplain: () => void
}

export default function CropCard({ crop, isExpanded, onExplain }: CropCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 85) return 'from-primary to-primary/60'
    if (score >= 70) return 'from-secondary to-secondary/60'
    return 'from-accent to-accent/60'
  }

  const getScoreBgColor = (score: number) => {
    if (score >= 85) return 'bg-primary/10'
    if (score >= 70) return 'bg-secondary/10'
    return 'bg-accent/10'
  }

  return (
    <motion.div
      className="rounded-xl overflow-hidden border border-border bg-card hover:border-primary/30 transition-all cursor-pointer"
      layout
    >
      <motion.div
        className="p-4"
        layoutId={`crop-${crop.id}`}
      >
        {/* Main row */}
        <div className="flex items-center justify-between gap-4">
          {/* Left: Crop name and score */}
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground">{crop.name}</h3>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{crop.reason}</p>
          </div>

          {/* Right: Score indicator */}
          <motion.div
            className={`relative flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg ${getScoreBgColor(crop.suitability)}`}
            layoutId={`score-${crop.id}`}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
          >
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeOpacity="0.1"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="url(#scoreGradient)"
                strokeWidth="8"
                strokeLinecap="round"
                initial={{ strokeDasharray: 282.6, strokeDashoffset: 282.6 }}
                animate={{
                  strokeDashoffset: 282.6 - (crop.suitability / 100) * 282.6,
                }}
                transition={{ duration: 1, delay: 0.2 }}
                style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
              />
              <defs>
                <linearGradient id="scoreGradient">
                  <stop offset="0%" stopColor="currentColor" />
                  <stop offset="100%" stopColor="currentColor" stopOpacity="0.6" />
                </linearGradient>
              </defs>
            </svg>
            <span className="relative">{crop.suitability}%</span>
          </motion.div>

          {/* Chevron */}
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          >
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          </motion.div>
        </div>

        {/* Expanded content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ type: 'spring', stiffness: 100, damping: 12 }}
              className="mt-4 pt-4 border-t border-border space-y-4"
            >
              {/* Full reason */}
              <p className="text-sm text-foreground">{crop.reason}</p>

              {/* Tips */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Growing Tips
                </p>
                <div className="space-y-1.5">
                  {crop.tips.map((tip, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex gap-2"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                      <p className="text-sm text-foreground">{tip}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Explain button */}
              <motion.button
                onClick={(e) => {
                  e.stopPropagation()
                  onExplain()
                }}
                className="w-full mt-2 py-2 px-3 rounded-lg bg-primary/10 text-primary font-medium text-xs transition-all hover:bg-primary/20 active:scale-95 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Info className="w-4 h-4" />
                Why This Crop?
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}
