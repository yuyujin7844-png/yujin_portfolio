import { asset } from '../../utils/asset'

// 문구는 위에서부터 한 줄씩 아래에서 올라오며 나타난다 (.reveal은 index.css)
function HeroSection() {
  return (
    <section id="top" className="relative h-[793px] overflow-hidden bg-black md:h-[1242px] laptop:h-[880px]">
      {/* 은하 배경 (1399 x 781 / 모바일 798 x 445, screen 블렌드) */}
      <img
        src={asset('img/hero-bg.webp')}
        alt=""
        className="absolute left-1/2 top-[56px] h-[445px] w-[798px] max-w-none -translate-x-1/2 object-cover mix-blend-screen md:left-[calc(50%+1.6px)] md:top-[50px] md:h-[780.897px] md:w-[1399.193px] laptop:left-1/2 laptop:top-[38px] laptop:h-[593.482px] laptop:w-[1063.387px]"
      />
      {/* 중앙 육각 오브젝트 (3.04° 회전, 60%) */}
      <img
        src={asset('img/hero-hex.webp')}
        alt=""
        className="absolute left-1/2 top-[250px] h-[54.807px] w-[85.215px] max-w-none -translate-x-1/2 rotate-[3.04deg] object-cover opacity-60 mix-blend-screen md:left-[calc(50%-5.15px)] md:top-[382.75px] md:h-[109.293px] md:w-[182.155px] laptop:left-[calc(50%-5px)] laptop:top-[290.9px] laptop:h-[83.063px] laptop:w-[138.438px]"
      />
      <div className="absolute inset-0 bg-black/20" />

      <div className="relative px-5 pt-[483px] max-md:px-2 text-center md:pt-[648px] laptop:pt-[490px]">
        <h1 className="reveal [--delay:0.3s] font-unbounded font-normal text-gray-250">
          <span className="text-[min(18px,5vw)] md:text-[clamp(36px,4.4vw,46px)] laptop:text-[36px]">The Beginning of </span>
          <span className="text-[min(20px,5.55vw)] font-medium text-brand md:text-[clamp(44px,5.35vw,56px)] laptop:text-[44px]">Physical AI</span>
        </h1>
        <p className="reveal mt-[12px] [--delay:1.1s] text-[16px] text-gray-250 md:mt-[11px] md:text-[38px] laptop:mt-[8px] laptop:text-[30px]">
          아르케(Arkhe), 모든 것의 시작.
        </p>
        <p className="reveal mt-[60px] [--delay:1.9s] hidden text-[22px] text-gray-550 md:block laptop:mt-[36px] laptop:text-[18px]">
          우리는 로봇이 사람과 함께 일하는 새로운 시대의 시작을 만듭니다.
        </p>
      </div>
    </section>
  )
}

export default HeroSection
