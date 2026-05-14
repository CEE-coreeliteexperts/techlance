'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'NexusPay',
    category: 'Fintech Platform',
    description:
      'End-to-end payment infrastructure processing $2B+ annually with real-time analytics and fraud detection.',
    tags: ['React', 'Node.js', 'AWS', 'PostgreSQL'],
    metric: '2B+ transactions',
  },
  {
    title: 'Meridian Health',
    category: 'Healthcare SaaS',
    description:
      'HIPAA-compliant patient management platform serving 500+ clinics with telehealth integration.',
    tags: ['Next.js', 'Python', 'GCP', 'FHIR'],
    metric: '500+ clinics',
  },
  {
    title: 'Velocity AI',
    category: 'AI/ML Platform',
    description:
      'Enterprise machine learning platform enabling non-technical teams to build and deploy predictive models.',
    tags: ['Python', 'TensorFlow', 'Kubernetes', 'React'],
    metric: '40% faster deployment',
  },
  {
    title: 'Atlas Logistics',
    category: 'Supply Chain',
    description:
      'Real-time fleet management and route optimization system reducing operational costs by 35%.',
    tags: ['React Native', 'Go', 'Azure', 'IoT'],
    metric: '35% cost reduction',
  },
  {
    title: 'Prism Analytics',
    category: 'Data Platform',
    description:
      'Business intelligence dashboard aggregating 50+ data sources for Fortune 100 executive decision-making.',
    tags: ['TypeScript', 'D3.js', 'Snowflake', 'dbt'],
    metric: '50+ integrations',
  },
  {
    title: 'Onward Education',
    category: 'EdTech',
    description:
      'Adaptive learning platform personalizing curriculum for 2M+ students across 30 countries.',
    tags: ['Next.js', 'Python', 'Redis', 'WebRTC'],
    metric: '2M+ students',
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-16 lg:py-20 border-y border-border/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mb-10 lg:mb-12"
        >
          <p className="text-xs font-medium text-primary uppercase tracking-[0.2em] mb-4">
            Selected Work
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight">
            Products we have built speak for themselves
          </h2>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            A curated selection of enterprise-grade projects delivered across
            fintech, healthcare, AI, and logistics verticals.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative bg-background/70 border border-border/40 rounded-xl overflow-hidden hover:border-primary/20 transition-all duration-500 hover:shadow-lg hover:shadow-primary/[0.03] cursor-pointer"
            >
              {/* Top colored accent bar */}
              <div className="h-1 bg-gradient-to-r from-primary/20 via-primary/40 to-secondary/20 group-hover:from-primary/30 group-hover:via-primary/50 group-hover:to-secondary/30 transition-all duration-500" />

              <div className="p-6 lg:p-7">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-xs font-medium text-primary/80 uppercase tracking-wider">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-semibold text-foreground mt-1 group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg border border-border/40 flex items-center justify-center opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight
                      size={14}
                      className="text-primary"
                    />
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-md bg-muted/60 text-muted-foreground font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Metric */}
                <div className="pt-4 border-t border-border/30">
                  <span className="text-sm font-semibold text-foreground">
                    {project.metric}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
