import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Sora, Geist_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] })
const sora = Sora({
  variable: '--font-sora',
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
})
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'The FELICE MARKETING — Digital Marketing That Grows Your Business',
  description:
    'The FELICE MARKETING helps small businesses, coaches, clinics, and startups get more customers through lead generation, web development, marketing automation, and conversion optimization. Book a free consultation.',
  keywords: [
    'digital marketing freelancer',
    'lead generation',
    'website development',
    'marketing automation',
    'conversion optimization',
    'small business marketing',
  ],
  openGraph: {
    title: 'The FELICE MARKETING — Digital Marketing That Grows Your Business',
    description:
      'Get more customers and grow online with a results-focused digital marketing partner.',
    type: 'website',
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#FF4FA3',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
