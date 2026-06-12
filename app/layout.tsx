import type { Metadata } from 'next'
import { Playfair_Display, Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({ subsets: ['latin'], weight: ['400','500','600','700','800'], style: ['normal','italic'], variable: '--font-playfair', display: 'swap' })
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['300','400','500','600'], style: ['normal','italic'], variable: '--font-cormorant', display: 'swap' })

export const metadata: Metadata = {
  title: 'Para Maria ❤️',
  description: 'Uma carta de amor do Lucas para a Maria — 11 anos juntos.',
  openGraph: { title: 'Para Maria ❤️', description: '11 anos de amor, cumplicidade e família.' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${cormorant.variable}`}>
      <body>{children}</body>
    </html>
  )
}
