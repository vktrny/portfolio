import ScrollReveal from './ScrollReveal'

interface Project {
  title: string
  description: string
  tags: string[]
  metric: string
}

const PROJECTS: Project[] = [
  {
    title: 'Multi-Agent System (MAS) Framework',
    description: 'Production-grade agent orchestration framework with planning-first architecture. 6,300+ lines of code, 423 passing tests, knowledge-grounded orchestration.',
    tags: ['TypeScript', 'Multi-Agent', 'OpenAI', 'Testing'],
    metric: '423 tests, 0 failures',
  },
  {
    title: 'AI Voice Touring Agent',
    description: 'Voice-first AI agent for apartment tours using WebRTC and OpenAI Realtime API. Sub-300ms response latency, source-grounded answers via MCP protocol.',
    tags: ['Voice AI', 'WebRTC', 'OpenAI Realtime', 'MCP'],
    metric: '<300ms latency',
  },
  {
    title: 'Monday.com AI Agent Platform',
    description: 'Autonomous AI agents operating as virtual employees inside Monday.com. Data quality scanning, commission auditing, webhook-driven real-time processing. Deployed and running in production.',
    tags: ['Monday.com', 'AI Agents', 'PostgreSQL', 'Redis', 'BullMQ'],
    metric: 'Running in production',
  },
  {
    title: 'AR Collections Dashboard',
    description: 'Full-stack business intelligence platform for accounts receivable tracking. Deal entry, proof uploads (Cloudflare R2), aging reports, cash flow projections, priority queue.',
    tags: ['Next.js', 'Railway', 'Cloudflare R2', 'Google Auth'],
    metric: '$250K+ AR tracked',
  },
  {
    title: 'Listing Photo Enhancement Platform',
    description: 'AI-powered photo enhancement pipeline with spatial consistency. 4 processing modes (enhance, stage, generate, reshoot) with instruction-driven prompt engineering.',
    tags: ['Computer Vision', 'AI Pipeline', 'Next.js', 'R2'],
    metric: '4 AI pipeline modes',
  },
  {
    title: 'Real Estate Analytics Dashboard',
    description: 'StreetEasy analytics with VTI tracking, cost analysis, agent leaderboard, 6 PDF report types, and AI-powered search across 500+ inventory units.',
    tags: ['Analytics', 'PDF Reports', 'SQLite', 'AI Search'],
    metric: '8,100+ units analyzed',
  },
]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <ScrollReveal delay={index * 0.1}>
      <div className="group relative h-full rounded-lg border border-white/[0.06] bg-bg-secondary p-6 hover:border-accent/20 transition-all duration-300">
        {/* Metric badge */}
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-muted border border-accent/10 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="text-xs font-mono text-accent">{project.metric}</span>
        </div>

        <h3 className="font-display font-semibold text-xl text-text-primary mb-3 group-hover:text-accent transition-colors duration-200">
          {project.title}
        </h3>

        <p className="font-body text-sm text-text-secondary leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs font-mono text-text-muted bg-bg-tertiary rounded border border-white/[0.04]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Hover glow */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-b from-accent/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>
    </ScrollReveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-4">Projects</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text-primary tracking-tight mb-12">
            Production systems,<br />not proof of concepts
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
