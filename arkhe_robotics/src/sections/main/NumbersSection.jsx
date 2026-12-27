import SectionTitle from '../../components/common/SectionTitle'
import { asset } from '../../utils/asset'

const STATS = [
  { label: '보유 특허', value: '186', unit: 'plus', size: 'text-[min(54px,15vw)] md:text-[100px]' },
  { label: '도입 고객사', value: '120', unit: 'plus', size: 'text-[min(54px,15vw)] md:text-[100px]' },
  { label: '연구 인력 비율', value: '68', unit: 'percentage', size: 'text-[min(54px,15vw)] md:text-[100px]' },
  { label: '누적 공급 로봇', value: '1,200', unit: 'plus', size: 'text-[min(46px,12vw)] md:text-[88px]' },
]

const UNIT_ICON = {
  // plus: SVG 자체가 37 x 38 / percentage: 38px 프레임 안에 28.56 x 28.91 (inset 12%) — 모바일은 0.4배
  plus: <img src={asset('ic/plus.svg')} alt="+" width="37" height="38" className="h-[15.2px] w-[14.8px] max-w-none md:h-[38px] md:w-[37px]" />,
  percentage: (
    <span className="relative block size-[15.2px] md:size-[38px]">
      <img src={asset('ic/percentage.svg')} alt="%" width="28.5606" height="28.9104" className="absolute left-[12%] top-[12%] h-[76.08%] w-[75.16%] max-w-none" />
    </span>
  ),
}

function NumbersSection() {
  return (
    <section id="numbers" className="pt-[145px] md:pt-[452px]">
      <div className="container-content">
        <SectionTitle title="Arkhe in Numbers" subtitle="숫자로 증명하는 시작의 힘" subtitleGap="md:mt-[8px]" />
        <p className="mt-[20px] break-keep text-center text-[14px] text-gray-500 max-md:-mx-3 md:mt-[54px] md:text-[18px]">설립 이후 쌓아온 기술과 신뢰가 아르케의 다음을 만듭니다.</p>

        {/* 1440 x 272 박스, 컬럼 폭은 피그마 구분선 위치(348/365/321/406) 기준 / 모바일 폭 313 (360 기준) */}
        <ul className="mx-[3.5px] mt-[99px] grid grid-cols-2 gap-y-[48px] rounded-[4px] bg-[rgba(240,241,243,0.2)] pb-[22px] pt-[23px] md:mx-0 md:mt-[208px] md:gap-y-10 md:rounded-[10px] md:py-[49px] xl:h-[272px] xl:grid-cols-[348fr_365fr_321fr_406fr] xl:gap-y-0">
          {STATS.map((stat, i) => (
            <li key={stat.label} className="relative flex flex-col items-center">
              {i > 0 && (
                <img
                  src={asset('ic/line-divider.svg')}
                  alt=""
                  width="71"
                  height="0.6"
                  className="absolute left-0 top-[114.2px] hidden max-w-none -translate-x-1/2 rotate-90 xl:block"
                />
              )}
              <p className="text-[14px] font-medium text-gray-250 md:text-[20px] md:font-bold">{stat.label}</p>
              <div className="mt-[12px] flex h-[64px] items-center gap-[6px] md:mt-[31px] md:h-[119px]">
                <span className={`font-bold text-gray-100 ${stat.size}`}>{stat.value}</span>
                {UNIT_ICON[stat.unit]}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default NumbersSection
