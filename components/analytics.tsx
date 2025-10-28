"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import Tabs from "@/components/tabs"

export default function Analytics() {
  const [selectedPeriod, setSelectedPeriod] = useState("week")

  const analyticsTabs = [
    {
      id: "week",
      label: "Weekly",
      content: (
        <div className="space-y-4">
          {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="text-sm font-medium text-muted-foreground w-20">{day}</span>
              <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${60 + Math.random() * 40}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "month",
      label: "Monthly",
      content: (
        <div className="space-y-4">
          {["Week 1", "Week 2", "Week 3", "Week 4"].map((week, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="text-sm font-medium text-muted-foreground w-20">{week}</span>
              <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${70 + Math.random() * 30}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "year",
      label: "Yearly",
      content: (
        <div className="space-y-4">
          {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="text-sm font-medium text-muted-foreground w-12">{month}</span>
              <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${50 + Math.random() * 50}%` }}
                  transition={{ duration: 0.8, delay: i * 0.05 }}
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
      ),
    },
  ]

  return (
    <section
      id="analytics"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-secondary/20 to-transparent"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Understand Your Emotions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Beautiful visualizations help you discover patterns and triggers in your emotional journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Mood Trends with Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 bg-white/50 backdrop-blur border-border h-full">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Mood Trends</h3>
              <Tabs tabs={analyticsTabs} defaultTab="week" />
            </Card>
          </motion.div>

          {/* Insights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-border">
              <div className="flex items-start gap-4">
                <span className="text-3xl">🔍</span>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Trigger Detected</h4>
                  <p className="text-sm text-muted-foreground">
                    You often feel stressed on Mondays. Try a calming routine to start your week.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-accent/10 to-primary/10 border-border">
              <div className="flex items-start gap-4">
                <span className="text-3xl">🌸</span>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Mindfulness Streak</h4>
                  <p className="text-sm text-muted-foreground">
                    You've been consistent for 7 days! Keep nurturing your peace.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-yellow-100/50 to-primary/10 border-border">
              <div className="flex items-start gap-4">
                <span className="text-3xl">🔮</span>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Tomorrow's Forecast</h4>
                  <p className="text-sm text-muted-foreground">
                    Based on your patterns, tomorrow may bring calm energy. 🌤️
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
