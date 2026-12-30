import { WindowBar } from './components/WindowBar'
import { Hero } from './components/Hero'
import { MainPanel } from './components/MainPanel'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-canvas px-3 py-3 text-white sm:px-4 sm:py-4">
      <div className="mx-auto max-w-[1180px] overflow-hidden rounded-[18px] border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.42)]">
        <WindowBar />
        <main>
          <Hero />
          <MainPanel />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
