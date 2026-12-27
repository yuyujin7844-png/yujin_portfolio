import { useEffect, useRef, useState } from 'react'

// 요소가 화면 아래쪽 15% 선보다 위에 오면 true — 한 번 true가 되면 유지
// notBefore(ms): 페이지를 연 직후라면 이 시간까지 기다린다 (앞 섹션 효과가 끝난 뒤 이어서 재생)
export default function useInViewOnce(notBefore = 0) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const mountedAt = performance.now()
    let timer
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        timer = setTimeout(() => setInView(true), Math.max(notBefore - (performance.now() - mountedAt), 0))
      },
      // 위쪽 범위를 크게 넓혀, 앵커 이동 등으로 이미 지나친 경우에도 보인 것으로 처리
      { rootMargin: '100000px 0px -15% 0px' },
    )
    observer.observe(ref.current)
    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [notBefore])

  return [ref, inView]
}
