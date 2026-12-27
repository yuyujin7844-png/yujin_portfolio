import { asset } from '../../utils/asset'

// 피그마 card_Contact / card_Career — 기본은 제목만, hover(터치는 탭) 시 오버레이·설명·버튼 노출
const CARDS = [
  {
    id: 'contact',
    title: 'Contact',
    desc: ['현장에 맞는 로봇이 필요하신가요?', '아르케 전문가가 도입부터 운영까지 함께 설계해 드립니다.'],
    image: 'contact.webp',
    overlay: 'bg-card-contact',
    button: '도입 문의',
  },
  {
    id: 'career',
    title: 'Career',
    desc: ['피지컬 AI의 시작을 함께 만들 사람을 찾습니다.', '로봇의 미래를 설계할 동료를 기다립니다.'],
    image: 'career.webp',
    overlay: 'bg-card-career',
    button: '지원 하기',
  },
]

function InfoCard({ id, title, desc, image, overlay, button }) {
  // 오버레이·설명·버튼: hover 또는 포커스(키보드·탭) 시 노출
  const reveal = 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 group-focus:opacity-100'

  return (
    <article
      id={id}
      tabIndex={0}
      className="group relative aspect-[710/381] overflow-hidden rounded-[4.6px] text-white outline-none focus-visible:ring-2 focus-visible:ring-brand md:rounded-[10px]"
    >
      <img src={asset(`img/${image}`)} alt="" className="absolute inset-0 size-full object-cover" />
      <div className={`absolute inset-0 transition-opacity duration-300 ${overlay} ${reveal}`} />

      <h3 className="absolute left-[16px] top-[16px] text-[14.7px] font-bold md:left-[36px] md:top-[36px] md:text-[32px] laptop:left-[29px] laptop:top-[29px] laptop:text-[26px]">{title}</h3>
      <p className={`absolute left-[16px] top-[40px] text-[11px] font-medium leading-[1.5] md:left-[36px] md:top-[88px] transition-opacity md:text-[16px] laptop:left-[29px] laptop:top-[70px] duration-300 ${reveal}`}>
        {desc[0]}
        <br />
        {desc[1]}
      </p>

      <a
        href={`#${id}`}
        className={`pointer-events-none absolute bottom-[16px] right-[36px] flex size-[56px] items-center justify-center transition-opacity duration-300 group-hover:pointer-events-auto group-focus-within:pointer-events-auto md:bottom-[36px] md:size-[94px] laptop:bottom-[29px] laptop:right-[29px] laptop:size-[80px] ${reveal}`}
      >
        <img src={asset('ic/btn-circle.svg')} alt="" width="94" height="94" className="absolute inset-0 size-full" />
        <span className="relative text-[11px] font-medium md:text-[18px] laptop:text-[16px]">{button}</span>
      </a>
    </article>
  )
}

function ContactCareerSection() {
  return (
    <section className="pb-[146px] pt-[212px] md:pb-[436px] md:pt-[525px] laptop:pb-[262px] laptop:pt-[315px]">
      {/* 모바일 카드 폭 313 (360 기준) */}
      <div className="container-content grid gap-[26px] max-md:px-[23.5px] md:gap-[19px] laptop:gap-[15px] lg:grid-cols-2">
        {CARDS.map((card) => (
          <InfoCard key={card.id} {...card} />
        ))}
      </div>
    </section>
  )
}

export default ContactCareerSection
