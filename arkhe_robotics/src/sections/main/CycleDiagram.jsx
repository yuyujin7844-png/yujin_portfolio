import { asset } from '../../utils/asset'

// NOUS 순환 다이어그램 좌표 — 웹(888 x 848)과 모바일(319 x 311)은 원 크기 비율이 달라 피그마 값을 각각 사용
const WEB = {
  width: 888,
  height: 848,
  big: { src: 'big-circle.svg', left: 101, top: 63, w: 729.121, h: 722.809 },
  small: { src: 'small-circle.svg', left: 0, top: 328, w: 204, h: 211 },
  title: { left: 465.5, top: 350, name: 52, nameLine: 74.4, gap: 30, sub: 28 },
  steps: [
    { label: '01 인지', node: 'cognition', circle: [15, 349, 174, 175], icon: [69, 385, 64.4114, 64.4114], text: [101.5, 466, 24], active: true },
    { label: '02 판단', node: 'judgment', circle: [409, 0, 118, 118], icon: [451.2, 29.2, 33.816, 33.816], text: [467.5, 73, 16] },
    { label: '03 행동', node: 'action', circle: [770, 378, 118, 118], icon: [808, 405, 42, 42], text: [828.5, 449, 16] },
    { label: '04 학습', node: 'learning', circle: [409, 730, 118, 118], icon: [450.3, 758.3, 35.2201, 35.22], text: [467.5, 803, 16] },
  ],
}

const MOBILE = {
  width: 319,
  height: 311,
  big: { src: 'big-circle-mobile.svg', left: 30.7, top: 24.5, w: 259.895, h: 257.645 },
  small: { src: 'small-circle-mobile.svg', left: 0, top: 113.88, w: 81.517, h: 84.891 },
  title: { left: 164.5, top: 127, name: 24, nameLine: 30, gap: 2, sub: 16 },
  steps: [
    { label: '01 인지', node: 'cognition', circle: [7.53, 124, 65.969, 67], icon: [27.3, 136.58, 26.56, 26.56], text: [40, 168.5, 10], active: true },
    { label: '02 판단', node: 'judgment', circle: [138, 0, 54, 54], icon: [155.4, 11.4, 19.32, 19.32], text: [165.5, 33, 9] },
    { label: '03 행동', node: 'action', circle: [264, 134, 54, 54], icon: [279, 143, 24, 24], text: [291.5, 166, 9] },
    { label: '04 학습', node: 'learning', circle: [138, 257, 54, 54], icon: [154.89, 267.89, 20.12, 20.12], text: [165.5, 290.3, 9] },
  ],
}

function Picture({ src, left, top, w, h }) {
  return <img src={asset(`ic/${src}`)} alt="" width={w} height={h} className="absolute max-w-none" style={{ left, top, width: w, height: h }} />
}

function CycleDiagram({ variant = 'web', className = '' }) {
  const { width, height, big, small, title, steps } = variant === 'mobile' ? MOBILE : WEB

  return (
    <div className={`relative shrink-0 ${className}`} style={{ width, height }}>
      <Picture {...big} />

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

      {/* 활성 노드(01 인지)를 감싸는 원 */}
      <Picture {...small} />

      {steps.map(({ label, node, circle, icon, text, active }) => (
        <div key={label}>
          <Picture src={`node-${node}.svg`} left={circle[0]} top={circle[1]} w={circle[2]} h={circle[3]} />
          <Picture src={`${node}.svg`} left={icon[0]} top={icon[1]} w={icon[2]} h={icon[3]} />
          <p
            className={`absolute -translate-x-1/2 whitespace-nowrap font-unbounded font-normal ${active ? 'text-gray-250' : 'text-ink'}`}
            style={{ left: text[0], top: text[1], fontSize: text[2] }}
          >
            {label}
          </p>
        </div>
      ))}
    </div>
  )
}

export default CycleDiagram
