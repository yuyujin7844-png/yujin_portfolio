import SectionTitle from '../../components/common/SectionTitle'
import { asset } from '../../utils/asset'

const PRODUCTS = [
  { name: 'KINESIS', desc: 'Humanoid Robot', image: 'business1.webp' },
  { name: 'TECHNE', desc: 'Collaborative Robot', image: 'business2.webp' },
  { name: 'HODOS', desc: 'Autonomous Mobile Robot', image: 'business3.webp' },
  { name: 'NOUS', desc: 'Robot AI Platform', image: 'business4.webp' },
]

function BusinessSection() {
  return (
    <section id="business" className="bg-section-business pb-[59px] pt-[71px] md:pb-[441px] md:pt-[217px] laptop:pb-[446px] laptop:pt-[130px]">
      <div className="container-content">
        <SectionTitle title="Business" subtitle="움직임의 근원에서, 산업의 미래를 만듭니다" />

        {/* 카드 350 x 470, 1440 폭에 4열 / 모바일 154 x 207, 2열 */}
        <ul className="mt-[88px] grid grid-cols-2 gap-x-[10px] gap-y-[14px] md:mt-[186px] md:grid-cols-4 md:gap-x-[13.33px] laptop:mt-[112px]">
          {PRODUCTS.map((product) => (
            <li key={product.name} className="group cursor-pointer">
              {/* 피그마 첫 번째 카드(보더 2px · Medium)를 hover 상태로 적용 */}
              <div className="aspect-[154/206.8] overflow-hidden border border-gray-150 max-md:border-[0.5px] md:aspect-[350/470] transition-[border-width] group-hover:border-2">
                <img
                  src={asset(`img/${product.image}`)}
                  alt={product.name}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-[7px] font-unbounded text-[14px] font-normal text-gray-250 group-hover:font-medium md:mt-[16px] md:text-[20px] laptop:mt-[13px] laptop:text-[18px]">{product.name}</p>
              <p className="mt-px font-unbounded text-[12px] font-light text-gray-650 md:mt-[4px] md:text-[clamp(12px,1.25vw,18px)] laptop:text-[16px]">{product.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default BusinessSection
