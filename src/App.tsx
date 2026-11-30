import { useEffect, useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import { pageMeta, caseStudies } from './content/siteContent'
import AboutPage from './pages/AboutPage'
import AssessmentPage from './pages/AssessmentPage'
import BrandPage from './pages/BrandPage'
import CaseStudyPage from './pages/CaseStudyPage'
import HomePage from './pages/HomePage'
import { siteBase } from './siteBase'

type Route = 'home' | 'about' | 'brand' | 'assessment-data' | 'assessment-ai' | `case-${string}`

function getRoute(): Route {
  const pathname = window.location.pathname
  const relativePath = siteBase === '/' || !pathname.startsWith(siteBase)
    ? pathname
    : pathname.slice(siteBase.length - 1)
  const path = relativePath.replace(/\/$/, '') || '/'
  if (path === '/') return 'home'
  if (path === '/about' || path === '/contact') return 'about'
  if (path === '/brand') return 'brand'
  if (path === '/assessments/data-maturity') return 'assessment-data'
  if (path === '/assessments/ai-readiness') return 'assessment-ai'
  const match = path.match(/^\/case-studies\/([^/]+)$/)
  if (match && caseStudies.some((item) => item.slug === match[1])) return `case-${match[1]}`
  return 'home'
}

function PageContent({ current }: { current: Route }) {
  if (current === 'home') return <HomePage />
  if (current === 'about') return <AboutPage />
  if (current === 'brand') return <BrandPage />
  if (current === 'assessment-data') return <AssessmentPage />
  if (current === 'assessment-ai') return <AssessmentPage ai />
  return <CaseStudyPage slug={current.replace('case-', '')} />
}

export default function App() {
  const [current, setCurrent] = useState<Route>(getRoute())

  useEffect(() => {
    const update = () => setCurrent(getRoute())
    window.addEventListener('popstate', update)
    return () => window.removeEventListener('popstate', update)
  }, [])

  useEffect(() => {
    const key = current
    const [title, description] = pageMeta[key] ?? pageMeta.home
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [current])

  return <div className="app-shell"><Header current={current} /><main><PageContent current={current} /></main><Footer /></div>
}
