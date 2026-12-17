// App = the whole website: Navbar + (one of 4 pages) + Footer
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import useRoute from './hooks/useRoute'
import useTheme from './hooks/useTheme'

// page name (from the address bar) -> component
const PAGES = { home: Home, about: About, projects: Projects, contact: Contact }

export default function App() {
  const route = useRoute()                // "home" | "about" | "projects" | "contact"
  const [theme, toggleTheme] = useTheme()  // "light" | "dark"
  const Page = PAGES[route] || Home       // unknown address -> Home

  return (
    <>
      <Navbar route={route} theme={theme} onToggleTheme={toggleTheme} />
      <main id="top"><Page /></main>
      <Footer />
    </>
  )
}
