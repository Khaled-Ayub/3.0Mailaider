import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

// Initialize Inter font with proper configuration
const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

// Define metadata for the application
export const metadata: Metadata = {
  title: 'Next.js 14 Monorepo',
  description: 'A modern Next.js 14 application with TypeScript, Tailwind CSS, and shadcn/ui',
  keywords: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
  authors: [{ name: 'Your Name' }],
  viewport: 'width=device-width, initial-scale=1',
}

// Root layout component that wraps all pages
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-background font-sans antialiased">
        {/* Main content wrapper */}
        <div className="relative flex min-h-screen flex-col">
          {/* Header */}
          <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center">
              <div className="mr-4 hidden md:flex">
                <a className="mr-6 flex items-center space-x-2" href="/">
                  <span className="hidden font-bold sm:inline-block">
                    Next.js 14 Monorepo
                  </span>
                </a>
              </div>
            </div>
          </header>
          
          {/* Main content area */}
          <main className="flex-1">
            {children}
          </main>
          
          {/* Footer */}
          <footer className="border-t py-6 md:py-0">
            <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
              <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                Built with Next.js 14, TypeScript, Tailwind CSS, and shadcn/ui
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
} 