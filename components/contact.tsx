'use client'

import { useState, type FormEvent } from 'react'
import { Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

const fields = [
  { id: 'name', label: 'Name', type: 'text', placeholder: 'Jane Doe', required: true },
  { id: 'email', label: 'Email', type: 'email', placeholder: 'jane@business.com', required: true },
  { id: 'phone', label: 'Phone', type: 'tel', placeholder: '+1 (555) 000-0000', required: false },
  { id: 'business', label: 'Business Name', type: 'text', placeholder: 'Acme Co.', required: false },
] as const

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'thefelicemarketing@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+91 9025624934' },
  { icon: MapPin, label: 'Location', value: 'Remote · Worldwide' },
]

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-secondary/40 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Contact
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl">
            Let&apos;s grow your business together
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            Tell me a little about your business and goals. I&apos;ll get back to
            you within one business day to schedule your free consultation.
          </p>

          <ul className="mt-10 space-y-5">
            {contactInfo.map((info) => (
              <li key={info.label} className="flex items-center gap-4">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <info.icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-muted-foreground">{info.label}</p>
                  <p className="font-medium text-foreground">{info.value}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-xl shadow-primary/5 sm:p-8">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <CheckCircle2 className="size-8" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-xl font-semibold text-foreground">
                Thank you for reaching out!
              </h3>
              <p className="mt-2 max-w-sm text-muted-foreground">
                Your message has been received. I&apos;ll be in touch within one
                business day to set up your free consultation.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {fields.map((field) => (
                  <div key={field.id} className="flex flex-col gap-2">
                    <label
                      htmlFor={field.id}
                      className="text-sm font-medium text-foreground"
                    >
                      {field.label}
                      {field.required && (
                        <span className="text-primary"> *</span>
                      )}
                    </label>
                    <input
                      id={field.id}
                      name={field.id}
                      type={field.type}
                      required={field.required}
                      placeholder={field.placeholder}
                      className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-foreground"
                >
                  Message
                  <span className="text-primary"> *</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell me about your business and what you'd like to achieve..."
                  className="resize-none rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <Button type="submit" size="lg" className="w-full rounded-full">
                Reach Out
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                No spam, ever. Your details are kept private.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
