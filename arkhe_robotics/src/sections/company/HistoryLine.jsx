import { TRAVEL_MS } from '../../hooks/useHistoryAutoplay'

// 세로 위치·길이: 모바일 / 웹 / 노트북(웹의 0.8배)
const TOP = 'top-[var(--m-top)] md:top-[var(--top)] laptop:top-[calc(var(--top)*0.8)]'
const HEIGHT = 'h-[var(--m-height)] md:h-[var(--height)] laptop:h-[calc(var(--height)*0.8)]'
// 선·원의 가로 중심
const LEFT = 'left-[32px] md:left-[128px] laptop:left-[67.6px]'

const place = ([mobileTop, top], [mobileEnd, end] = []) => ({
  '--m-top': `${mobileTop}px`,
  '--top': `${top}px`,
  '--m-height': `${mobileEnd - mobileTop}px`,
  '--height': `${end - top}px`,
})

// 연혁 세로선: 회색 선 위에 연도별 원, 현재 연도는 빨간 원 + 깜박이는 큰 원
// dots: 연도별 원 중심 [모바일, 웹] / end: 회색 선이 끝나는 위치
function HistoryLine({ dots, end, dotRefs, current, traveling }) {
  return (
    <div aria-hidden="true">
      <span
        className={`absolute w-[0.8px] -translate-x-1/2 bg-[#898989] md:w-px md:bg-gray-400 ${LEFT} ${TOP} ${HEIGHT}`}
        style={place(dots[0], end)}
      />

      {/* 현재 연도 → 다음 연도로 내려가는 빨간 선. 도착하면 서서히 사라져 회색 선만 남는다 */}
      {dots.slice(0, -1).map((dot, i) => {
        const drawing = i === current && traveling
        const drawn = drawing || i < current
        return (
          <span
            key={dot[1]}
            className={`absolute w-[2px] origin-top bg-brand md:w-[4px] laptop:w-[3px] ${LEFT} ${TOP} ${HEIGHT}`}
            style={{
              ...place(dot, dots[i + 1]),
              transform: `translateX(-50%) scaleY(${drawn ? 1 : 0})`,
              opacity: i < current ? 0 : 1,
              transition: drawing ? `transform ${TRAVEL_MS}ms cubic-bezier(0.45, 0, 0.55, 1)` : 'opacity 600ms ease-out',
            }}
          />
        )
      })}

      {dots.map((dot, i) => {
        const active = i === current
        return (
          <span
            key={dot[1]}
            ref={(node) => {
              dotRefs.current[i] = node
            }}
            data-active={active}
            className={`absolute size-[8px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-500 md:size-[14px] laptop:size-[11px] ${LEFT} ${TOP} ${
              active ? 'bg-brand' : 'bg-[#898989] md:bg-gray-400'
            }`}
            style={place(dot)}
          >
            {active && <span className="history-pulse absolute -inset-[5px] rounded-full bg-brand md:-inset-[7px] laptop:-inset-[6px]" />}
          </span>
        )
      })}
    </div>
  )
}

export default HistoryLine
