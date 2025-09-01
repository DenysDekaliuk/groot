import Image from 'next/image'
import { ComponentProps } from 'react'

type ImageProps = ComponentProps<typeof Image>

export function OptimizedImage({ 
  src, 
  alt, 
  className,
  priority = false,
  ...props 
}: ImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      priority={priority}
      loading={priority ? undefined : 'lazy'}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      quality={85}
      {...props}
    />
  )
}