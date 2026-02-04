import { ThemeProvider } from '@/context/ThemeContext'
import { Header, Footer } from '@/components/layout'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-(--color-background) text-(--color-foreground)">
        <Header />

        <main>
          {/* Temporary placeholder - sections will go here */}
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-5xl font-bold mb-4">Portfolio Coming Soon</h1>
              <p className="text-(--color-muted) text-lg">Layout ready! Try the theme toggle.</p>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App
