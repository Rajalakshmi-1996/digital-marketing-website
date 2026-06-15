import {
  HeartHandshake,
  BarChart3,
  Wallet,
  Zap,
  MessageSquare,
  Sprout,
} from 'lucide-react'

const reasons = [
  {
    icon: HeartHandshake,
    title: 'Personalized Attention',
    description:
      'You work directly with me — not a rotating team of juniors. Your business gets focus it deserves.',
  },
  {
    icon: BarChart3,
    title: 'Results-Focused Strategy',
    description:
      'Every decision ties back to leads, sales, and revenue. No fluff, no vanity metrics.',
  },
  {
    icon: Wallet,
    title: 'Affordable Alternative to Agencies',
    description:
      'Agency-quality marketing without the bloated retainers and overhead costs.',
  },
  {
    icon: Zap,
    title: 'Fast Turnaround',
    description:
      'Quick, reliable delivery so you can start seeing momentum sooner rather than later.',
  },
  {
    icon: MessageSquare,
    title: 'Transparent Communication',
    description:
      'Clear updates, honest reporting, and no jargon. You always know what is happening and why.',
  },
  {
    icon: Sprout,
    title: 'Long-Term Growth Support',
    description:
      'I am invested in your sustainable growth, not just a one-off project that fizzles out.',
  },
]

export function WhyChoose() {
  return (
    <section className="bg-secondary/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Why Choose Me
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl">
            A partner who actually cares about your results
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="rounded-3xl border border-border bg-card p-7 shadow-sm"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-primary">
                <reason.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
                {reason.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
