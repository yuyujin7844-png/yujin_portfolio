import { asset } from '../../utils/asset'

// 언어 토글 (79 x 28)
function LangToggle({ lang, onChange, className = '' }) {
  const isKor = lang === 'KOR'

  return (
    <button
      type="button"
      onClick={() => onChange(isKor ? 'ENG' : 'KOR')}
      aria-label={`언어 변경 (현재 ${lang})`}
      className={`relative h-[28px] w-[79px] shrink-0 rounded-[85px] bg-gray-600 ${className}`}
    >
      <img
        src={asset('ic/toggle-knob.svg')}
        alt=""
        width="20"
        height="20"
        className={`absolute top-[4px] transition-all duration-300 ${isKor ? 'left-[5.4px]' : 'left-[53.6px]'}`}
      />
      <span
        className={`absolute top-[7px] font-unbounded text-[12px] font-normal text-gray-300 transition-all duration-300 ${
          isKor ? 'left-[34px]' : 'left-[12px]'
        }`}
      >
        {lang}
      </span>
    </button>
  )
}

export default LangToggle
