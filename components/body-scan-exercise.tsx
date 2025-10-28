"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface BodyScanExerciseProps {
  isOpen: boolean
  onClose: () => void
}

const bodyParts = [
  { name: "Head & Face", emoji: "🧠" },
  { name: "Neck & Shoulders", emoji: "🫀" },
  { name: "Arms & Hands", emoji: "💪" },
  { name: "Chest & Torso", emoji: "🫁" },
  { name: "Abdomen", emoji: "🫘" },
  { name: "Legs & Feet", emoji: "🦵" },
]

export default function BodyScanExercise({ isOpen, onClose }: BodyScanExerciseProps) {
  const [currentPart, setCurrentPart] = useState(0)
  const [isActive, setIsActive] = useState(false)

  const handleNext = () => {
    if (currentPart < bodyParts.length - 1) {
      setCurrentPart(currentPart + 1)
    } else {
      setIsActive(false)
      alert("Body scan complete! You should feel more relaxed.")
    }
  }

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
          <h2 className="text-2xl font-bold text-foreground">Body Scan</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <X size={24} />
          </button>
        </div>

        {!isActive ? (
          <div className="space-y-6">
            <p className="text-muted-foreground">
              Progressively relax each part of your body from head to toe. This 5-minute exercise helps release tension.
            </p>
            <Button
              onClick={() => setIsActive(true)}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Start Body Scan
            </Button>
            <Button
              onClick={onClose}
              variant="outline"
              className="w-full border-primary text-primary hover:bg-primary/10 bg-transparent"
            >
              Close
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-4xl mb-4">{bodyParts[currentPart].emoji}</p>
              <h3 className="text-xl font-semibold text-foreground mb-2">{bodyParts[currentPart].name}</h3>
              <p className="text-muted-foreground text-sm">
                Focus on this area. Notice any tension and let it melt away.
              </p>
            </div>

            <div className="w-full bg-secondary rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((currentPart + 1) / bodyParts.length) * 100}%` }}
                className="h-full bg-primary rounded-full"
              />
            </div>

            <div className="flex gap-3">
              <Button onClick={handleNext} className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
                {currentPart === bodyParts.length - 1 ? "Complete" : "Next"}
              </Button>
              <Button
                onClick={onClose}
                variant="outline"
                className="flex-1 border-primary text-primary hover:bg-primary/10 bg-transparent"
              >
                Exit
              </Button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}
