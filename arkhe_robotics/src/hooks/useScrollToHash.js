import { useEffect } from 'react'

// 다른 페이지에서 /#technology 처럼 들어왔을 때 해당 섹션으로 이동
// (브라우저가 이동을 시도하는 시점에는 React가 아직 섹션을 그리기 전이라 직접 처리)
export default function useScrollToHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])
}
