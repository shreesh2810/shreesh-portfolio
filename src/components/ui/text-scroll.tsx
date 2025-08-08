"use client"

import * as React from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

interface TextScrollProps {
  text: string
  className?: string
  default_velocity?: number
}

export function TextScroll({ text, className, default_velocity = 5 }: TextScrollProps) {
  const [velocity, setVelocity] = React.useState(default_velocity)
  const [isHovered, setIsHovered] = React.useState(false)

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="flex whitespace-nowrap"
        animate={{
          x: [0, -50],
        }}
        transition={{
          duration: 20 / velocity,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <span className="mr-8">{text}</span>
        <span className="mr-8">{text}</span>
        <span className="mr-8">{text}</span>
        <span className="mr-8">{text}</span>
        <span className="mr-8">{text}</span>
        <span className="mr-8">{text}</span>
      </motion.div>
    </div>
  )
} 