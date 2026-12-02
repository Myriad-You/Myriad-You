import type { CSSProperties, HTMLAttributes } from 'react'
import { useInView } from '../../hooks/animation'

interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  /** 交错延迟（毫秒） */
  delay?: number
}

/**
 * 滚动入场：进入视口时淡入上浮一次。
 * 最低动效档与「减少动态效果」下由 landing.css 直接显示终态。
 */
export function Reveal({
  delay = 0,
  className,
  style,
  children,
  ...rest
}: RevealProps) {
  const { ref, isVisible } = useInView<HTMLDivElement>({
    once: true,
    threshold: 0.12,
    rootMargin: '0px 0px -6% 0px',
  })

  return (
    <div
      ref={ref}
      className={className ? `lp-reveal ${className}` : 'lp-reveal'}
      data-shown={isVisible ? 'true' : undefined}
      style={{ '--lp-delay': `${delay}ms`, ...style } as CSSProperties}
      {...rest}
    >
      {children}
    </div>
  )
}
