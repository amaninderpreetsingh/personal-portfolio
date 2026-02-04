import { ThemeProvider } from '@/context/ThemeContext'
import { Header, Footer } from '@/components/layout'
import { Hero } from '@/components/sections'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-(--color-background) text-(--color-foreground)">
        <Header />

        <main>
          <Hero />
          {/* More sections coming soon */}
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App
