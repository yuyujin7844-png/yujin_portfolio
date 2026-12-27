import { useEffect, useRef, useState } from 'react'
import { asset } from '../../utils/asset'
import { COMPANY, homeSection } from '../../utils/links'

// order: 모바일 시안은 채용이 회사소개서보다 위에 있다
const QUICK_MENU = [
  { label: '도입 문의', icon: 'floating-contact', href: homeSection('contact'), text: 'text-[10px]', order: 'order-1' },
  { label: '회사소개서', icon: 'floating-company', href: COMPANY, text: 'text-[10px]', order: 'order-3 xl:order-2' },
  { label: '채용', icon: 'floating-career', href: homeSection('career'), text: 'text-[10px]', order: 'order-2 xl:order-3' },
]

// 피그마 "플러팅 메뉴"를 1/2 크기로 — 웹·노트북(1025~): 56 x 225 패널, 우측 아래 고정
// 모바일·태블릿: 배경 없는 29px 버튼, 히어로를 지나면 우측 하단에 표시
// 라벨은 절반(7px)이면 읽을 수 없어 10px로 유지
// 밝은 배경(data-light-bg 섹션부터 페이지 끝까지) 위에서는 진한 색으로 바꿔 잘 보이게 한다
function FloatingMenu() {
  const ref = useRef(null)
  const [onLight, setOnLight] = useState(false)
  const [passedHero, setPassedHero] = useState(false)

  useEffect(() => {
    const lightSection = document.querySelector('[data-light-bg]')
    const handleScroll = () => {
      setPassedHero(window.scrollY > window.innerHeight * 0.6)
      if (lightSection) {
        const { top, height } = ref.current.getBoundingClientRect()
        setOnLight(lightSection.getBoundingClientRect().top < top + height / 2)
      }
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <aside
      ref={ref}
      className={`fixed bottom-5 right-[7px] z-40 flex flex-col items-center transition-[opacity,visibility,background-color] duration-300 xl:visible xl:bottom-10 xl:right-4 xl:block xl:h-[225px] xl:w-[56px] xl:rounded-[5px] xl:pt-[10px] xl:opacity-100 min-[1920px]:right-[105px] laptop:right-[max(2px,calc((100vw-1160px)/4-28px))] ${
        passedHero ? 'visible opacity-100' : 'invisible opacity-0'
      } ${onLight ? 'xl:bg-[rgba(30,30,34,0.75)]' : 'xl:bg-[rgba(109,109,109,0.3)]'}`}
    >
      <ul className="flex flex-col items-center gap-[8px] xl:gap-[5px]">
        {QUICK_MENU.map((item) => (
          <li key={item.label} className={item.order}>
            <a href={item.href} className="group flex flex-col items-center">
              <span className={`relative block size-[29.3px] xl:size-[37px] ${onLight ? 'max-xl:drop-shadow-[0_0_2px_rgba(0,0,0,0.5)]' : ''}`}>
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
              <span className={`mt-px ${item.text} whitespace-nowrap font-normal leading-[12px] xl:text-gray-250 ${
                  onLight ? 'max-xl:text-ink' : 'text-gray-250 max-xl:[text-shadow:0_0_4px_rgba(0,0,0,0.8)]'
                }`}>{item.label}</span>
            </a>
          </li>
        ))}
      </ul>

      {/* up: 37px 슬롯, SVG는 그림자가 사방 10.81% 더 크다 / before: 작은 버튼을 누르기 쉽게 터치 영역만 넓힘 */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="맨 위로"
        className="relative mt-[10px] size-[29.3px] transition-transform duration-200 before:absolute before:-inset-[7px] hover:-translate-y-[3px] xl:absolute xl:left-[9.5px] xl:top-[177px] xl:mt-0 xl:size-[37px] xl:before:inset-0"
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
