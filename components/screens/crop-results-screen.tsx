'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TrendingUp, ChevronDown, ArrowLeft } from 'lucide-react'
import CropCard from '@/components/ui/crop-card'

interface CropResultsScreenProps {
  onNavigate: (screen: string) => void
}

const mockCrops = [
  {
    id: 1,
    name: 'Corn',
    suitability: 92,
    reason: 'Excellent soil pH and moisture levels. Ideal growing season ahead.',
    tips: ['Plant in early spring', 'Requires 200mm rainfall', 'Harvest in fall'],
  },
  {
    id: 2,
    name: 'Soybean',
    suitability: 85,
    reason: 'Good nitrogen levels. Suitable conditions for growth.',
    tips: ['Rotate with corn', 'Drought resistant', 'Plant 30 days after corn'],
  },
  {
    id: 3,
    name: 'Wheat',
    suitability: 78,
    reason: 'Adequate soil conditions. Spring wheat recommended.',
    tips: ['Plant in spring', 'Cold hardy', '120 day cycle'],
  },
  {
    id: 4,
    name: 'Barley',
    suitability: 72,
    reason: 'Possible but suboptimal. May require soil amendments.',
    tips: ['Shorter growing season', 'Less water needed', 'Winter variant available'],
  },
  {
    id: 5,
    name: 'Oats',
    suitability: 68,
    reason: 'Feasible but not ideal. Better alternatives available.',
    tips: ['Cool season crop', 'Quick growing', 'Good for livestock feed'],
  },
]

export default function CropResultsScreen({ onNavigate }: CropResultsScreenProps) {
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [selectedCrop, setSelectedCrop] = useState<number | null>(null)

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
      className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex flex-col px-4 pt-6 pb-12"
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
          onClick={() => onNavigate('landing')}
          className="p-2 -ml-2 rounded-lg hover:bg-muted transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <h1 className="flex-1 text-center text-2xl font-bold text-foreground">
          Best Crops for Your Farm
        </h1>
        <div className="w-10" />
      </motion.div>

      {/* Info banner */}
      <motion.div
        className="mb-6 p-4 rounded-xl bg-primary/5 border border-primary/20"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <p className="text-sm text-foreground">
          <span className="font-semibold">Based on your soil:</span> pH 6.8, Moisture 45%
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Location: Your Farm • Updated: Today
        </p>
      </motion.div>

      {/* Crop cards */}
      <motion.div
        className="space-y-3 flex-1"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {mockCrops.map((crop) => (
          <motion.div
            key={crop.id}
            variants={itemVariants}
            onClick={() => setExpandedId(expandedId === crop.id ? null : crop.id)}
          >
            <CropCard
              crop={crop}
              isExpanded={expandedId === crop.id}
              onExplain={() => {
                setSelectedCrop(crop.id)
                setTimeout(() => onNavigate('explanation'), 300)
              }}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom CTA */}
      <motion.button
        onClick={() => onNavigate('calendar')}
        className="w-full mt-6 py-3 px-4 rounded-lg bg-primary text-primary-foreground font-medium text-sm transition-all active:scale-95 hover:shadow-lg"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        Create Task Calendar
      </motion.button>
    </motion.div>
  )
}
