'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cloud, Upload, MapPin, Loader } from 'lucide-react'
import LandingScreen from '@/components/screens/landing-screen'
import CropResultsScreen from '@/components/screens/crop-results-screen'
import AIExplanationScreen from '@/components/screens/ai-explanation-screen'
import TaskCalendarScreen from '@/components/screens/task-calendar-screen'
import TaskDetailScreen from '@/components/screens/task-detail-screen'
import SellingStrategyScreen from '@/components/screens/selling-strategy-screen'

type Screen = 'landing' | 'crops' | 'explanation' | 'calendar' | 'task' | 'selling'

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing')

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen)
  }

  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <AnimatePresence mode="wait">
        {currentScreen === 'landing' && (
          <LandingScreen key="landing" onNavigate={handleNavigate} />
        )}
        {currentScreen === 'crops' && (
          <CropResultsScreen key="crops" onNavigate={handleNavigate} />
        )}
        {currentScreen === 'explanation' && (
          <AIExplanationScreen key="explanation" onNavigate={handleNavigate} />
        )}
        {currentScreen === 'calendar' && (
          <TaskCalendarScreen key="calendar" onNavigate={handleNavigate} />
        )}
        {currentScreen === 'task' && (
          <TaskDetailScreen key="task" onNavigate={handleNavigate} />
        )}
        {currentScreen === 'selling' && (
          <SellingStrategyScreen key="selling" onNavigate={handleNavigate} />
        )}
      </AnimatePresence>
    </main>
  )
}
