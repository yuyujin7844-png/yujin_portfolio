// 섹션 상단 타이틀: 빨간 영문(Unbounded 30) + 국문 서브타이틀(Pretendard 20)
// 모바일은 18 / 16, align="left"도 세로로 쌓이는 xl 미만에서는 가운데 정렬
function SectionTitle({ title, subtitle, subtitleGap = 'md:mt-[15px]', subtitleWeight = 'font-normal', align = 'center', className = '' }) {
  return (
    <div className={`${align === 'center' ? 'text-center' : 'text-center xl:text-left'} ${className}`}>
      <h2 className="font-unbounded text-[18px] font-normal text-brand md:text-[30px] laptop:text-[24px]">{title}</h2>
      <p className={`mt-2 ${subtitleGap} text-[16px] md:text-[20px] laptop:text-[16px] ${subtitleWeight} text-gray-250`}>{subtitle}</p>
    </div>
  )
}

export default SectionTitle
