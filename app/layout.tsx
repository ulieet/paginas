import Header from "@/components/navigation/navbar"
import type { Metadata } from 'next'
import './globals.css'
import Footer from "@/components/navigation/footer"

export const metadata: Metadata = {
  title: 'v0 App',
  description: 'Created with v0',
  generator: 'v0.dev',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      
       <body className="bg-white">
        <Header/>
        {children}
        <Footer/>
        </body>
    </html>
  )
}

