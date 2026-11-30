import { Button as AntButton } from 'antd'
import { ReactNode } from 'react'
import Arrow from './Arrow'
import { navigate } from './InternalLink'

export default function ActionButton({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return <AntButton href={href} className={`button ${light ? 'button-light' : ''}`} onClick={(event) => { if (href.startsWith('/')) { event.preventDefault(); navigate(href) } }}>{children}<Arrow /></AntButton>
}
