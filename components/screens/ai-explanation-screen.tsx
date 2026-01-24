'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, MessageCircle, Sparkles } from 'lucide-react'

interface AIExplanationScreenProps {
  onNavigate: (screen: string) => void
}

const explanations = [
  {
    section: 'Soil Analysis',
    icon: '🌍',
    points: [
      'Your soil pH of 6.8 is ideal for corn and soybeans',
      'Nitrogen levels are adequate at 45ppm',
      'Phosphorus could be improved with amendments',
    ],
  },
  {
    section: 'Climate Match',
    icon: '☀️',
    points: [
      'Growing season is 170 days, perfect for corn',
      'Expected rainfall: 620mm (adequate)',
      'Temperature range supports early season growth',
    ],
  },
  {
    section: 'Market Opportunity',
    icon: '📈',
    points: [
      'Corn futures up 8% this season',
      'Local demand strong in your region',
      'Storage capacity: Plan for 45-day hold',
    ],
  },
]

export default function AIExplanationScreen({ onNavigate }: AIExplanationScreenProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 12 },
    },
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex flex-col px-4 pt-6 pb-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <motion.div
        className="flex items-center justify-between mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <button
          onClick={() => onNavigate('crops')}
          className="p-2 -ml-2 rounded-lg hover:bg-muted transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <h1 className="flex-1 text-center text-2xl font-bold text-foreground">
          Why Corn?
        </h1>
        <div className="w-10" />
      </motion.div>

      {/* AI Explanation */}
      <motion.div
        className="space-y-4 flex-1"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {explanations.map((exp, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className="p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">{exp.icon}</span>
              <h2 className="text-lg font-semibold text-foreground">{exp.section}</h2>
            </div>
            <ul className="space-y-2">
              {exp.points.map((point, pidx) => (
                <motion.li
                  key={pidx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + pidx * 0.05 }}
                  className="flex gap-3 text-sm text-foreground"
                >
                  <span className="text-primary font-bold flex-shrink-0">•</span>
                  <span>{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom CTA */}
      <motion.button
        onClick={() => onNavigate('calendar')}
        className="w-full mt-6 py-3 px-4 rounded-lg bg-primary text-primary-foreground font-medium text-sm transition-all active:scale-95 hover:shadow-lg flex items-center justify-center gap-2"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Sparkles className="w-4 h-4" />
        View Task Calendar
      </motion.button>
    </motion.div>
  )
}
