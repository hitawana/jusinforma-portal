import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/layout/WhatsAppFloat'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Advogas&Cia — Sociedade de Advogadas',
    template: '%s | Advogas&Cia',
  },
  description:
    'Escritório feminino especializado em Direito Civil, Trabalhista e de Família. Atendimento humanizado, ética e resultados. São Paulo e Rio de Janeiro.',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    siteName: 'Advogas&Cia',
    title: 'Advogas&Cia — Sociedade de Advogadas',
    description: 'Escritório feminino especializado em Direito Civil, Trabalhista e de Família.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Advogas&Cia',
    description: 'Escritório feminino — Direito Civil, Trabalhista e de Família.',
  },
  robots: { index: true, follow: true },
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 'var(--nav-height)' }}>
        {children}
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
