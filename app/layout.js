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
        {/* Aladdyn AI Chat Widget */}
        <script 
          src="https://ai-chat-widget-production.up.railway.app/chatbot.min.js?apiKey=c96442a1-94fd-42f3-a63b-c736014e7a42"
          async
          defer
        ></script>
      </body>
    </html>
  )
}