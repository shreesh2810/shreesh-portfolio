"use client"

import * as React from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

interface SkiperCardProps {
  title: string
  description: string
  image: {
    step1light1: string
    step1light2: string
    step2light1: string
    step2light2: string
    step3light: string
    step4light: string
    alt: string
  }
  step1img1Class?: string
  step1img2Class?: string
  step2img1Class?: string
  step2img2Class?: string
  step3imgClass?: string
  step4imgClass?: string
  bgClass?: string
  className?: string
}

export function SkiperCard({
  title,
  description,
  image,
  step1img1Class,
  step1img2Class,
  step2img1Class,
  step2img2Class,
  step3imgClass,
  step4imgClass,
  bgClass,
  className,
}: SkiperCardProps) {
  const [step, setStep] = React.useState(1)

  return (
    <div
      className={cn(
        "group relative h-[600px] w-full overflow-hidden rounded-[28px] bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 p-8 transition-all duration-500 hover:scale-[1.02]",
        bgClass,
        className
      )}
      onMouseEnter={() => setStep(2)}
      onMouseLeave={() => setStep(1)}
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/10 via-transparent to-emerald-green/10 opacity-50" />
      
      {/* Content */}
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="space-y-4">
          <motion.h2 
            className="text-3xl font-bold text-white md:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {title}
          </motion.h2>
          <motion.p 
            className="text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {description}
          </motion.p>
        </div>

        {/* Interactive Images */}
        <div className="relative h-64 w-full">
          {/* Step 1 Images */}
          <motion.img
            src={image.step1light1}
            alt={image.alt}
            className={cn(
              "absolute h-32 w-32 object-cover rounded-lg border border-white/10",
              step1img1Class
            )}
            initial={{ opacity: 1, scale: 1 }}
            animate={{ 
              opacity: step === 1 ? 1 : 0,
              scale: step === 1 ? 1 : 0.8,
              y: step === 1 ? 0 : -20
            }}
            transition={{ duration: 0.5 }}
          />
          <motion.img
            src={image.step1light2}
            alt={image.alt}
            className={cn(
              "absolute h-32 w-32 object-cover rounded-lg border border-white/10",
              step1img2Class
            )}
            initial={{ opacity: 1, scale: 1 }}
            animate={{ 
              opacity: step === 1 ? 1 : 0,
              scale: step === 1 ? 1 : 0.8,
              y: step === 1 ? 0 : 20
            }}
            transition={{ duration: 0.5, delay: 0.1 }}
          />

          {/* Step 2 Images */}
          <motion.img
            src={image.step2light1}
            alt={image.alt}
            className={cn(
              "absolute h-32 w-32 object-cover rounded-lg border border-white/10",
              step2img1Class
            )}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: step === 2 ? 1 : 0,
              scale: step === 2 ? 1 : 0.8,
              y: step === 2 ? 0 : -20
            }}
            transition={{ duration: 0.5 }}
          />
          <motion.img
            src={image.step2light2}
            alt={image.alt}
            className={cn(
              "absolute h-32 w-32 object-cover rounded-lg border border-white/10",
              step2img2Class
            )}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: step === 2 ? 1 : 0,
              scale: step === 2 ? 1 : 0.8,
              y: step === 2 ? 0 : 20
            }}
            transition={{ duration: 0.5, delay: 0.1 }}
          />

          {/* Step 3 Image */}
          <motion.img
            src={image.step3light}
            alt={image.alt}
            className={cn(
              "absolute h-48 w-48 object-cover rounded-lg border border-white/10",
              step3imgClass
            )}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: step === 3 ? 1 : 0,
              scale: step === 3 ? 1 : 0.8
            }}
            transition={{ duration: 0.5 }}
          />

          {/* Step 4 Image */}
          <motion.img
            src={image.step4light}
            alt={image.alt}
            className={cn(
              "absolute h-48 w-48 object-cover rounded-lg border border-white/10",
              step4imgClass
            )}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: step === 4 ? 1 : 0,
              scale: step === 4 ? 1 : 0.8
            }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>
    </div>
  )
} 