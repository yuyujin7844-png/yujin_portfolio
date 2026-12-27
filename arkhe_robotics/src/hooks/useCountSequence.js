import { useEffect, useRef, useState } from 'react'

const COUNT_MS = 1200 // 0 → 목표 숫자까지 오르는 시간
const HIGHLIGHT_MS = 800 // 다 오른 뒤 빨간색으로 강조하는 시간
const STEP_MS = COUNT_MS + HIGHLIGHT_MS

const easeOut = (t) => 1 - (1 - t) ** 3

// 화면에 보이면 targets를 앞에서부터 하나씩 센다. (숫자 증가 → 강조 → 다음 숫자)
// 반환: ref(감지할 요소), items[{ value, highlighted }]
export default function useCountSequence(targets) {
  const ref = useRef(null)
  const [elapsed, setElapsed] = useState(0)
  const total = targets.length * STEP_MS

  useEffect(() => {
    // '동작 줄이기' 설정이면 애니메이션 없이 최종 숫자를 표시
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setElapsed(total)
      return undefined
    }

    let frame
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now) => {
          const next = Math.min(Math.max(now - start, 0), total)
          setElapsed(next)
          if (next < total) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.5 },
    )
    observer.observe(ref.current)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [total])

  const items = targets.map((target, i) => {
    const time = elapsed - i * STEP_MS
    const progress = Math.min(Math.max(time / COUNT_MS, 0), 1)
    return { value: Math.round(target * easeOut(progress)), highlighted: time >= COUNT_MS && time < STEP_MS }
  })

  return { ref, items }
}
