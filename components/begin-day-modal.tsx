"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface BeginDayModalProps {
  isOpen: boolean
  onClose: () => void
}

const morningActivities = [
  { title: "2-Min Breathing", emoji: "🌬️", description: "Start with a quick breathing exercise" },
  { title: "Gratitude Reflection", emoji: "🙏", description: "Reflect on what you're grateful for" },
  { title: "Mindful Meditation", emoji: "🧘", description: "Center your mind for the day" },
]

export default function BeginDayModal({ isOpen, onClose }: BeginDayModalProps) {
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md"
          >
            <div className="bg-background rounded-2xl border border-border p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Begin Your Day</h2>
                <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
                  <X size={24} />
                </button>
              </div>

              <p className="text-muted-foreground mb-6">
                Start your day with intention. Choose an activity to center yourself.
              </p>

              <div className="space-y-3 mb-6">
                {morningActivities.map((activity) => (
                  <motion.button
                    key={activity.title}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedActivity(activity.title)}
                    className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                      selectedActivity === activity.title
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{activity.emoji}</span>
                      <div>
                        <p className="font-semibold text-foreground">{activity.title}</p>
                        <p className="text-xs text-muted-foreground">{activity.description}</p>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>

              <div className="space-y-3">
                <Button
                  disabled={!selectedActivity}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
                >
                  Start Activity
                </Button>
                <Button
                  onClick={onClose}
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary/10 bg-transparent"
                >
                  Skip for Now
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
