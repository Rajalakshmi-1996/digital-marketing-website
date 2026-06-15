import Image from 'next/image'
import { Button } from '@/components/ui/button'

export function About() {
  return (
    <section id="about" className="bg-background py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative order-last lg:order-first">
          <div className="absolute -bottom-6 -left-6 -z-10 size-40 rounded-3xl bg-primary/10" />
          <div className="overflow-hidden rounded-[2rem] border border-border shadow-xl">
            <Image
              src="/images/about-portrait.png"
              alt="Portrait of your digital marketing growth partner at a modern office desk"
              width={620}
              height={680}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            About Me
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl">
            Your Growth Partner, Not Just Another Marketer
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
            I started The FELICE MARKETING because too many small businesses were being
            overcharged and underserved by big agencies. My mission is simple:
            help you attract more of the right customers and build a marketing
            engine that keeps growing with you.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
            From your first website to fully automated lead campaigns, I handle
            the strategy and the execution — so you can stay focused on serving
            your customers.
          </p>

          <Button asChild size="lg" className="mt-9 rounded-full px-7">
            <a href="#contact">Reach Out</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
