import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from './components/ThemeProvider'
import { Inter } from 'next/font/google'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'NFT Media Canvas',
  description: 'Generate, Monetize, and Engage with AI-Powered Videos and NFTs',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-bg text-text-primary min-h-screen`}>
        <ThemeProvider defaultTheme="dark">
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'hsl(220, 25%, 18%)',
                color: 'hsl(0, 0%, 95%)',
                border: '1px solid hsl(230, 70%, 55%)',
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  )
}
