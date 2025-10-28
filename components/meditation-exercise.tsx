"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface MeditationExerciseProps {
  isOpen: boolean
  onClose: () => void
}

export default function MeditationExercise({ isOpen, onClose }: MeditationExerciseProps) {
  const [isActive, setIsActive] = useState(false)
  const [timeLeft, setTimeLeft] = useState(600) // 10 minutes

  useEffect(() => {
    if (!isActive || timeLeft === 0) return

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsActive(false)
          alert("Meditation complete! Well done.")
          return 600
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isActive, timeLeft])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl border border-primary/30 p-12 max-w-md w-full"
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-foreground">Mindful Meditation</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-col items-center justify-center space-y-8">
          <motion.div
            animate={{ rotate: isActive ? 360 : 0 }}
            transition={{ duration: 20, repeat: isActive ? Number.POSITIVE_INFINITY : 0, ease: "linear" }}
            className="w-40 h-40 rounded-full border-4 border-primary/30 border-t-primary flex items-center justify-center"
          >
            <div className="text-center">
              <p className="text-4xl font-bold text-foreground">
                {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
              </p>
              <p className="text-sm text-muted-foreground mt-2">10 min session</p>
            </div>
          </motion.div>

          <div className="text-center">
            <p className="text-muted-foreground text-sm">
              Find a comfortable position. Let your thoughts pass like clouds in the sky.
            </p>
          </div>

          <div className="w-full space-y-3">
            <Button
              onClick={() => setIsActive(!isActive)}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {isActive ? "Pause" : "Start Meditation"}
            </Button>
            <Button
              onClick={onClose}
              variant="outline"
              className="w-full border-primary text-primary hover:bg-primary/10 bg-transparent"
            >
              Close
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
