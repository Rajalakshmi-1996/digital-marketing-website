import { Globe, Briefcase, Stethoscope, Building2, Dumbbell, GraduationCap } from 'lucide-react'

const industries = [
  { icon: Briefcase, label: 'Coaches & Consultants' },
  { icon: Building2, label: 'Real Estate Agents' },
  { icon: Stethoscope, label: 'Clinics & Healthcare' },
  { icon: Dumbbell, label: 'Gyms & Fitness' },
  { icon: GraduationCap, label: 'Startups' },
  { icon: Globe, label: 'Local & Small Businesses' },
]

export function ServiceAreas() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 text-primary-foreground lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-primary-foreground/10 blur-2xl"
      />
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <Globe className="mx-auto size-10" aria-hidden="true" />
        <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Helping Businesses Worldwide
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-primary-foreground/85 text-pretty">
          Wherever your customers are, I can help you reach them. I work
          remotely with businesses across the globe and a wide range of
          industries.
        </p>

        <ul className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3">
          {industries.map((industry) => (
            <li
              key={industry.label}
              className="flex flex-col items-center gap-3 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 px-4 py-6 backdrop-blur-sm"
            >
              <industry.icon className="size-7" aria-hidden="true" />
              <span className="text-sm font-medium">{industry.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
