import { useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import type { ArtKind } from '../../data/types'
import { HardwareArt } from './HardwareArt'
import { cn } from '../../lib/utils'
import { asset } from '../../lib/asset'

interface ImgProps {
  src?: string
  alt: string
  art?: ArtKind
  /** Custom fallback shown if the file is missing. */
  fallback?: ReactNode
  width?: number
  height?: number
  eager?: boolean
  fit?: 'cover' | 'contain'
  className?: string
  imgClassName?: string
}

/**
 * Image with blur-up fade and a finished-looking placeholder.
 * If the photo is missing, a hardware illustration is shown instead.
 */
export function Img({ src, alt, art = 'server', fallback, width, height, eager, fit = 'contain', className, imgClassName }: ImgProps) {
  const [state, setState] = useState<'loading' | 'ok' | 'failed'>(src ? 'loading' : 'failed')

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {state !== 'ok' && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-white/60 to-transparent">
          {fallback ?? <HardwareArt kind={art} className="h-[78%] w-[78%]" />}
        </div>
      )}
      {src && state !== 'failed' && (
        <motion.img
          src={asset(src)}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          onLoad={() => setState('ok')}
          onError={() => setState('failed')}
          initial={false}
          animate={{ opacity: state === 'ok' ? 1 : 0, filter: state === 'ok' ? 'blur(0px)' : 'blur(14px)' }}
          transition={{ duration: 0.6 }}
          className={cn('absolute inset-0 h-full w-full', fit === 'cover' ? 'object-cover' : 'object-contain', imgClassName)}
        />
      )}
      {state === 'failed' && <span className="sr-only">{alt}</span>}
    </div>
  )
}
