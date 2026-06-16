import { Navbar }         from '@/components/Navbar'
import { Hero }           from '@/components/Hero'
import { Process }        from '@/components/Process'
import { Services }       from '@/components/Services'
import { Contact }        from '@/components/Contact'
import { WhatsAppButton } from '@/components/WhatsAppButton'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Process />
        <Services />
        <Contact />
      </main>
      <WhatsAppButton />
    </>
  )
}
