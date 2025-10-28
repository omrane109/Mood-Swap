"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import DemoModal from "@/components/demo-modal"
import BeginDayModal from "@/components/begin-day-modal"

export default function Hero({ scrollY }: { scrollY: number }) {
  const [isDemoOpen, setIsDemoOpen] = useState(false)
  const [isBeginDayOpen, setIsBeginDayOpen] = useState(false)

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ y: scrollY * 0.5 }}
            className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ y: scrollY * 0.3 }}
            className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Track Your Emotions
              </span>
              <br />
              <span className="text-foreground">Find Your Calm</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
          >
            A beautiful wellness app that helps you reflect on your moods, practice mindfulness, and discover inner
            peace through guided breathing and emotional insights.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
              onClick={() => setIsBeginDayOpen(true)}
            >
              Begin My Day
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 bg-transparent"
              onClick={() => setIsDemoOpen(true)}
            >
              Watch Demo
            </Button>
          </motion.div>

          {/* Floating mood bubbles */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
            className="mt-16 flex justify-center gap-4"
          >
            {["😊", "🧘", "💚"].map((emoji, i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -30, 0] }}
                transition={{ duration: 3 + i * 0.5, repeat: Number.POSITIVE_INFINITY }}
                className="text-5xl"
              >
                {emoji}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
      <BeginDayModal isOpen={isBeginDayOpen} onClose={() => setIsBeginDayOpen(false)} />
    </>
  )
}
