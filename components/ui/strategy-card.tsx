'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, AlertCircle } from 'lucide-react'

interface Strategy {
  id: number
  title: string
  subtitle: string
  price: string
  priceChange: string
  pros: string[]
  cons: string[]
  recommendation: string
}

interface StrategyCardProps {
  strategy: Strategy
}

export default function StrategyCard({ strategy }: StrategyCardProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 12 },
    },
  }

  return (
    <motion.div
      className="h-full flex flex-col p-6 rounded-2xl bg-card border border-border shadow-lg"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div className="mb-6" variants={itemVariants}>
        <h2 className="text-2xl font-bold text-foreground">{strategy.title}</h2>
        <p className="text-sm text-muted-foreground mt-1">{strategy.subtitle}</p>
      </motion.div>

      {/* Price section */}
      <motion.div
        className="mb-6 p-4 rounded-lg bg-primary/5 border border-primary/20"
        variants={itemVariants}
      >
        <p className="text-xs text-muted-foreground mb-1">Expected Price</p>
        <div className="flex items-end gap-3">
          <span className="text-3xl font-bold text-primary">{strategy.price}</span>
          <span className="text-sm font-semibold text-primary mb-1">{strategy.priceChange}</span>
        </div>
      </motion.div>

      {/* Recommendation badge */}
      <motion.div
        className="mb-6 p-3 rounded-lg bg-secondary/5 border border-secondary/20"
        variants={itemVariants}
      >
        <p className="text-xs text-secondary font-semibold">{strategy.recommendation}</p>
      </motion.div>

      {/* Pros */}
      <motion.div className="mb-6 flex-1" variants={itemVariants}>
        <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-primary" />
          Pros
        </h3>
        <ul className="space-y-1.5">
          {strategy.pros.map((pro, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + idx * 0.05 }}
              className="text-sm text-foreground flex gap-2"
            >
              <span className="text-primary font-bold flex-shrink-0">•</span>
              <span>{pro}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* Cons */}
      <motion.div className="mb-6" variants={itemVariants}>
        <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-secondary" />
          Cons
        </h3>
        <ul className="space-y-1.5">
          {strategy.cons.map((con, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + idx * 0.05 }}
              className="text-sm text-foreground flex gap-2"
            >
              <span className="text-secondary font-bold flex-shrink-0">•</span>
              <span>{con}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* CTA */}
      <motion.button
        className="w-full py-3 px-4 rounded-lg bg-primary text-primary-foreground font-medium text-sm transition-all active:scale-95 hover:shadow-lg"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        variants={itemVariants}
      >
        Choose This Strategy
      </motion.button>
    </motion.div>
  )
}
