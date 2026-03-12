
import Hero from './components/Hero'
import { Stats } from './components/Stats'
import { About } from './components/About'
import { Uses } from './components/Uses'
import { Apply } from './components/Apply'
import { Investors } from './components/Investors'
import { Startup } from './components/Startup'
import { Karo } from './components/Karo'
import { Cta } from './components/Cta'
import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
function App() {

  return (
    <div className="min-h-screen selection:bg-accent/20 selection:text-accent">
      <Nav/>
      <main>
        <Hero/>
        <Stats/>
        <About/>
        <Uses/>
        <Apply/>
        <Investors/>
        <Startup/>
        <Karo/>
        <Cta/>
      </main>
      <Footer/>
    </div>
  )
}

export default App
