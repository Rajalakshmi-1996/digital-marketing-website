import { Sparkles, Mail, Phone } from 'lucide-react'

const footerNav = {
  About: [
    { label: 'About Me', href: '#about' },
    { label: 'Why Choose Me', href: '#about' },
    { label: 'Process', href: '#services' },
  ],
  Services: [
    { label: 'Lead Generation', href: '#services' },
    { label: 'Website Development', href: '#services' },
    { label: 'Marketing Automation', href: '#services' },
    { label: 'Conversion Optimization', href: '#services' },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#home" className="flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Sparkles className="size-5" aria-hidden="true" />
              </span>
              <span className="font-heading text-lg font-bold tracking-tight text-foreground">
                THE FELICE MARKETING
              </span>
            </a>
            <p className="mt-4 max-w-xs leading-relaxed text-muted-foreground">
              Helping businesses get more customers and grow online with
              results-focused digital marketing.
            </p>
          </div>

          {Object.entries(footerNav).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-heading text-sm font-semibold text-foreground">
                {title}
              </h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-heading text-sm font-semibold text-foreground">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="size-4 text-primary" aria-hidden="true" />
                thefelicemarketing@gmail.com
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="size-4 text-primary" aria-hidden="true" />
                +91 9025624934
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} THE FELICE MARKETING. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
