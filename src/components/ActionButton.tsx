import { Button as AntButton } from 'antd'
import { ReactNode } from 'react'
import Arrow from './Arrow'
import { getPageHref } from './InternalLink'

export default function ActionButton({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return <AntButton href={getPageHref(href)} className={`button ${light ? 'button-light' : ''}`}>{children}<Arrow /></AntButton>
}
