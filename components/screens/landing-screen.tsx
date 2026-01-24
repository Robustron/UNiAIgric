'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Cloud, Upload, MapPin, Loader, CheckCircle2 } from 'lucide-react'
import FileUploadCard from '@/components/ui/file-upload-card'
import LocationDetector from '@/components/ui/location-detector'
import ProgressIndicator from '@/components/ui/progress-indicator'

interface LandingScreenProps {
  onNavigate: (screen: string) => void
}

export default function LandingScreen({ onNavigate }: LandingScreenProps) {
  const [stage, setStage] = useState<'idle' | 'uploading' | 'analyzing'>('idle')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [progress, setProgress] = useState(0)

  const handleFileUpload = (file: File) => {
    setUploadedFile(file)
    setStage('uploading')
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setStage('analyzing')
            simulateAnalysis()
          }, 500)
          return 100
        }
        return prev + Math.random() * 30
      })
    }, 300)
  }

  const simulateAnalysis = () => {
    setProgress(0)
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            onNavigate('crops')
          }, 800)
          return 100
        }
        return prev + Math.random() * 25
      })
    }, 400)
  }

  const handleLocationDetected = (coords: { lat: number; lng: number }) => {
    setLocation(coords)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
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
      className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex flex-col items-center justify-center px-4 pb-8 pt-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background decoration */}
      <motion.div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 1.2 }}
      >
        <div className="absolute top-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </motion.div>

      <motion.div
        className="relative z-10 w-full max-w-md flex flex-col gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div className="text-center" variants={itemVariants}>
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Cloud className="w-8 h-8 text-primary" />
          </motion.div>
          <h1 className="text-3xl font-bold text-foreground mb-2">UniAgric</h1>
          <p className="text-muted-foreground text-sm">
            AI-powered farming intelligence for smarter decisions
          </p>
        </motion.div>

        {/* Main content */}
        {stage === 'idle' && (
          <motion.div
            className="flex flex-col gap-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-foreground mb-2 pl-1">
                Soil Test Results
              </label>
              <FileUploadCard onFileSelect={handleFileUpload} />
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-foreground mb-2 pl-1">
                Your Location
              </label>
              <LocationDetector onLocationDetected={handleLocationDetected} />
            </motion.div>

            {uploadedFile && location && (
              <motion.button
                onClick={() => handleFileUpload(uploadedFile)}
                className="w-full py-3 px-4 rounded-lg bg-primary text-primary-foreground font-medium text-sm transition-all active:scale-95 hover:shadow-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                variants={itemVariants}
              >
                Analyze Farm
              </motion.button>
            )}
          </motion.div>
        )}

        {/* Upload/Analysis state */}
        {(stage === 'uploading' || stage === 'analyzing') && (
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
          >
            <ProgressIndicator
              stage={stage}
              progress={progress}
            />

            {/* Stats animation */}
            <div className="grid grid-cols-2 gap-3">
              {stage === 'uploading' ? (
                <>
                  <motion.div
                    className="p-3 bg-card rounded-lg border border-border text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <div className="text-xs text-muted-foreground">Soil pH</div>
                    <div className="text-lg font-semibold text-foreground mt-1">6.8</div>
                  </motion.div>
                  <motion.div
                    className="p-3 bg-card rounded-lg border border-border text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div className="text-xs text-muted-foreground">Moisture</div>
                    <div className="text-lg font-semibold text-foreground mt-1">45%</div>
                  </motion.div>
                </>
              ) : (
                <>
                  <motion.div
                    className="p-3 bg-card rounded-lg border border-border text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <div className="text-xs text-muted-foreground">Climate Data</div>
                    <div className="text-lg font-semibold text-foreground mt-1">Fetched</div>
                  </motion.div>
                  <motion.div
                    className="p-3 bg-card rounded-lg border border-border text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div className="text-xs text-muted-foreground">Market</div>
                    <div className="text-lg font-semibold text-foreground mt-1">Live</div>
                  </motion.div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Bottom hint */}
      <motion.div
        className="absolute bottom-6 left-0 right-0 flex justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <p className="text-xs text-muted-foreground">Powered by AI, trusted by farmers</p>
      </motion.div>
    </motion.div>
  )
}
