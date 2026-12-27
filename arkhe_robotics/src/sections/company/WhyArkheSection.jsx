import useInViewOnce from '../../hooks/useInViewOnce'
import { asset } from '../../utils/asset'

// 피그마 1000~1936 구간 (배경: 검정 → #1E1E22 그라데이션 SVG)
// 웹: 제목 → 육각 오브젝트 → 설명 / 모바일: 제목 → 설명 → 육각 오브젝트 → 마무리 문장
// 제목(+육각 오브젝트) / 설명 / 마무리 문장이 각각 화면에 들어오기 시작하면 바로 나타난다
// 위치를 감지하는 요소(ref)는 등장 효과로 움직이지 않도록 .reveal의 바깥 요소에 둔다
function WhyArkheSection() {
  const [titleRef, titleInView] = useInViewOnce()
  const [textRef, textInView] = useInViewOnce()
  const [closingRef, closingInView] = useInViewOnce()

  return (
    <section
      id="why"
      data-reveal={titleInView ? 'play' : 'wait'}
      className="relative h-[864px] overflow-hidden bg-gradient-to-b from-black to-[#202023] text-center md:h-[936px] laptop:h-[650px]"
    >
      <img src={asset('ic/company-why-bg.svg')} alt="" width="1920" height="936" className="absolute inset-0 hidden size-full max-w-none md:block" />

      <h2
        ref={titleRef}
        className="absolute inset-x-0 top-[215px] text-[16px] font-medium text-brand md:top-[126px] md:text-[32px] laptop:top-[76px] laptop:text-[26px]"
      >
        <span className="reveal block">만물의 근원을 묻다</span>
      </h2>

      {/* 육각 오브젝트: 591 x 358 (모바일 467 x 283), 12.84° 회전, 78%, screen 블렌드 */}
      <img
        src={asset('img/company-hex.webp')}
        alt=""
        className="reveal absolute left-1/2 top-[385.3px] [--delay:0.8s] [--duration:1.6s] h-[282.703px] w-[466.615px] max-w-none -translate-x-1/2 rotate-[12.84deg] object-cover opacity-[0.78] mix-blend-screen md:left-[calc(50%+2.07px)] md:top-[203.55px] md:h-[358.121px] md:w-[591.096px] laptop:top-[134px] laptop:h-[250.685px] laptop:w-[413.767px]"
      />

      <div
        ref={textRef}
        data-reveal={textInView ? 'play' : 'wait'}
        className="absolute inset-x-0 top-[275px] mx-auto w-fit text-left text-[14px] text-gray-225 md:top-[647px] md:w-auto md:px-5 md:text-center md:text-[18px] laptop:top-[445px] laptop:text-[16px]"
      >
        <p className="tracking-[0.04em]">
          <span className="reveal inline-block">아르케(Arkhe)는 고대 그리스 철학자들이</span>{' '}
          <br className="md:hidden" />
          <span className="reveal inline-block [--delay:0.3s] md:[--delay:0s]">‘세상 모든 것의 근원’을 물을 때 쓴 말입니다.</span>
        </p>
        <p className="reveal mt-[28px] [--delay:0.6s] md:[--delay:0.3s] md:mt-[8px]">
          <span className="hidden tracking-[0.03em] md:inline">AI가 화면 밖으로 나와 몸을 갖기 시작한 지금, </span>
          <span className="tracking-[-0.02em]">우리는 이 순간을 로봇 시대의 근원이라 믿습니다.</span>
        </p>
      </div>
      <p
        ref={closingRef}
        data-reveal={closingInView ? 'play' : 'wait'}
        className="absolute inset-x-0 top-[694px] text-[16px] font-medium text-gray-150 md:top-[762px] md:text-[24px] md:font-normal laptop:top-[536px] laptop:text-[20px]"
      >
        <span className="reveal block">아르케 로보틱스는 그 시작을 만듭니다.</span>
      </p>
    </section>
  )
}

export default WhyArkheSection
