import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const LINES = [
  { prefix: '$ ', text: 'deploying voice agent to production...', color: '#3b82f6' },
  { prefix: '✓ ', text: '423 tests passing, 0 failures', color: '#22c55e' },
  { prefix: '$ ', text: 'processing 8,100 units...', color: '#3b82f6' },
  { prefix: '✓ ', text: 'AI agent handling 47 Monday.com boards...', color: '#22c55e' },
  { prefix: '$ ', text: 'voice latency: 287ms — within SLA', color: '#3b82f6' },
  { prefix: '✓ ', text: 'multi-agent orchestration online', color: '#22c55e' },
]

export default function AnimatedTerminal() {
  const [displayedLines, setDisplayedLines] = useState<{ text: string; prefix: string; color: string }[]>([])
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [currentCharIndex, setCurrentCharIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (currentLineIndex >= LINES.length) {
      // Reset after a pause
      const timeout = setTimeout(() => {
        setDisplayedLines([])
        setCurrentLineIndex(0)
        setCurrentCharIndex(0)
        setIsTyping(true)
      }, 3000)
      return () => clearTimeout(timeout)
    }

    if (!isTyping) return

    const currentLine = LINES[currentLineIndex]
    const fullText = currentLine.text

    if (currentCharIndex < fullText.length) {
      const speed = 25 + Math.random() * 35 // Variable typing speed
      const timeout = setTimeout(() => {
        setCurrentCharIndex(prev => prev + 1)
      }, speed)
      return () => clearTimeout(timeout)
    } else {
      // Line complete, move to next
      const timeout = setTimeout(() => {
        setDisplayedLines(prev => [...prev, currentLine])
        setCurrentLineIndex(prev => prev + 1)
        setCurrentCharIndex(0)
      }, 400)
      return () => clearTimeout(timeout)
    }
  }, [currentLineIndex, currentCharIndex, isTyping])

  // Auto scroll
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [displayedLines, currentCharIndex])

  const currentLine = LINES[currentLineIndex]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="relative w-full max-w-xl mx-auto lg:mx-0"
    >
      {/* Terminal chrome */}
      <div className="rounded-lg border border-white/[0.06] bg-[#0d0d0f] shadow-2xl shadow-black/50 overflow-hidden">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-[#111113]">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <div className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="text-xs font-mono text-text-muted ml-2">mike@production ~ </span>
        </div>

        {/* Terminal body */}
        <div
          ref={containerRef}
          className="p-4 font-mono text-sm leading-relaxed h-[200px] overflow-hidden"
        >
          {/* Completed lines */}
          {displayedLines.map((line, i) => (
            <div key={i} className="mb-1">
              <span className="text-text-muted">{line.prefix}</span>
              <span style={{ color: line.color }}>{line.text}</span>
            </div>
          ))}

          {/* Currently typing line */}
          {currentLine && currentLineIndex < LINES.length && (
            <div className="mb-1">
              <span className="text-text-muted">{currentLine.prefix}</span>
              <span style={{ color: currentLine.color }}>
                {currentLine.text.slice(0, currentCharIndex)}
              </span>
              <span className="inline-block w-[8px] h-[16px] bg-accent ml-[1px] animate-blink align-middle" />
            </div>
          )}
        </div>
      </div>

      {/* Glow effect behind terminal */}
      <div className="absolute -inset-[1px] rounded-lg bg-gradient-to-b from-accent/20 to-transparent -z-10 blur-xl opacity-30" />
    </motion.div>
  )
}
