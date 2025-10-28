"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import ScheduleDemoModal from "@/components/schedule-demo-modal"

export default function CTA() {
  const [isScheduleOpen, setIsScheduleOpen] = useState(false)

  return (
    <>
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-3xl p-12 sm:p-16 border border-primary/30">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Ready to Transform Your Emotional Wellness?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of people discovering inner peace, emotional clarity, and mindful living with MoodSnap /
              ZenDay.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
                Start Your Journey Free
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10 bg-transparent"
                onClick={() => setIsScheduleOpen(true)}
              >
                Schedule Demo
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

      <ScheduleDemoModal isOpen={isScheduleOpen} onClose={() => setIsScheduleOpen(false)} />
    </>
  )
}
