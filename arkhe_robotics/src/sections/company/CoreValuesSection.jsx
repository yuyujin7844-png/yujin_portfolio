import { asset } from '../../utils/asset'

// 피그마 core value card ui_01~03 (Default / hover 두 상태)
// icon.center: 카드 위쪽부터 아이콘 중심까지의 거리
const VALUES = [
  {
    title: 'Precision · 정밀함',
    icon: { src: 'precision.svg', size: 62, center: 102 },
    desc: ['0.01mm의 오차도 현장에서는 결과를 바꿉니다.', '우리는 가장 작은 움직임까지 설계합니다.'],
    image: 'value-precision.webp',
  },
  {
    title: 'Together · 협력',
    icon: { src: 'together.svg', size: 70, center: 98 },
    desc: ['로봇은 사람을 대체하지 않습니다. 사람 곁에서', '더 안전하고 효율적으로 일하도록 돕습니다.'],
    image: 'value-together.webp',
  },
  {
    title: 'Evolution · 진화',
    icon: { src: 'evolution.svg', size: 69, center: 94 },
    desc: ['아르케의 로봇은 현장에서 배우며, 쓸수록 더 나아집니다.'],
    image: 'value-evolution.webp',
  },
]

// 카드 안 위치는 웹(468 x 474) 값에 --k를 곱해 쓴다 (모바일 0.765 / 웹 1 / 노트북 0.8)
function ValueCard({ title, icon, desc, image }) {
  return (
    <li
      tabIndex={0}
      className="group relative aspect-[358/362.6] max-h-[480px] w-full overflow-hidden bg-surface-card outline-none [--k:0.765] md:aspect-auto md:h-[474px] md:[--k:1] laptop:h-[379px] laptop:[--k:0.8]"
    >
      {/* 이미지: Default 402/474 → hover 140/474 */}
      <div className="absolute inset-x-0 bottom-0 h-[84.81%] shadow-[0_0_5.2px_0_rgba(140,144,153,0.23)] transition-all duration-500 ease-out group-hover:h-[29.54%] group-focus:h-[29.54%]">
        <img src={asset(`img/${image}`)} alt="" className="size-full object-cover" />
      </div>

      {/* Default 타이틀 */}
      <p className="absolute inset-x-0 top-[calc(22px*var(--k))] text-center font-unbounded text-[15.3px] font-normal text-gray-250 transition-opacity duration-300 group-hover:opacity-0 group-focus:opacity-0 md:text-[20px] laptop:text-[18px]">
        {title}
      </p>

      {/* hover 콘텐츠 */}
      <div className="absolute inset-x-0 top-0 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:delay-150 group-focus:opacity-100">
        <img
          src={asset(`ic/${icon.src}`)}
          alt=""
          width={icon.size}
          height={icon.size}
          className="absolute left-1/2 max-w-none -translate-x-1/2 -translate-y-1/2"
          style={{ top: `calc(${icon.center}px * var(--k))`, width: `calc(${icon.size}px * var(--k))`, height: `calc(${icon.size}px * var(--k))` }}
        />
        <h3 className="absolute inset-x-0 top-[calc(146px*var(--k))] font-unbounded text-[18.4px] font-normal text-gray-250 md:text-[24px] laptop:text-[20px]">{title}</h3>
        <p className="absolute inset-x-0 top-[calc(231px*var(--k))] break-keep px-3 [text-wrap:balance] font-unbounded text-[12.2px] font-normal leading-[1.5] text-gray-250 md:text-[16px] laptop:top-[168px]">
          {/* 카드가 좁은 폭(1024~1279)에서는 줄을 이어 붙여 자연스럽게 줄바꿈 */}
          {desc.map((line, i) => (
            <span key={line} className="block lg:max-[1279px]:inline">
              {line}
              {i < desc.length - 1 && ' '}
            </span>
          ))}
        </p>
      </div>
    </li>
  )
}

function CoreValuesSection() {
  return (
    <section id="values" className="pt-[85px] md:pt-[216px] laptop:pt-[130px]">
      <div className="container-content max-md:px-px">
        <div className="text-center">
          <h2 className="font-unbounded text-[18px] font-normal text-brand md:text-[32px] laptop:text-[26px]">Core Values</h2>
          <p className="mt-[8px] font-unbounded text-[16px] font-normal text-gray-250 md:mt-[9px] md:text-[20px] laptop:text-[16px]">아르케가 일하는 방식</p>
        </div>

        <ul className="mt-[55px] grid gap-[20px] md:mt-[203px] md:gap-[18px] lg:grid-cols-3 laptop:mt-[122px] laptop:gap-[15px]">
          {VALUES.map((value) => (
            <ValueCard key={value.title} {...value} />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default CoreValuesSection
