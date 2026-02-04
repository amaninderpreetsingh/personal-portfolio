import { ThemeProvider } from '@/context/ThemeContext'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-(--color-background) text-(--color-foreground) flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-4">Portfolio Coming Soon</h1>
          <p className="text-(--color-muted) text-lg">Foundation ready!</p>
        </div>
      </div>
    </ThemeProvider>
  )
}

export default App
