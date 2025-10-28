"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"

const features = [
  {
    icon: "🎨",
    title: "Mood Palette Journal",
    description:
      "Each mood creates a unique color palette. Watch your emotional timeline unfold as beautiful gradients.",
  },
  {
    icon: "🫧",
    title: "Mood Bubble Visualization",
    description:
      "Interactive floating bubbles represent your emotions. Size shows intensity, color shows emotion type.",
  },
  {
    icon: "📷",
    title: "Photo Reflection",
    description: "Upload daily photos and auto-extract dominant colors to match with your mood palette.",
  },
  {
    icon: "🎡",
    title: "Emotion Wheel",
    description: "Select emotions from Plutchik's wheel with an intuitive radial interface and smooth interactions.",
  },
  {
    icon: "🌬️",
    title: "Guided Breathing",
    description: "Expanding circle synced with your breathing rhythm. Includes ambient sounds and haptic feedback.",
  },
  {
    icon: "🎧",
    title: "Soundscapes",
    description: "Dynamic ambient sounds auto-selected by your mood. Rain, ocean, wind chimes, and more.",
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#e8f4f5] to-[#d4e8ea]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-[#232946] mb-4">Emotionally Intelligent Features</h2>
          <p className="text-lg text-[#3a3a3a] max-w-2xl mx-auto">
            Designed with empathy and psychology to help you understand and heal your emotions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <Card className="h-full p-6 bg-white backdrop-blur border-[#a5c9ca]/30 hover:border-[#a5c9ca] transition-all shadow-sm hover:shadow-md">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-[#232946] mb-2">{feature.title}</h3>
                <p className="text-[#3a3a3a]/80">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
