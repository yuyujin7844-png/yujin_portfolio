import { useEffect, useRef, useState } from 'react'

// 요소가 화면 아래쪽에 들어오기 시작하면 바로 true — 한 번 true가 되면 유지
export default function useInViewOnce() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setInView(true)
        observer.disconnect()
      },
      // 위쪽 범위를 크게 넓혀, 앵커 이동 등으로 이미 지나친 경우에도 보인 것으로 처리
      { rootMargin: '100000px 0px 0px 0px' },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return [ref, inView]
}
