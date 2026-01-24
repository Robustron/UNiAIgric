'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ChevronLeft, ChevronRight, TrendingUp } from 'lucide-react'
import StrategyCard from '@/components/ui/strategy-card'

interface SellingStrategyScreenProps {
  onNavigate: (screen: string) => void
}

const strategies = [
  {
    id: 1,
    title: 'Sell Immediately',
    subtitle: 'Lock in current market prices',
    price: '$5.42/bu',
    priceChange: '+2.1%',
    pros: ['Cash flow immediately', 'Avoid market dips', 'No storage costs'],
    cons: ['Miss potential upside', 'Transportation needed'],
    recommendation: 'Good for cash flow needs',
  },
  {
    id: 2,
    title: 'Store & Wait',
    subtitle: 'Hold for 60-90 days',
    price: '$5.85/bu (projected)',
    priceChange: '+7.9%',
    pros: ['Higher profit potential', 'Reduce market timing risk', 'Better negotiating power'],
    cons: ['Storage costs', 'Market could drop', 'Requires infrastructure'],
    recommendation: 'Best for profit maximization',
  },
  {
    id: 3,
    title: 'Contract Sale',
    subtitle: 'Forward contract to buyer',
    price: '$5.62/bu (fixed)',
    priceChange: '+3.7%',
    pros: ['Price certainty', 'No storage needed', 'Secured buyer'],
    cons: ['Less flexibility', 'Middleman fees', 'Price is fixed'],
    recommendation: 'Good risk balance',
  },
]

export default function SellingStrategyScreen({ onNavigate }: SellingStrategyScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % strategies.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + strategies.length) % strategies.length)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
          onClick={() => onNavigate('task')}
          className="p-2 -ml-2 rounded-lg hover:bg-muted transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <h1 className="flex-1 text-center text-2xl font-bold text-foreground">
          Selling Strategy
        </h1>
        <div className="w-10" />
      </motion.div>

      {/* Market info */}
      <motion.div
        className="mb-8 p-4 rounded-xl bg-accent/5 border border-accent/20"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center gap-2 mb-1">
          <TrendingUp className="w-4 h-4 text-accent" />
          <p className="text-sm font-semibold text-foreground">Current Market</p>
        </div>
        <p className="text-2xl font-bold text-foreground">$5.42/bu</p>
        <p className="text-xs text-accent mt-1">↑ +2.1% from last week • Updated 2 hours ago</p>
      </motion.div>

      {/* Carousel */}
      <motion.div
        className="flex-1 flex flex-col gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Card carousel */}
        <div className="flex-1 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={strategies[currentIndex].id}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            >
              <StrategyCard strategy={strategies[currentIndex]} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between gap-2">
          <motion.button
            onClick={prev}
            className="p-2 rounded-lg bg-card border border-border hover:border-accent transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </motion.button>

          {/* Dots */}
          <div className="flex gap-2">
            {strategies.map((_, idx) => (
              <motion.button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentIndex ? 'bg-primary w-8' : 'bg-border'
                }`}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>

          <motion.button
            onClick={next}
            className="p-2 rounded-lg bg-card border border-border hover:border-accent transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </motion.button>
        </div>
      </motion.div>

      {/* Bottom CTA */}
      <motion.button
        onClick={() => onNavigate('landing')}
        className="w-full mt-6 py-3 px-4 rounded-lg bg-primary text-primary-foreground font-medium text-sm transition-all active:scale-95 hover:shadow-lg"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        Start New Analysis
      </motion.button>
    </motion.div>
  )
}
