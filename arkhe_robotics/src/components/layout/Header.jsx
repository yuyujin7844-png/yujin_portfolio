import { useCallback, useEffect, useState } from 'react'
import { asset } from '../../utils/asset'
import { COMPANY, HOME, homeSection } from '../../utils/links'
import LangToggle from './LangToggle'
import MobileMenu from './MobileMenu'

const NAV_ITEMS = [
  { label: 'Company', href: COMPANY },
  { label: 'Technology', href: homeSection('technology') },
  { label: 'Product', href: homeSection('business') },
  { label: 'Industry', href: homeSection('numbers') },
  { label: 'IR/PR', href: homeSection('newsroom') },
]

// 모바일(~768): 높이 66, 로고 가운데 + 메뉴 버튼 / 태블릿: 로고 왼쪽 + 토글 + 메뉴 버튼
// active: 현재 페이지 메뉴 라벨 (피그마 sub 페이지에서 Company가 빨간색)
function Header({ active }) {
  const [scrolled, setScrolled] = useState(false)
  const [lang, setLang] = useState('KOR')
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[66px] transition-colors duration-300 md:h-[98px] ${
          scrolled ? 'bg-black/70 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="container-content relative flex h-full items-center justify-between">
          <a href={HOME} className="font-unbounded text-[20px] font-medium text-gray-250 max-md:absolute max-md:left-1/2 max-md:-translate-x-1/2 md:text-[30px]">
            ARKHE
          </a>

          {/* GNB: 652px 폭, 항목 간격 60px, 화면 정중앙 */}
          <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 gap-[60px] lg:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-current={active === item.label ? 'page' : undefined}
                className={`font-unbounded text-[16px] font-normal transition-colors hover:text-brand ${
                  active === item.label ? 'text-brand' : 'text-gray-250'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-4 md:ml-0">
            <LangToggle lang={lang} onChange={setLang} className="hidden md:block" />
            <button type="button" onClick={() => setMenuOpen(true)} aria-label="메뉴 열기" aria-expanded={menuOpen} className="lg:hidden">
              {/* 세로 점 3개 아이콘을 눕혀서 사용 */}
              <img src={asset('ic/menu.svg')} alt="" width="30" height="30" className="rotate-90" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} items={NAV_ITEMS} active={active} lang={lang} onLangChange={setLang} />
    </>
  )
}

export default Header
