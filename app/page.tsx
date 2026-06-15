import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Services } from '@/components/services'
import { WhyChoose } from '@/components/why-choose'
import { About } from '@/components/about'
import { Process } from '@/components/process'
import { ServiceAreas } from '@/components/service-areas'
import { Faq } from '@/components/faq'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyChoose />
        <About />
        <Process />
        <ServiceAreas />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
