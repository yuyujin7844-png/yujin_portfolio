import { useEffect, useState } from 'react'
import { asset } from '../../utils/asset'
import { COMPANY, homeSection } from '../../utils/links'

// order: 모바일 시안은 채용이 회사소개서보다 위에 있다
const QUICK_MENU = [
  { label: '도입 문의', icon: 'floating-contact', href: homeSection('contact'), text: 'text-[11px] xl:text-[14px]', order: 'order-1' },
  { label: '회사소개서', icon: 'floating-company', href: COMPANY, text: 'text-[11px] xl:text-[14px]', order: 'order-3 xl:order-2' },
  { label: '채용', icon: 'floating-career', href: homeSection('career'), text: 'text-[12.7px] xl:text-[16px]', order: 'order-2 xl:order-3' },
]

// 피그마 "플러팅 메뉴" — 웹(1280~): 112 x 449 패널, 우측 중앙 고정
// 모바일·태블릿: 배경 없는 58.6px 버튼, 히어로를 지나면 우측 하단에 표시
function FloatingMenu() {
  const [passedHero, setPassedHero] = useState(false)

  useEffect(() => {
    const handleScroll = () => setPassedHero(window.scrollY > window.innerHeight * 0.6)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <aside
      className={`fixed bottom-5 right-[7px] z-40 flex flex-col items-center transition-[opacity,visibility] duration-300 xl:visible xl:bottom-auto xl:right-4 xl:top-1/2 xl:block xl:h-[449px] xl:w-[112px] xl:-translate-y-1/2 xl:rounded-[10px] xl:bg-[rgba(109,109,109,0.3)] xl:pt-[23px] xl:opacity-100 min-[1920px]:right-[105px] ${
        passedHero ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
    >
      <ul className="flex flex-col items-center gap-[12px] xl:gap-[14px]">
        {QUICK_MENU.map((item) => (
          <li key={item.label} className={item.order}>
            <a href={item.href} className="group flex flex-col items-center">
              <span className="relative block size-[58.6px] xl:size-[74px]">
                <img
                  src={asset(`ic/${item.icon}.svg`)}
                  alt=""
                  width="74"
                  height="74"
                  className="absolute inset-0 size-full transition-opacity duration-200 group-hover:opacity-0"
                />
                <img
                  src={asset(`ic/${item.icon}-hover.svg`)}
                  alt=""
                  width="74"
                  height="74"
                  className="absolute inset-0 size-full opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
              </span>
              {/* 배경 패널이 없는 모바일에서는 그림자로 가독성 확보 */}
              <span className={`mt-[2px] ${item.text} font-normal text-gray-250 max-xl:[text-shadow:0_0_4px_rgba(0,0,0,0.8)]`}>{item.label}</span>
            </a>
          </li>
        ))}
      </ul>

      {/* up: 74px 슬롯, SVG는 그림자 포함 90px (사방 10.81%) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="맨 위로"
        className="relative mt-[15px] size-[58.6px] transition-transform duration-200 hover:-translate-y-[3px] xl:absolute xl:left-[19px] xl:top-[360px] xl:mt-0 xl:size-[74px]"
      >
        <img
          src={asset('ic/floating-up.svg')}
          alt=""
          width="90"
          height="90"
          className="absolute left-[-10.81%] top-[-10.81%] size-[121.62%] max-w-none"
        />
      </button>
    </aside>
  )
}

export default FloatingMenu
