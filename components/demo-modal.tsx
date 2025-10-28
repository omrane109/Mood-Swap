"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { X, Play } from "lucide-react"

interface DemoModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function DemoModal({ isOpen, onClose }: DemoModalProps) {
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
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl"
          >
            <div className="bg-background rounded-2xl border border-border overflow-hidden shadow-2xl">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 text-muted-foreground hover:text-foreground transition-colors bg-background/80 rounded-full p-2"
              >
                <X size={24} />
              </button>

              <div className="relative w-full bg-black aspect-video flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="flex items-center justify-center w-20 h-20 rounded-full bg-primary cursor-pointer"
                >
                  <Play size={32} className="text-white fill-white ml-1" />
                </motion.div>
              </div>

              <div className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-2">MoodSnap / ZenDay Demo</h2>
                <p className="text-muted-foreground mb-6">
                  Watch how MoodSnap helps you track your emotions, practice mindfulness, and discover inner peace
                  through guided exercises and emotional insights.
                </p>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Start Free Trial</Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
