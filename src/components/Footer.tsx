export default function Footer() {
  return (
    <footer className="relative py-8 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-text-muted">
          © 2026 Mike Palmer. Built with TypeScript, deployed on the edge.
        </p>
        <div className="flex items-center gap-1 font-mono text-xs text-text-muted">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          <span>All systems operational</span>
        </div>
      </div>
    </footer>
  )
}
