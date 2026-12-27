import useHistoryAutoplay from '../../hooks/useHistoryAutoplay'
import { asset } from '../../utils/asset'
import HistoryLine from './HistoryLine'

// 연혁 패널(웹 789 x 1141 / 모바일 320 x 557) 내부 좌표 — 피그마 값 그대로, 패널 안에서 세로 스크롤
// 노트북은 웹 좌표의 0.8배
const HISTORY = [
  { year: '2019', top: 260, mobileTop: 104.4, items: ['아르케 로보틱스 설립'] },
  { year: '2020', top: 644, mobileTop: 263.2, items: ['기업부설 연구소 설립', '로봇 AI 플랫폼 NOUS 개발 착수'] },
  { year: '2021', top: 1057, mobileTop: 435.92, items: ['협동로봇 TECHNE 1세대 출시', '시리즈 A 투자 유치'] },
  { year: '2022', top: 1470, mobileTop: 608.64, items: ['협동로봇 TECHNE 누적 공급 100대 달성'] },
  { year: '2023', top: 1854, mobileTop: 761.64, items: ['물류 자율이동로봇 HODOS 1세대 출시'] },
  { year: '2024', top: 2238, mobileTop: 914.64, items: ['휴머노이드 KINESIS 프로젝트 공개', '보유 특허 100건 돌파'] },
  { year: '2025', top: 2651, mobileTop: 1079.24, items: ['누적 공급 로봇 1,000대 돌파', '도입 고객사 100곳 돌파'] },
  {
    year: '2026',
    top: 3064,
    mobileTop: 1243.84,
    items: [
      '휴머노이드 KINESIS 자동차 부품 공장 실증 테스트 착수',
      '협동로봇 TECHNE 200대 공급 계약 체결',
      '물류로봇 HODOS 2세대 공개',
      '시리즈 B 투자 유치',
    ],
  },
]

// 연도 옆 원의 중심 [모바일, 웹] — 시안의 2019·2020 위치를 기준으로 나머지 연도에도 같은 간격 적용
const DOTS = HISTORY.map(({ top, mobileTop }, i) => (i === 0 ? [101.4, 252] : [mobileTop - 5.7, top]))
const LINE_END = [1244, 3095]

// 2019 → 2026 자동 진행, 왼쪽 이미지의 since 연도도 함께 바뀐다
function HistorySection() {
  const { panelRef, dotRefs, current, traveling } = useHistoryAutoplay(HISTORY.length)
  const { year: currentYear } = HISTORY[current]

  return (
    <section id="history" data-light-bg className="pb-[167px] pt-[167px] md:pb-[381px] md:pt-[449px] laptop:pb-[229px] laptop:pt-[269px]">
      {/* 웹: 이미지와 연혁을 나란히 / 태블릿: 위아래 / 모바일: 이미지 위에 반투명 연혁 패널 */}
      <div className="container-content relative flex flex-col max-md:px-0 xl:flex-row">
        <h2 className="absolute inset-x-0 top-[27px] z-10 text-center font-unbounded text-[18px] font-normal text-brand md:hidden">History</h2>

        {/* 사옥 이미지 651 x 1141 */}
        <div className="relative h-[770px] w-full shrink-0 overflow-hidden md:h-[600px] xl:h-[1141px] xl:w-[651px] laptop:h-[640px] laptop:w-[45.2%]">
          <img src={asset('img/company-building.webp')} alt="아르케 로보틱스 사옥" className="size-full object-cover object-top md:object-center" />
          <div className="absolute inset-x-0 bottom-0 h-[116px] bg-history-fade md:h-[172px] laptop:h-[138px]" />
          {/* since(22) / 2019(60 Bold) — 피그마 좌표 기준 (이미지 좌측 400 / 465), 모바일은 오른쪽 위 */}
          <p className="absolute right-[20px] top-[70px] flex items-baseline gap-[5px] md:bottom-0 md:right-[46px] md:top-auto md:block md:h-[86px] md:w-[205px] xl:left-[400px] xl:right-auto laptop:left-auto laptop:right-[10px]">
            <span className="text-[16px] text-gray-750 md:absolute md:bottom-[24.8px] md:left-0 md:text-[22px] laptop:text-[18px]">since</span>
            <span className="text-[20px] font-bold text-black md:absolute md:bottom-[13.4px] md:left-[65px] md:text-[60px] laptop:bottom-[17px] laptop:left-[54px] laptop:text-[48px]">
              {/* key가 바뀌면 새 연도가 다시 올라오며 나타난다 */}
              <span key={currentYear} className={current > 0 ? 'reveal inline-block [--duration:0.8s]' : 'inline-block'}>
                {currentYear}
              </span>
            </span>
          </p>
        </div>

        {/* 연혁 그래프 (내부 스크롤, 스크롤바는 숨김) */}
        <div
          ref={panelRef}
          className="scrollbar-none absolute inset-x-5 top-[106px] h-[557px] overflow-y-auto overflow-x-hidden bg-[rgba(249,249,249,0.74)] md:static md:h-[1141px] md:w-full md:bg-gray-50 xl:w-[789px] laptop:h-[640px] laptop:w-auto laptop:min-w-0 laptop:flex-1"
        >
          <div className="relative h-[1400px] md:h-[3295px] laptop:h-[2640px]">
            <h2 className="absolute left-[113px] top-[59px] hidden font-unbounded text-[48px] font-normal text-brand md:block laptop:left-[56px] laptop:top-[47px] laptop:text-[38px]">
              History
            </h2>
            <HistoryLine dots={DOTS} end={LINE_END} dotRefs={dotRefs} current={current} traveling={traveling} />

            <ol>
              {HISTORY.map(({ year, top, mobileTop, items }) => (
                <li
                  key={year}
                  className="absolute left-[75px] right-3 top-[var(--mobile-top)] text-[#161414] md:left-[315px] md:top-[var(--top)] md:text-black laptop:left-[160px] laptop:right-6 laptop:top-[calc(var(--top)*0.8)]"
                  style={{ '--top': `${top}px`, '--mobile-top': `${mobileTop}px` }}
                >
                  <p className="font-unbounded text-[24px] font-bold md:text-[40px] laptop:text-[32px]">{year}</p>
                  <ul className="mt-[5px] md:mt-[10.4px]">
                    {items.map((item) => (
                      <li key={item} className="min-h-[20px] break-keep text-[14px] md:min-h-[29px] md:text-[20px] laptop:min-h-[25px] laptop:text-[16px]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HistorySection
