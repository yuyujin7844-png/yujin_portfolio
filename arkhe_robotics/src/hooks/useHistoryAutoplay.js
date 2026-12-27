import { useEffect, useRef, useState } from 'react'

export const TRAVEL_MS = 1400 // 빨간 선이 다음 연도까지 내려가는 시간
const DWELL_MS = 1800 // 한 연도에 머물며 깜박이는 시간
const HOLD_MS = 3000 // 직접 스크롤하면 이 시간 동안 자동 진행을 멈춤

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)

// 연혁 자동 진행: 머무름(깜박임) → 선이 내려가며 패널도 함께 스크롤 → 다음 연도 … 마지막 연도에서 멈춤
// panelRef: 스크롤되는 패널 / dotRefs: 연도별 원 / current: 현재 연도 순번 / traveling: 선이 내려가는 중인지
export default function useHistoryAutoplay(count) {
  const panelRef = useRef(null)
  const dotRefs = useRef([])
  const holdUntil = useRef(0)
  const [playing, setPlaying] = useState(false)
  const [current, setCurrent] = useState(0)
  const [traveling, setTraveling] = useState(false)

  // 패널이 화면에 보일 때만 진행
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const observer = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), { threshold: 0.4 })
    observer.observe(panelRef.current)
    return () => observer.disconnect()
  }, [])

  // 직접 스크롤하는 동안에는 자동 진행이 방해하지 않도록 잠시 멈춤
  useEffect(() => {
    const panel = panelRef.current
    const hold = () => {
      holdUntil.current = performance.now() + HOLD_MS
    }
    const events = ['wheel', 'touchstart', 'touchmove', 'pointerdown', 'keydown']
    events.forEach((name) => panel.addEventListener(name, hold, { passive: true }))
    return () => events.forEach((name) => panel.removeEventListener(name, hold))
  }, [])

  // 머무름 → 이동 시작
  useEffect(() => {
    if (!playing || traveling || current >= count - 1) return undefined
    let timer
    const next = () => {
      const rest = holdUntil.current - performance.now()
      if (rest > 0) timer = setTimeout(next, rest)
      else setTraveling(true)
    }
    timer = setTimeout(next, DWELL_MS)
    return () => clearTimeout(timer)
  }, [playing, traveling, current, count])

  // 이동: 선이 내려가는 동안 다음 연도가 패널 위쪽 35% 지점에 오도록 스크롤
  useEffect(() => {
    if (!traveling) return undefined
    const panel = panelRef.current
    const from = panel.scrollTop
    const max = panel.scrollHeight - panel.clientHeight
    const to = Math.min(Math.max(dotRefs.current[current + 1].offsetTop - panel.clientHeight * 0.35, 0), max)
    const start = performance.now()
    let frame
    const tick = (now) => {
      const progress = Math.min(Math.max((now - start) / TRAVEL_MS, 0), 1)
      if (holdUntil.current < now) panel.scrollTop = from + (to - from) * easeInOut(progress)
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        setCurrent(current + 1)
        setTraveling(false)
      }
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [traveling, current])

  return { panelRef, dotRefs, current, traveling }
}
