"use client"

import { useEffect, useState } from "react"

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const [isPointer, setIsPointer] = useState(false)

  useEffect(() => {
    // Only show custom cursor on desktop
    const isTouchDevice = "ontouchstart" in window
    if (isTouchDevice) return

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)

      const target = e.target as HTMLElement
      setIsPointer(
        window.getComputedStyle(target).cursor === "pointer" ||
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") !== null ||
        target.closest("button") !== null
      )
    }

    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseenter", handleMouseEnter)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseenter", handleMouseEnter)
    }
  }, [])

  if (!isVisible) return null

  return (
    <>
      <div
        className="pointer-events-none fixed z-[9999] hidden rounded-full bg-primary md:block"
        style={{
          left: position.x - 4,
          top: position.y - 4,
          width: 8,
          height: 8,
          transition: "transform 0.1s ease",
          transform: isPointer ? "scale(2)" : "scale(1)",
        }}
      />
      <div
        className="pointer-events-none fixed z-[9998] hidden rounded-full border border-primary/40 md:block"
        style={{
          left: position.x - 20,
          top: position.y - 20,
          width: 40,
          height: 40,
          transition: "transform 0.3s ease, left 0.15s ease, top 0.15s ease",
          transform: isPointer ? "scale(1.5)" : "scale(1)",
        }}
      />
    </>
  )
}
