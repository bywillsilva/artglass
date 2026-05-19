import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'ArtGlass Esquadrias | Esquadrias de Alumínio, Vidros e Portas ACM em Natal/RN',
  description: 'ArtGlass - Especialistas em esquadrias de alumínio, fachadas de vidro, guarda-corpos, box para banheiro, vidros temperados e portas ACM. Qualidade premium em Natal e Parnamirim/RN.',
  keywords: 'esquadrias de alumínio em Natal, esquadrias em Parnamirim, portas ACM RN, guarda-corpo de vidro, fachadas de vidro, vidro temperado, box de banheiro, esquadrias premium, empresa de esquadrias RN',
  authors: [{ name: 'ArtGlass Esquadrias' }],
  openGraph: {
    title: 'ArtGlass Esquadrias | Excelência em Esquadrias de Alumínio',
    description: 'Projetos sofisticados, acabamento impecável e soluções modernas para transformar seu ambiente.',
    type: 'website',
    locale: 'pt_BR',
  },
  robots: 'index, follow',
}

export const viewport = {
  themeColor: '#1a1a1a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
