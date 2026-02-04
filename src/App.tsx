import { ThemeProvider } from '@/context/ThemeContext'
import { Header, Footer } from '@/components/layout'
import { Hero, About, Skills, Projects } from '@/components/sections'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-(--color-background) text-(--color-foreground)">
        <Header />

        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App
