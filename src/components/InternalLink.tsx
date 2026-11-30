import { ReactNode } from 'react'
import { siteBase } from '../siteBase'

export function getPageHref(path: string) {
  if (!path.startsWith('/')) return path

  if (siteBase === '/') return path

  return `${siteBase.replace(/\/$/, '')}${path}`
}

export default function InternalLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a href={getPageHref(href)} className={className}>{children}</a>
}
