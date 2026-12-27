import useInViewOnce from '../../hooks/useInViewOnce'
import { asset } from '../../utils/asset'

// 피그마 1000~1936 구간 (배경: 검정 → #1E1E22 그라데이션 SVG)
// 웹: 제목 → 육각 오브젝트 → 설명 / 모바일: 제목 → 설명 → 육각 오브젝트 → 마무리 문장
// 나타나는 순서: 제목 → 육각 오브젝트 → 설명 한 줄씩 → 마무리 문장 (제목이 화면에 들어오면 시작)
const HERO_REVEAL_MS = 2300 // 모바일은 히어로와 함께 보이므로 히어로 문구가 끝난 뒤 시작

function WhyArkheSection() {
  const [titleRef, inView] = useInViewOnce(HERO_REVEAL_MS)

  return (
    <section
      id="why"
      data-reveal={inView ? 'play' : 'wait'}
      className="relative h-[864px] overflow-hidden bg-gradient-to-b from-black to-[#202023] text-center md:h-[936px] laptop:h-[650px]"
    >
      <img src={asset('ic/company-why-bg.svg')} alt="" width="1920" height="936" className="absolute inset-0 hidden size-full max-w-none md:block" />

      <h2
        ref={titleRef}
        className="reveal absolute inset-x-0 top-[215px] text-[16px] font-medium text-brand md:top-[126px] md:text-[32px] laptop:top-[76px] laptop:text-[26px]"
      >
        만물의 근원을 묻다
      </h2>

      {/* 육각 오브젝트: 591 x 358 (모바일 467 x 283), 12.84° 회전, 78%, screen 블렌드 */}
      <img
        src={asset('img/company-hex.webp')}
        alt=""
        className="reveal absolute left-1/2 top-[385.3px] [--delay:0.8s] [--duration:1.6s] h-[282.703px] w-[466.615px] max-w-none -translate-x-1/2 rotate-[12.84deg] object-cover opacity-[0.78] mix-blend-screen md:left-[calc(50%+2.07px)] md:top-[203.55px] md:h-[358.121px] md:w-[591.096px] laptop:top-[134px] laptop:h-[250.685px] laptop:w-[413.767px]"
      />

      <div className="absolute inset-x-0 top-[275px] mx-auto w-fit text-left text-[14px] text-gray-225 md:top-[647px] md:w-auto md:px-5 md:text-center md:text-[18px] laptop:top-[445px] laptop:text-[16px]">
        <p className="tracking-[0.04em]">
          <span className="reveal inline-block [--delay:1.8s]">아르케(Arkhe)는 고대 그리스 철학자들이</span>{' '}
          <br className="md:hidden" />
          <span className="reveal inline-block [--delay:2.5s] md:[--delay:1.8s]">‘세상 모든 것의 근원’을 물을 때 쓴 말입니다.</span>
        </p>
        <p className="reveal mt-[28px] [--delay:3.2s] md:[--delay:2.6s] md:mt-[8px]">
          <span className="hidden tracking-[0.03em] md:inline">AI가 화면 밖으로 나와 몸을 갖기 시작한 지금, </span>
          <span className="tracking-[-0.02em]">우리는 이 순간을 로봇 시대의 근원이라 믿습니다.</span>
        </p>
      </div>
      <p className="reveal absolute inset-x-0 top-[694px] [--delay:4s] md:[--delay:3.4s] text-[16px] font-medium text-gray-150 md:top-[762px] md:text-[24px] md:font-normal laptop:top-[536px] laptop:text-[20px]">
        아르케 로보틱스는 그 시작을 만듭니다.
      </p>
    </section>
  )
}

export default WhyArkheSection
