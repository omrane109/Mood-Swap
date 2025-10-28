"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Tabs from "@/components/tabs"
import BreathingExercise from "@/components/breathing-exercise"
import BodyScanExercise from "@/components/body-scan-exercise"
import MeditationExercise from "@/components/meditation-exercise"
import GratitudeExercise from "@/components/gratitude-exercise"

const activities = [
  {
    title: "2-Min Breathing",
    description: "Guided breathing exercise with visual rhythm",
    duration: "2 min",
    icon: "🌬️",
    details: "A quick breathing exercise to calm your nervous system. Perfect for work breaks.",
  },
  {
    title: "Body Scan",
    description: "Progressive relaxation from head to toe",
    duration: "5 min",
    icon: "🪞",
    details: "Systematically relax each part of your body for deep relaxation.",
  },
  {
    title: "Mindful Meditation",
    description: "Calm your mind with guided meditation",
    duration: "10 min",
    icon: "🧘",
    details: "A comprehensive meditation session to center your thoughts.",
  },
  {
    title: "Gratitude Reflection",
    description: "Reflect on things you're grateful for",
    duration: "3 min",
    icon: "🙏",
    details: "Shift your perspective by focusing on gratitude.",
  },
]

export default function Mindfulness() {
  const [selectedActivity, setSelectedActivity] = useState(0)
  const [openExercise, setOpenExercise] = useState<string | null>(null)

  const activityTabs = activities.map((activity, i) => ({
    id: `activity-${i}`,
    label: activity.title,
    content: (
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-muted-foreground mb-4">{activity.details}</p>
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold text-primary bg-primary/20 px-3 py-1 rounded-full">
                {activity.duration}
              </span>
              <span className="text-2xl">{activity.icon}</span>
            </div>
          </div>
        </div>
        <Button
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground mt-4"
          onClick={() => setOpenExercise(activity.title)}
        >
          Start Now
        </Button>
      </div>
    ),
  }))

  return (
    <>
      <section id="mindfulness" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Mindfulness Activities</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose from guided exercises tailored to your emotional state.
            </p>
          </motion.div>

          {/* Desktop Grid View */}
          <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 gap-6">
            {activities.map((activity, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-border hover:border-primary/50 transition-all cursor-pointer group">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-4xl">{activity.icon}</span>
                    <span className="text-xs font-semibold text-primary bg-primary/20 px-3 py-1 rounded-full">
                      {activity.duration}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{activity.title}</h3>
                  <p className="text-muted-foreground mb-4">{activity.description}</p>
                  <Button
                    variant="outline"
                    className="w-full border-primary text-primary hover:bg-primary/10 group-hover:bg-primary/20 transition-colors bg-transparent"
                    onClick={() => setOpenExercise(activity.title)}
                  >
                    Start Now
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Mobile Tabs View */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:hidden"
          >
            <Card className="p-6 bg-white/50 backdrop-blur border-border">
              <Tabs tabs={activityTabs} defaultTab="activity-0" />
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Exercise Modals */}
      <BreathingExercise isOpen={openExercise === "2-Min Breathing"} onClose={() => setOpenExercise(null)} />
      <BodyScanExercise isOpen={openExercise === "Body Scan"} onClose={() => setOpenExercise(null)} />
      <MeditationExercise isOpen={openExercise === "Mindful Meditation"} onClose={() => setOpenExercise(null)} />
      <GratitudeExercise isOpen={openExercise === "Gratitude Reflection"} onClose={() => setOpenExercise(null)} />
    </>
  )
}
