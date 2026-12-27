import { asset } from '../../utils/asset'

// 문구는 위에서부터 한 줄씩 나타난다
// 모바일은 이미지가 다음 섹션 위로 137px 내려오므로 세로로는 자르지 않는다
function CompanyHero() {
  return (
    <section className="relative z-10 h-[379px] overflow-x-clip bg-[#080708] md:h-[1000px] md:overflow-hidden md:bg-black laptop:h-[720px]">
      <img
        src={asset('img/company-hero.webp')}
        alt=""
        className="fade-bottom absolute left-1/2 top-[221px] h-[295px] w-[max(528px,100%)] max-w-none -translate-x-1/2 object-cover object-bottom md:object-center md:inset-0 md:size-full md:translate-x-0 laptop:object-bottom"
      />

      <div className="relative px-5 pt-[303px] text-center md:pt-[325px] laptop:pt-[234px]">
        <p className="reveal font-unbounded text-[20px] [--delay:0.3s] font-normal text-brand md:text-[24px] laptop:text-[20px]">Company</p>
        <h1 className="reveal mt-[8px] [--delay:1.1s] text-[16px] font-medium text-gray-250 md:mt-[10px] md:text-[35px] laptop:text-[28px]">
          사람과 로봇이 함께 일하는 내일의 시작
        </h1>
        <p className="reveal mt-[75px] [--delay:1.9s] hidden text-[20px] text-white md:block laptop:mt-[54px] laptop:text-[16px]">
          누구나 현장에서 바로 쓸 수 있는 정밀한 피지컬 AI를 만듭니다
        </p>
      </div>
    </section>
  )
}

export default CompanyHero
