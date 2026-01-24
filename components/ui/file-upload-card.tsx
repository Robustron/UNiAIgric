'use client'

import React from "react"

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Upload, FileCheck } from 'lucide-react'

interface FileUploadCardProps {
  onFileSelect: (file: File) => void
}

export default function FileUploadCard({ onFileSelect }: FileUploadCardProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = e.dataTransfer.files
    if (files.length > 0) {
      const file = files[0]
      setSelectedFile(file)
      onFileSelect(file)
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      const file = files[0]
      setSelectedFile(file)
      onFileSelect(file)
    }
  }

  return (
    <motion.div
      onClick={() => inputRef.current?.click()}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative p-8 rounded-xl border-2 border-dashed cursor-pointer transition-all ${
        isDragging
          ? 'border-accent bg-accent/5 scale-105'
          : selectedFile
          ? 'border-primary bg-primary/5'
          : 'border-border bg-card hover:border-accent hover:bg-accent/2'
      }`}
      whileHover={{ scale: isDragging ? 1.05 : 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        onChange={handleFileInput}
        className="hidden"
      />

      <div className="flex flex-col items-center justify-center gap-3">
        <motion.div
          animate={isDragging ? { scale: 1.2 } : { scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        >
          {selectedFile ? (
            <FileCheck className="w-8 h-8 text-primary" />
          ) : (
            <Upload className="w-8 h-8 text-muted-foreground" />
          )}
        </motion.div>

        <div className="text-center">
          {selectedFile ? (
            <>
              <p className="text-sm font-medium text-foreground">{selectedFile.name}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </>
          ) : (
            <>
              <p className="text-sm font-medium text-foreground">
                {isDragging ? 'Drop your PDF here' : 'Drag soil test PDF here'}
              </p>
              <p className="text-xs text-muted-foreground mt-1">or click to browse</p>
            </>
          )}
        </div>
      </div>
    </motion.div>
  )
}
