import { useEffect, useRef, useState } from 'react'
import { asset } from '../../utils/asset'

const STEPS = [
  { label: '01 인지', icon: 'cognition', inset: '10% 9.49% 9.49% 10%' },
  { label: '02 판단', icon: 'judgment', inset: '10% 9.49% 9.49% 10%' },
  { label: '03 행동', icon: 'action', inset: '0' },
  { label: '04 학습', icon: 'learning', inset: '7.86% 8.29% 8.29% 7.86%' },
]

// 자리(slots): 왼쪽(차례가 된 자리) → 위 → 오른쪽 → 아래, 각 원의 중심 좌표
// normal / active: 흰 원 / 빨간 원일 때의 지름(d)·아이콘·글자 크기와 원 위쪽부터의 거리
// 웹(888 x 848)과 모바일(319 x 311)은 피그마 값, 노트북(601 x 570)은 웹을 줄인 값 (라벨은 16px 이상 유지)
const VARIANTS = {
  web: {
    width: 888,
    height: 848,
    big: { cx: 467, cy: 424.4, r: 364, stroke: 2 },
    ring: { src: 'small-circle.svg', left: 0, top: 328, w: 204, h: 211, origin: '102px 109px' },
    title: { left: 465.5, top: 350, name: 52, nameLine: 74.4, gap: 30, sub: 28 },
    slots: [[102, 436.5], [468, 59], [829, 437], [468, 789]],
    normal: { d: 118, icon: 42, iconTop: 25, text: 16, textTop: 73 },
    active: { d: 174, icon: 80, iconTop: 28, text: 24, textTop: 117 },
  },
  laptop: {
    width: 601,
    height: 570,
    big: { cx: 316, cy: 286, r: 239.6, stroke: 1.3 },
    ring: { src: 'small-circle.svg', left: 0, top: 213.5, w: 151, h: 156.2, origin: '75.5px 80.7px' },
    title: { left: 315, top: 234, name: 40, nameLine: 56, gap: 16, sub: 22 },
    slots: [[75.5, 294], [316, 46], [555, 294], [316, 524]],
    normal: { d: 92, icon: 33, iconTop: 14, text: 16, textTop: 48 },
    active: { d: 129, icon: 60, iconTop: 19, text: 18, textTop: 85 },
  },
  mobile: {
    width: 319,
    height: 311,
    big: { cx: 161.16, cy: 153.32, r: 129.86, stroke: 0.6 },
    ring: { src: 'small-circle-mobile.svg', left: 0, top: 113.88, w: 81.517, h: 84.891, origin: '40.76px 44.13px' },
    title: { left: 164.5, top: 127, name: 24, nameLine: 30, gap: 2, sub: 16 },
    slots: [[40.5, 157.5], [165, 27], [291, 161], [165, 284]],
    normal: { d: 54, icon: 24, iconTop: 9, text: 9, textTop: 33 },
    active: { d: 66, icon: 33, iconTop: 9.3, text: 10, textTop: 44.5 },
  },
}

// 큰 원 위의 원 하나. step이 1 늘 때마다 반시계 방향으로 90° 이동한다 (이동·크기·색 전환은 index.css의 .cycle-*)
function CycleNode({ index, step, slots, normal, active }) {
  const slot = (((index - step) % 4) + 4) % 4
  const isActive = slot === 0
  const size = isActive ? active : normal
  const { label, icon, inset } = STEPS[index]

  const [left, top, right, bottom] = slots
  const rx = (right[0] - left[0]) / 2
  const ry = (bottom[1] - top[1]) / 2
  // 시안의 원 중심은 완전한 원 위에 있지 않아, 자리마다 생기는 몇 px 차이를 중심점으로 보정
  const direction = [[-1, 0], [0, -1], [1, 0], [0, 1]][slot]
  const x = slots[slot][0] - direction[0] * rx
  const y = slots[slot][1] - direction[1] * ry

  const mask = `url(${asset(`ic/${icon}.svg`)}) center / 100% 100% no-repeat`

  return (
    <div
      data-active={isActive}
      className={`cycle-node font-unbounded font-normal ${isActive ? 'z-10 bg-brand text-gray-250' : 'bg-[#F6F6F6] text-ink'}`}
      style={{
        '--cycle-angle': `${180 + 90 * (index - step)}deg`,
        '--rx': `${rx}px`,
        '--ry': `${ry}px`,
        left: x,
        top: y,
        width: size.d,
        height: size.d,
      }}
    >
      <span className="cycle-part" style={{ top: size.iconTop, width: size.icon, height: size.icon }}>
        <span className="absolute bg-current" style={{ inset, mask, WebkitMask: mask }} />
      </span>
      <span className="cycle-part whitespace-nowrap" style={{ top: size.textTop, fontSize: size.text }}>
        {label}
      </span>
    </div>
  )
}

// NOUS 순환 다이어그램
// 차례가 된 요소가 빨간 원으로 커짐 → 바깥 링의 작은 원이 한 바퀴 → 전체가 90° 돌며 다음 요소 차례
function CycleDiagram({ variant = 'web', className = '' }) {
  const { width, height, big, ring, title, slots, normal, active } = VARIANTS[variant]
  const gradientId = `cycle-line-${variant}`
  const ref = useRef(null)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)

  // 화면에 보일 때만 재생 (다른 폭용으로 숨겨진 다이어그램도 멈춰 있다)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), { threshold: 0.3 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`relative shrink-0 ${className}`} style={{ width, height }}>
      {/* 큰 원: 시안 SVG는 원 네 자리가 끊겨 있어 회전 중에 빈틈이 보이므로, 같은 선·그라데이션으로 이어진 원을 그린다 */}
      <svg width={width} height={height} fill="none" aria-hidden="true" className="absolute inset-0">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#F0F1F3" />
            <stop offset="1" stopColor="#8C9099" />
          </linearGradient>
        </defs>
        <circle cx={big.cx} cy={big.cy} r={big.r} stroke={`url(#${gradientId})`} strokeOpacity="0.45" strokeWidth={big.stroke} />
      </svg>

      {/* NOUS 엔진 */}
      <p
        className="absolute -translate-x-1/2 whitespace-nowrap text-center font-unbounded font-normal text-white"
        style={{ left: title.left, top: title.top }}
      >
        <span className="block" style={{ fontSize: title.name, lineHeight: `${title.nameLine}px` }}>
          NOUS
        </span>
        <span className="block" style={{ fontSize: title.sub, paddingTop: title.gap }}>
          Physical AI Engine
        </span>
      </p>

      {/* 바깥 링: key가 바뀌면 처음부터 다시 돌고, 한 바퀴가 끝나면 다음 요소로 넘어간다 */}
      <img
        key={step}
        src={asset(`ic/${ring.src}`)}
        alt=""
        width={ring.w}
        height={ring.h}
        onAnimationEnd={() => setStep((prev) => prev + 1)}
        className={`cycle-ring absolute max-w-none ${step === 0 ? '' : 'cycle-ring-wait'}`}
        style={{
          left: ring.left,
          top: ring.top,
          width: ring.w,
          height: ring.h,
          transformOrigin: ring.origin,
          animationPlayState: playing ? 'running' : 'paused',
        }}
      />

      {STEPS.map(({ label }, i) => (
        <CycleNode key={label} index={i} step={step} slots={slots} normal={normal} active={active} />
      ))}
    </div>
  )
}

export default CycleDiagram
