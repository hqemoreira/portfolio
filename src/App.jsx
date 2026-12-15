import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import Nav from './components/Nav'
import Portfolio from './pages/Portfolio'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import About from './pages/About'
import Cv from './pages/Cv'
import NotFound from './pages/NotFound'
import GrypsCase from './pages/work/GrypsCase'
import MoreaCase from './pages/work/MoreaCase'
import BidCase from './pages/work/BidCase'
import CommercialPathCase from './pages/work/CommercialPathCase'
import CommercialPathHub from './pages/commercial-path/CommercialPathHub'
import CommercialPathTheme from './pages/commercial-path/CommercialPathTheme'
import CommercialPathArticle from './pages/commercial-path/CommercialPathArticle'
import CommercialPathExercise from './pages/commercial-path/CommercialPathExercise'

const THEME_KEY = 'hm-theme'

function HashScroll() {
  const location = useLocation()
  useEffect(() => {
    if (location.hash) {
      let id = location.hash.slice(1)
      if (id === 'why-me' || id === 'about') id = 'experience'
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      })
    } else {
      window.scrollTo(0, 0)
    }
  }, [location.pathname, location.hash])
  return null
}

function readTheme() {
  try {
    const stored = localStorage.getItem(THEME_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    /* ignore */
  }
  return 'dark'
}

export default function App() {
  const [theme, setTheme] = useState(readTheme)
  const toggleTheme = () =>
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(THEME_KEY, next)
      } catch {
        /* ignore */
      }
      return next
    })

  useEffect(() => {
    document.documentElement.style.background = theme === 'light' ? '#F2F5F8' : '#07080D'
    document.body.style.background = theme === 'light' ? '#F2F5F8' : '#07080D'
  }, [theme])

  return (
    <BrowserRouter>
      <HashScroll />
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <Routes>
        <Route path="/" element={<Portfolio theme={theme} />} />
        <Route path="/about" element={<About theme={theme} />} />
        <Route path="/cv" element={<Cv theme={theme} />} />
        <Route path="/privacy" element={<Privacy theme={theme} />} />
        <Route path="/terms" element={<Terms theme={theme} />} />
        <Route path="/work/gryps" element={<GrypsCase theme={theme} />} />
        <Route path="/work/morea" element={<MoreaCase theme={theme} />} />
        <Route path="/work/bids" element={<BidCase theme={theme} />} />
        <Route path="/work/commercial-path" element={<CommercialPathCase theme={theme} />} />
        <Route path="/commercial-path" element={<CommercialPathHub theme={theme} />} />
        <Route path="/commercial-path/themes/:themeId" element={<CommercialPathTheme theme={theme} />} />
        <Route path="/commercial-path/articles/:slug" element={<CommercialPathArticle theme={theme} />} />
        <Route path="/commercial-path/exercises/:slug" element={<CommercialPathExercise theme={theme} />} />
        <Route path="*" element={<NotFound theme={theme} />} />
      </Routes>
      <Analytics />
    </BrowserRouter>
  )
}
