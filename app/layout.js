import './globals.css'
import { ThemeProvider } from '../components/ThemeProvider'

export const metadata = {
  title: 'Yakesh Selvakumar - Full Stack Developer',
  description: 'Passionate Full Stack Developer and AI enthusiast specializing in building scalable web applications, intelligent systems, and real-time backend infrastructure.',
  keywords: 'Full Stack Developer, AI, Machine Learning, React, Next.js, Node.js, Python',
  author: 'Yakesh Selvakumar',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}