import type { ComponentPropsWithoutRef, ReactNode } from 'react'

type Dir = 'right' | 'down' | 'up-right'

type Base = {
  variant?: 'primary' | 'dark' | 'secondary' | 'custom'
  size?: 'md' | 'sm'
  /** Direction the arrow points. */
  dir?: Dir
  /** Full width. */
  block?: boolean
  /** Optional icon before the label. */
  icon?: ReactNode
  children: ReactNode
}
type AnchorProps = Base & { href: string } & Omit<ComponentPropsWithoutRef<'a'>, 'children' | 'href'>
type ButtonProps = Base & { href?: undefined } & Omit<ComponentPropsWithoutRef<'button'>, 'children'>

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

/** Liquid arrow button: the arrow disc melts into liquid and floods the button on hover. */
export function LiquidButton({ variant = 'primary', size = 'md', dir = 'right', block, icon, children, className, ...rest }: AnchorProps | ButtonProps) {
  const cls = ['lq', `lq-${variant}`, size === 'sm' && 'lq-sm', block && 'lq-block', className].filter(Boolean).join(' ')
  const inner = (
    <>
      <span className="lq-fx" aria-hidden="true">
        <i className="lq-blob lq-b1" />
        <i className="lq-blob lq-b2" />
        <i className="lq-blob lq-b3" />
      </span>
      {icon && <span className="lq-icon" aria-hidden="true">{icon}</span>}
      <span className="lq-text">{children}</span>
      <span className="lq-arrow" aria-hidden="true">
        <Arrow />
        <Arrow />
      </span>
    </>
  )
  if (rest.href !== undefined) {
    return <a {...(rest as ComponentPropsWithoutRef<'a'>)} className={cls} data-dir={dir}>{inner}</a>
  }
  return <button type="button" {...(rest as ComponentPropsWithoutRef<'button'>)} className={cls} data-dir={dir}>{inner}</button>
}

/** Mount once. Gives the buttons their gooey merge. */
export function LiquidDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="lq-goo" x="-20%" y="-60%" width="140%" height="220%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
          <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" />
        </filter>
      </defs>
    </svg>
  )
}
