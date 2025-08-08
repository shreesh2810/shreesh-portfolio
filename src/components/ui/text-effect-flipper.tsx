"use client"

import * as React from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

interface FlipLinkProps {
  href: string
  children: React.ReactNode
  className?: string
}

export function FlipLink({ href, children, className }: FlipLinkProps) {
  const [isHovered, setIsHovered] = React.useState(false)

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "relative inline-block text-2xl font-bold text-black transition-colors duration-300 hover:text-electric-blue",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
    >
      <motion.span
        className="block"
        animate={{
          rotateX: isHovered ? -90 : 0,
        }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.span>
      <motion.span
        className="absolute inset-0 block"
        animate={{
          rotateX: isHovered ? 0 : 90,
        }}
        transition={{ duration: 0.3 }}
        style={{ transformOrigin: "50% 50% -20px" }}
      >
        {children}
      </motion.span>
    </motion.a>
  )
} 