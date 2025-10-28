"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import SignInModal from "@/components/sign-in-modal"

export default function Header() {
  const [isSignInOpen, setIsSignInOpen] = useState(false)

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white font-bold text-lg">Z</span>
            </div>
            <div>
              <h1 className="font-bold text-lg text-foreground">MoodSnap</h1>
              <p className="text-xs text-muted-foreground">ZenDay</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-foreground hover:text-primary transition-colors">
              Features
            </a>
            <a href="#mood" className="text-sm text-foreground hover:text-primary transition-colors">
              Mood Tracking
            </a>
            <a href="#mindfulness" className="text-sm text-foreground hover:text-primary transition-colors">
              Mindfulness
            </a>
            <a href="#analytics" className="text-sm text-foreground hover:text-primary transition-colors">
              Analytics
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              className="text-foreground hover:bg-secondary"
              onClick={() => setIsSignInOpen(true)}
            >
              Sign In
            </Button>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Get Started</Button>
          </div>
        </div>
      </motion.header>

      <SignInModal isOpen={isSignInOpen} onClose={() => setIsSignInOpen(false)} />
    </>
  )
}
