"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { X, Volume2, VolumeX } from "lucide-react"

interface BreathingExerciseProps {
  isOpen: boolean
  onClose: () => void
}

export default function BreathingExercise({ isOpen, onClose }: BreathingExerciseProps) {
  const [isActive, setIsActive] = useState(false)
  const [cycle, setCycle] = useState(0)
  const [selectedSound, setSelectedSound] = useState<string>("ocean")
  const [isMuted, setIsMuted] = useState(false)
  const audioContextRef = useRef<AudioContext | null>(null)
  const oscillatorRef = useRef<OscillatorNode | null>(null)
  const gainNodeRef = useRef<GainNode | null>(null)

  useEffect(() => {
    if (!isActive || isMuted) {
      if (oscillatorRef.current) {
        oscillatorRef.current.stop()
        oscillatorRef.current = null
      }
      return
    }

    // Create audio context
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
    }

    const audioContext = audioContextRef.current
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    // Configure sound based on selection
    const soundConfigs: Record<string, { frequency: number; type: OscillatorType }> = {
      ocean: { frequency: 110, type: "sine" },
      rain: { frequency: 200, type: "sine" },
      forest: { frequency: 150, type: "triangle" },
      wind: { frequency: 80, type: "sine" },
    }

    const config = soundConfigs[selectedSound] || soundConfigs.ocean

    oscillator.type = config.type
    oscillator.frequency.setValueAtTime(config.frequency, audioContext.currentTime)

    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.start()
    oscillatorRef.current = oscillator
    gainNodeRef.current = gainNode

    return () => {
      if (oscillatorRef.current) {
        oscillatorRef.current.stop()
        oscillatorRef.current = null
      }
    }
  }, [isActive, selectedSound, isMuted])

  useEffect(() => {
    if (!isActive) return

    const interval = setInterval(() => {
      setCycle((prev) => (prev + 1) % 4)
    }, 4000)

    return () => clearInterval(interval)
  }, [isActive])

  const phases = ["Inhale", "Hold", "Exhale", "Hold"]
  const scales = [1.2, 1.2, 0.8, 0.8]

  const soundOptions = [
    { id: "ocean", label: "Ocean Waves", emoji: "🌊" },
    { id: "rain", label: "Gentle Rain", emoji: "🌧️" },
    { id: "forest", label: "Forest Breeze", emoji: "🌲" },
    { id: "wind", label: "Soft Wind", emoji: "💨" },
  ]

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-gradient-to-br from-[#e0ebe8] via-[#f8fafb] to-[#a5c9ca]/20 rounded-3xl border border-primary/30 shadow-2xl p-8 md:p-12 max-w-lg w-full relative overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary/10 rounded-full"
              initial={{
                x: Math.random() * 100 + "%",
                y: Math.random() * 100 + "%",
                scale: Math.random() * 0.5 + 0.5,
              }}
              animate={{
                y: [null, Math.random() * -20 - 10 + "%"],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: Math.random() * 3 + 4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">2-Min Breathing</h2>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors p-2 hover:bg-primary/10 rounded-full"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex flex-col items-center justify-center space-y-8">
            <div className="relative">
              <motion.div
                animate={{
                  scale: scales[cycle],
                  rotate: isActive ? 360 : 0,
                }}
                transition={{
                  scale: { duration: 4, ease: "easeInOut" },
                  rotate: { duration: 16, ease: "linear", repeat: Number.POSITIVE_INFINITY },
                }}
                className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center shadow-2xl relative"
              >
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/50 to-accent/50 blur-xl" />
                <div className="relative text-center z-10">
                  <p className="text-white text-lg md:text-xl font-bold drop-shadow-lg">{phases[cycle]}</p>
                  <p className="text-white/90 text-sm mt-1">4 seconds</p>
                </div>
              </motion.div>
            </div>

            <div className="text-center">
              <p className="text-muted-foreground text-sm md:text-base">
                Follow the circle's rhythm. Breathe in as it expands, out as it contracts.
              </p>
            </div>

            <div className="w-full space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-foreground">Ambient Sound</p>
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 hover:bg-primary/10 rounded-full transition-colors"
                >
                  {isMuted ? (
                    <VolumeX size={20} className="text-muted-foreground" />
                  ) : (
                    <Volume2 size={20} className="text-primary" />
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {soundOptions.map((sound) => (
                  <button
                    key={sound.id}
                    onClick={() => setSelectedSound(sound.id)}
                    className={`p-3 rounded-xl border-2 transition-all ${
                      selectedSound === sound.id
                        ? "border-primary bg-primary/10 shadow-md"
                        : "border-primary/20 bg-white/50 hover:border-primary/40"
                    }`}
                  >
                    <span className="text-2xl mb-1 block">{sound.emoji}</span>
                    <span className="text-xs font-medium text-foreground">{sound.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full space-y-3">
              <Button
                onClick={() => setIsActive(!isActive)}
                className="w-full bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl transition-all"
                size="lg"
              >
                {isActive ? "Pause Exercise" : "Start Exercise"}
              </Button>
              <Button
                onClick={onClose}
                variant="outline"
                className="w-full border-primary/30 text-primary hover:bg-primary/10 bg-white/50"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
