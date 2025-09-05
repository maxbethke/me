'use client'

import { useState, useEffect } from 'react'

interface TypeAnimationProps {
  texts: string[]
  className?: string
  speed?: number
  pauseDuration?: number
}

// Helper function to find common prefix between two strings
const getCommonPrefix = (str1: string, str2: string): string => {
  let i = 0
  while (i < str1.length && i < str2.length && str1[i] === str2[i]) {
    i++
  }
  return str1.substring(0, i)
}

export const TypeAnimation: React.FC<TypeAnimationProps> = ({ 
  texts, 
  className,
  speed = 100,
  pauseDuration = 2000
}) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [targetText, setTargetText] = useState('')

  useEffect(() => {
    const text = texts[currentTextIndex]
    const nextText = texts[(currentTextIndex + 1) % texts.length]
    
    if (!targetText) {
      setTargetText(text)
    }

    const timeout = setTimeout(() => {
      if (isDeleting) {
        // Find common prefix with next text
        const commonPrefix = getCommonPrefix(text, nextText)
        
        // Only delete until we reach the common prefix
        if (currentText.length > commonPrefix.length) {
          setCurrentText(currentText.substring(0, currentText.length - 1))
        } else {
          setIsDeleting(false)
          setCurrentTextIndex((prev) => (prev + 1) % texts.length)
          setTargetText(nextText)
        }
      } else {
        // Type the target text
        if (currentText.length < targetText.length) {
          setCurrentText(targetText.substring(0, currentText.length + 1))
        } else if (currentText === targetText) {
          setTimeout(() => setIsDeleting(true), pauseDuration)
        }
      }
    }, isDeleting ? speed / 2 : speed)

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentTextIndex, texts, speed, pauseDuration, targetText])

  return (
    <span className={className}>
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  )
}