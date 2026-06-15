import { PhoneCall, Lightbulb, Rocket, LineChart } from 'lucide-react'

const steps = [
  {
    icon: PhoneCall,
    step: '01',
    title: 'Discovery Call',
    description:
      'We talk through your goals, audience, and challenges so I understand exactly what success looks like for you.',
  },
  {
    icon: Lightbulb,
    step: '02',
    title: 'Strategy',
    description:
      'I build a clear, prioritized marketing plan mapped to your budget and the fastest path to more customers.',
  },
  {
    icon: Rocket,
    step: '03',
    title: 'Implementation',
    description:
      'I bring the plan to life — websites, campaigns, automation, and pages — all done for you.',
  },
  {
    icon: LineChart,
    step: '04',
    title: 'Growth & Optimization',
    description:
      'We track results, refine what works, and keep scaling your growth month after month.',
  },
]

export function Process() {
  return (
    <section className="bg-secondary/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            The Process
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl">
            A simple path from where you are to growth
          </h2>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.step}
              className="relative rounded-3xl border border-border bg-card p-7 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <step.icon className="size-6" aria-hidden="true" />
                </span>
                <span className="font-heading text-3xl font-bold text-primary/15">
                  {step.step}
                </span>
              </div>
              <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {step.description}
              </p>
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-3 top-1/2 hidden size-6 -translate-y-1/2 items-center justify-center text-primary/30 lg:flex"
                >
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
