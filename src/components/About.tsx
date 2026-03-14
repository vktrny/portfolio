import ScrollReveal from './ScrollReveal'

const SKILLS = [
  'Multi-Agent Orchestration',
  'Voice AI (WebRTC/Realtime API)',
  'Full-Stack TypeScript',
  'Next.js / React',
  'Monday.com Automation',
  'OpenAI / Anthropic / Google APIs',
  'Railway / Cloudflare / DevOps',
  'PostgreSQL / SQLite',
  'Real Estate Operations',
]

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Label */}
          <ScrollReveal className="lg:col-span-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-4">About</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-text-primary tracking-tight">
              Engineering AI<br />for the real world
            </h2>
          </ScrollReveal>

          {/* Content */}
          <div className="lg:col-span-3 space-y-6">
            <ScrollReveal delay={0.1}>
              <p className="font-body text-lg text-text-secondary leading-relaxed">
                Mike Palmer is an AI engineer and former real estate operations executive in NYC. After building and deploying production AI systems for a high-volume brokerage managing 8,000+ units, he now helps businesses automate operations with AI agents, voice bots, and intelligent workflows.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="font-body text-lg text-text-secondary leading-relaxed">
                His edge: domain expertise in messy, real-world business operations — not just ML theory. Every system he builds solves an actual problem for an actual business.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="flex flex-wrap gap-2 pt-4">
                {SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm font-mono text-accent bg-accent-muted rounded-md border border-accent/10 hover:border-accent/30 transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
