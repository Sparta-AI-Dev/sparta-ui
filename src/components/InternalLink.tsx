import { ReactNode } from 'react'

export function navigate(path: string) {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export default function InternalLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} className={className} onClick={(event) => { if (href.startsWith('/')) { event.preventDefault(); navigate(href) } }}>{children}</a>
}
