"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface GratitudeExerciseProps {
  isOpen: boolean
  onClose: () => void
}

export default function GratitudeExercise({ isOpen, onClose }: GratitudeExerciseProps) {
  const [gratitudes, setGratitudes] = useState<string[]>([])
  const [input, setInput] = useState("")
  const [isComplete, setIsComplete] = useState(false)

  const handleAdd = () => {
    if (input.trim()) {
      setGratitudes([...gratitudes, input])
      setInput("")
      if (gratitudes.length + 1 >= 3) {
        setIsComplete(true)
      }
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
          <h2 className="text-2xl font-bold text-foreground">Gratitude Reflection</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="space-y-6">
          <p className="text-muted-foreground">
            Write down 3 things you're grateful for today. This shifts your perspective toward positivity.
          </p>

          <div className="space-y-3">
            {gratitudes.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-3 bg-primary/10 rounded-lg border border-primary/20"
              >
                <p className="text-foreground text-sm">
                  <span className="font-semibold text-primary">{i + 1}.</span> {item}
                </p>
              </motion.div>
            ))}
          </div>

          {!isComplete && (
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAdd()}
                placeholder="I'm grateful for..."
                className="flex-1 px-4 py-2 rounded-lg border border-border bg-secondary/50 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button onClick={handleAdd} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Add
              </Button>
            </div>
          )}

          {isComplete && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center p-4 bg-primary/10 rounded-lg border border-primary/20"
            >
              <p className="text-lg font-semibold text-foreground mb-2">🙏 Beautiful!</p>
              <p className="text-sm text-muted-foreground">You've reflected on 3 things you're grateful for.</p>
            </motion.div>
          )}

          <Button
            onClick={onClose}
            variant="outline"
            className="w-full border-primary text-primary hover:bg-primary/10 bg-transparent"
          >
            Close
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
