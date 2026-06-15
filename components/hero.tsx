import Image from 'next/image'
import { ArrowRight, Users, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'

const trustBadges = [
  { icon: ShieldCheck, label: 'Transparent reporting' },
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-accent/60 via-background to-background pt-28 pb-16 sm:pt-32 lg:pt-40 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 size-[28rem] rounded-full bg-primary/10 blur-3xl"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        <div className="flex flex-col items-start">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            <Users className="size-4" aria-hidden="true" />
            Your dedicated growth partner
          </span>

          <h1 className="mt-6 font-heading text-4xl font-extrabold leading-[1.1] tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl">
            Helping Businesses Get More Customers &amp; Grow Online
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            I help small and local businesses generate qualified leads, improve
            their online visibility, and increase revenue with marketing that is
            built around real results — not vanity metrics.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              render={<a href="#contact" />}
              size="lg"
              className="rounded-full px-7 text-base"
            >
              Reach Out
              <ArrowRight className="size-5" aria-hidden="true" />
            </Button>
            <Button
              render={<a href="#services" />}
              size="lg"
              variant="outline"
              className="rounded-full px-7 text-base"
            >
              View Services
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {trustBadges.map((badge) => (
              <li
                key={badge.label}
                className="flex items-center gap-2 text-sm font-medium text-muted-foreground"
              >
                <badge.icon className="size-4 text-primary" aria-hidden="true" />
                {badge.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-[2rem] bg-primary/10 blur-2xl" />
          <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-2xl shadow-primary/10">
            <Image
              src="/images/hero-illustration.png"
              alt="Digital marketing dashboard showing growth charts and customer acquisition metrics"
              width={720}
              height={620}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
