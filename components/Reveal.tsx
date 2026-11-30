'use client'

import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

// スクロールで一度だけ浮かび上がる。
// transform と opacity だけを動かすのでレイアウトはずれない（CLSが出ない）。
// 動きを減らす設定の人には最初から最終状態を出す。
export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduce = useReducedMotion()
  if (reduce) return <>{children}</>

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
