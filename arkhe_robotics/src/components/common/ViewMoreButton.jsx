// 피그마 BTN "view more" (239 x 56 / 모바일 184 x 43 · 177 x 41)
// variant: outline(핵심기술, 어두운 배경) / solid(뉴스룸, 밝은 카드)
const VARIANTS = {
  outline: 'h-[43px] w-[184px] text-[12.3px] border border-gray-350 text-white hover:bg-white hover:text-ink-dark',
  solid: 'h-[41px] w-[177px] text-[11.8px] bg-ink-dark text-gray-200 hover:bg-brand',
}

function ViewMoreButton({ variant = 'outline', href = '#', className = '' }) {
  return (
    <a
      href={href}
      className={`inline-flex shrink-0 items-center justify-center font-unbounded md:h-[56px] md:w-[239px] md:text-[16px] laptop:h-[45px] laptop:w-[191px] font-normal transition-colors duration-200 ${VARIANTS[variant]} ${className}`}
    >
      VIEW MORE
    </a>
  )
}

export default ViewMoreButton
