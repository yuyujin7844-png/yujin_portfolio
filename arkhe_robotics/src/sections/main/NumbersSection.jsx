import SectionTitle from '../../components/common/SectionTitle'
import useCountSequence from '../../hooks/useCountSequence'
import { asset } from '../../utils/asset'

const SIZE_L = 'text-[min(54px,15vw)] md:text-[100px] laptop:text-[80px]'
const SIZE_M = 'text-[min(46px,12vw)] md:text-[88px] laptop:text-[70px]'

const STATS = [
  { label: '보유 특허', value: 186, unit: 'plus', size: SIZE_L },
  { label: '도입 고객사', value: 120, unit: 'plus', size: SIZE_L },
  { label: '연구 인력 비율', value: 68, unit: 'percentage', size: SIZE_L },
  { label: '누적 공급 로봇', value: 1200, unit: 'plus', size: SIZE_M },
]
const TARGETS = STATS.map((stat) => stat.value)

const format = (value) => value.toLocaleString('en-US')

// plus: 37 x 38 / percentage: 38px 프레임 안에 28.56 x 28.91 (inset 12%) — 모바일은 0.4배, 노트북은 0.8배
const UNIT = {
  plus: { text: '+', frame: 'h-[15.2px] w-[14.8px] md:h-[38px] md:w-[37px] laptop:h-[30.4px] laptop:w-[29.6px]', icon: 'inset-0' },
  percentage: { text: '%', frame: 'size-[15.2px] md:size-[38px] laptop:size-[30.4px]', icon: 'left-[12%] top-[12%] h-[76.08%] w-[75.16%]' },
}

// 강조할 때 글자와 같은 색으로 바뀌도록 SVG를 마스크로 사용
function UnitIcon({ unit }) {
  const mask = `url(${asset(`ic/${unit}.svg`)}) center / 100% 100% no-repeat`
  return (
    <span className={`relative block shrink-0 ${UNIT[unit].frame}`}>
      <span className={`absolute bg-current ${UNIT[unit].icon}`} style={{ mask, WebkitMask: mask }} />
    </span>
  )
}

function NumbersSection() {
  const { ref, items } = useCountSequence(TARGETS)

  return (
    <section id="numbers" className="pt-[145px] md:pt-[452px] laptop:pt-[271px]">
      <div className="container-content">
        <SectionTitle title="Arkhe in Numbers" subtitle="숫자로 증명하는 시작의 힘" subtitleGap="md:mt-[8px]" />
        <p className="mt-[20px] break-keep text-center text-[14px] text-gray-500 max-md:-mx-3 md:mt-[54px] md:text-[18px] laptop:mt-[32px] laptop:text-[16px]">
          설립 이후 쌓아온 기술과 신뢰가 아르케의 다음을 만듭니다.
        </p>

        {/* 1440 x 272 박스, 컬럼 폭은 피그마 구분선 위치(348/365/321/406) 기준 / 모바일 폭 313 (360 기준) */}
        <ul
          ref={ref}
          className="mx-[3.5px] mt-[99px] grid grid-cols-2 gap-y-[48px] rounded-[4px] bg-[rgba(240,241,243,0.2)] pb-[22px] pt-[23px] md:mx-0 md:mt-[208px] md:gap-y-10 md:rounded-[10px] md:py-[49px] xl:h-[272px] xl:grid-cols-[348fr_365fr_321fr_406fr] xl:gap-y-0 laptop:mt-[125px] laptop:h-[218px] laptop:py-[39px]"
        >
          {STATS.map((stat, i) => {
            const { value, highlighted } = items[i]
            return (
              <li key={stat.label} className="relative flex flex-col items-center">
                {i > 0 && (
                  <img
                    src={asset('ic/line-divider.svg')}
                    alt=""
                    width="71"
                    height="0.6"
                    className="absolute left-0 top-[114.2px] hidden max-w-none -translate-x-1/2 rotate-90 xl:block laptop:top-[92px]"
                  />
                )}
                <p
                  className={`text-[14px] font-medium transition-colors duration-300 md:text-[20px] md:font-bold laptop:text-[16px] ${
                    highlighted ? 'text-brand' : 'text-gray-250'
                  }`}
                >
                  {stat.label}
                </p>
                {/* 스크린리더에는 올라가는 중간값 대신 최종 숫자만 전달 */}
                <span className="sr-only">
                  {format(stat.value)}
                  {UNIT[stat.unit].text}
                </span>
                <div
                  aria-hidden="true"
                  className={`mt-[12px] flex h-[64px] items-center gap-[6px] transition-colors duration-300 md:mt-[31px] md:h-[119px] laptop:mt-[25px] laptop:h-[95px] ${
                    highlighted ? 'text-brand' : 'text-gray-100'
                  }`}
                >
                  {/* 투명한 최종 숫자로 자리를 잡아 두어 세는 동안 +, %가 흔들리지 않는다 */}
                  <span className={`relative font-bold ${stat.size}`}>
                    <span className="invisible">{format(stat.value)}</span>
                    <span data-count className="absolute inset-0 text-right">
                      {format(value)}
                    </span>
                  </span>
                  <UnitIcon unit={stat.unit} />
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default NumbersSection
