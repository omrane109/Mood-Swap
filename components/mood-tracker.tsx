"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const moods = [
  { emoji: "😞", label: "Sad", color: "#A5C9CA" },
  { emoji: "😐", label: "Neutral", color: "#E0EBE8" },
  { emoji: "😊", label: "Happy", color: "#F7CAC9" },
  { emoji: "😄", label: "Excited", color: "#FFE066" },
]

export default function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null)

  return (
    <section
      id="mood"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-secondary/20 to-transparent"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">How Are You Feeling Today?</h2>
          <p className="text-lg text-muted-foreground">
            Select your current mood to get personalized mindfulness suggestions.
          </p>
        </motion.div>

        <Card className="p-8 sm:p-12 bg-white/50 backdrop-blur border-border">
          <div className="flex justify-center gap-4 sm:gap-8 mb-8 flex-wrap">
            {moods.map((mood, i) => (
              <motion.button
                key={i}
                onClick={() => setSelectedMood(i)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl transition-all ${
                  selectedMood === i
                    ? "bg-primary/20 border-2 border-primary"
                    : "hover:bg-secondary border-2 border-transparent"
                }`}
              >
                <span className="text-5xl">{mood.emoji}</span>
                <span className="text-sm font-medium text-foreground">{mood.label}</span>
              </motion.button>
            ))}
          </div>

          {selectedMood !== null && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
              <p className="text-muted-foreground mb-6">
                {moods[selectedMood].label === "Sad" && "Let's practice some calming breathing to ease your mind."}
                {moods[selectedMood].label === "Neutral" && "A gentle mindfulness session might help you find clarity."}
                {moods[selectedMood].label === "Happy" && "Wonderful! Let's capture this positive energy."}
                {moods[selectedMood].label === "Excited" && "Amazing energy! Channel this into something meaningful."}
              </p>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Start Mindfulness Session
              </Button>
            </motion.div>
          )}
        </Card>
      </div>
    </section>
  )
}
