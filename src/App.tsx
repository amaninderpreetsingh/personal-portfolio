import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { ThemeProvider } from '@/context/ThemeContext'
import { Header, Footer } from '@/components/layout'
import { FloatingParticles } from '@/components/background'
import { HomePage, ProjectsPage } from '@/pages'

function App() {
  const location = useLocation()

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-(--color-background) text-(--color-foreground) relative">
        {/* Global floating particles background */}
        <FloatingParticles />

        <Header />

        <main>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App
