import Arrow from './Arrow'
import InternalLink from './InternalLink'
import Logo from './Logo'

export default function Footer() {
  return <footer className="site-footer"><div className="footer-top"><div className="footer-brand"><Logo /></div><nav className="footer-sitemap" aria-label="Footer sitemap"><div><p className="footer-label">Explore</p><InternalLink href="/">Home</InternalLink><InternalLink href="/about">About &amp; Contact</InternalLink><InternalLink href="/brand">Brand Lab</InternalLink></div><div><p className="footer-label">Assessments</p><InternalLink href="/assessments/data-maturity">Data Maturity</InternalLink><InternalLink href="/assessments/ai-readiness">AI Readiness</InternalLink></div><div><p className="footer-label">Solution examples</p><InternalLink href="/case-studies/cloud-amplify">Cloud Amplify</InternalLink><InternalLink href="/case-studies/marketing-attribution">Marketing Attribution</InternalLink><InternalLink href="/case-studies/trade-reconciliation">Trade Reconciliation</InternalLink></div></nav><InternalLink href="/contact" className="footer-cta">Get Started <Arrow /></InternalLink></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Sparta</span><span>Strategic Process Automation &amp; Real Time Analytics.</span></div></footer>
}
