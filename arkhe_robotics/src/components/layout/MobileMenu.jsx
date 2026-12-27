import { useEffect, useRef } from 'react'
import { HOME } from '../../utils/links'
import LangToggle from './LangToggle'

// 모바일·태블릿 메뉴 (1024 미만) — <dialog>를 써서 Esc 닫기·포커스 가두기를 브라우저가 처리
function MobileMenu({ open, onClose, items, active, lang, onLangChange }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
    document.body.style.overflowY = open ? 'hidden' : ''
    return () => {
      document.body.style.overflowY = ''
    }
  }, [open])

  // 화면을 넓혀 웹 메뉴가 보이면 닫는다
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const handleChange = () => query.matches && onClose()
    query.addEventListener('change', handleChange)
    return () => query.removeEventListener('change', handleChange)
  }, [onClose])

  return (
    <dialog
      ref={dialogRef}
      aria-label="메뉴"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-[260px] bg-surface-900 text-gray-250 backdrop:bg-black/60"
    >
      <div className="flex h-full flex-col px-6 pb-8 pt-[18px]">
        <div className="flex items-center justify-between">
          <a href={HOME} className="font-unbounded text-[16px] font-medium">
            ARKHE
          </a>
          <button type="button" onClick={onClose} aria-label="메뉴 닫기" className="-mr-2 grid size-[36px] place-items-center text-[26px] font-light leading-none">
            ×
          </button>
        </div>
        <nav className="mt-10 flex flex-col gap-7">
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={onClose}
              aria-current={active === item.label ? 'page' : undefined}
              className={`font-unbounded text-[16px] font-normal hover:text-brand ${active === item.label ? 'text-brand' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <LangToggle lang={lang} onChange={onLangChange} className="mt-auto" />
      </div>
    </dialog>
  )
}

export default MobileMenu
