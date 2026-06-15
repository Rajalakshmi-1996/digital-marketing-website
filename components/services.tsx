import {
  Target,
  Code2,
  Workflow,
  LayoutTemplate,
  MousePointerClick,
  ArrowUpRight,
} from 'lucide-react'

const services = [
  {
    icon: Target,
    title: 'Lead Generation',
    description:
      'Attract a steady flow of qualified prospects with targeted campaigns built to fill your pipeline with people ready to buy.',
  },
  {
    icon: Code2,
    title: 'Website Development',
    description:
      'Fast, modern websites that build trust and turn casual visitors into paying customers across every device.',
  },
  {
    icon: Workflow,
    title: 'Marketing Automation',
    description:
      'Automated email and follow-up sequences that nurture leads and recover sales while you focus on running your business.',
  },
  {
    icon: LayoutTemplate,
    title: 'Landing Page Design',
    description:
      'High-converting landing pages engineered around a single goal: getting more enquiries and bookings.',
  },
  {
    icon: MousePointerClick,
    title: 'Conversion Optimization',
    description:
      'Data-driven testing and tweaks that squeeze more revenue from the traffic and customers you already have.',
  },
]

export function Services() {
  return (
    <section id="services" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Services
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl">
            Everything you need to grow online
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            Practical, benefit-driven marketing services designed to bring you
            more customers and measurable revenue.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <a
              key={service.title}
              href="#contact"
              className="group flex flex-col rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <service.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-xl font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Get started
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
