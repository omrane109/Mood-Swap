"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import Features from "@/components/features"
import MoodTracker from "@/components/mood-tracker"
import Mindfulness from "@/components/mindfulness"
import Analytics from "@/components/analytics"
import CTA from "@/components/cta"
import Footer from "@/components/footer"

export default function Home() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-secondary/30 to-background">
      <Header />
      <Hero scrollY={scrollY} />
      <Features />
      <MoodTracker />
      <Mindfulness />
      <Analytics />
      <CTA />
      <Footer />
    </main>
  )
}
