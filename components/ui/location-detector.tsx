'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Loader } from 'lucide-react'

interface LocationDetectorProps {
  onLocationDetected: (coords: { lat: number; lng: number }) => void
}

export default function LocationDetector({ onLocationDetected }: LocationDetectorProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [locationName, setLocationName] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleDetectLocation = async () => {
    setIsLoading(true)
    setError(null)

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords
          onLocationDetected({ lat: latitude, lng: longitude })

          // Reverse geocoding (mock)
          const mockLocations: Record<string, string> = {
            '40.7128,-74.0060': 'New York, NY',
            '34.0522,-118.2437': 'Los Angeles, CA',
            '41.8781,-87.6298': 'Chicago, IL',
            '29.7604,-95.3698': 'Houston, TX',
            '39.7392,-104.9903': 'Denver, CO',
          }

          const key = `${latitude.toFixed(4)},${longitude.toFixed(4)}`
          setLocationName(
            mockLocations[key] ||
            `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
          )
          setIsLoading(false)
        },
        () => {
          setError('Unable to detect location')
          setIsLoading(false)
        }
      )
    } else {
      setError('Geolocation not supported')
      setIsLoading(false)
    }
  }

  return (
    <motion.button
      onClick={handleDetectLocation}
      disabled={isLoading}
      className={`w-full p-4 rounded-xl border-2 transition-all ${
        error
          ? 'border-destructive bg-destructive/5'
          : locationName
          ? 'border-primary bg-primary/5'
          : 'border-border bg-card hover:border-accent'
      }`}
      whileHover={{ scale: isLoading ? 1 : 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center justify-center gap-2">
        <motion.div
          animate={isLoading ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 2, repeat: isLoading ? Infinity : 0 }}
        >
          {isLoading ? (
            <Loader className="w-5 h-5 text-accent" />
          ) : locationName ? (
            <MapPin className="w-5 h-5 text-primary fill-primary" />
          ) : (
            <MapPin className="w-5 h-5 text-muted-foreground" />
          )}
        </motion.div>

        <span className="text-sm font-medium">
          {isLoading
            ? 'Detecting...'
            : error
            ? error
            : locationName
            ? locationName
            : 'Detect my location'}
        </span>
      </div>
    </motion.button>
  )
}
