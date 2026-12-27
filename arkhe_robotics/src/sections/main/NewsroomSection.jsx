import ViewMoreButton from '../../components/common/ViewMoreButton'

const NEWS = [
  { title: '아르케 로보틱스, 휴머노이드 ‘KINESIS’ 자동차 부품 공장 실증 테스트 착수', date: '26.10.08' },
  { title: '아르케, 협동로봇 ‘TECHNE’ 200대 공급 계약 체결', date: '26.09.24' },
  { title: '물류 자율이동로봇 ‘HODOS’ 2세대 공개… 적재량·주행 속도 대폭 향상', date: '26.09.03' },
  { title: '아르케 로보틱스, 시리즈 B 투자 유치… 피지컬 AI 플랫폼 ‘NOUS’ 고도화 박차', date: '26.08.19' },
]

function NewsroomSection() {
  return (
    <section id="newsroom" className="pt-[216px] md:pt-[538px] laptop:pt-[323px]">
      <div className="container-content flex flex-col items-center md:gap-12 xl:flex-row xl:items-start xl:justify-between xl:gap-8">
        {/* 타이틀 카드 447 x 423 — 모바일은 카드를 풀어(contents) 타이틀 → 리스트 → 버튼 순서로 배치 */}
        <div className="contents md:flex md:h-[423px] md:w-full md:shrink-0 md:flex-col md:items-center md:bg-gray-50 md:pt-[101px] xl:w-[447px] laptop:h-[338px] laptop:w-[358px] laptop:pt-[81px]">
          <div className="order-1 text-center">
            <h2 className="font-unbounded text-[18px] font-normal text-brand md:text-[30px] laptop:text-[24px]">Newsroom</h2>
            <p className="mt-2 text-[16px] font-medium text-gray-275 md:mt-[7px] md:text-[20px] md:text-ink-dark laptop:text-[16px]">아르케의 새로운 시작들</p>
            <p className="mt-[20px] text-[14px] text-gray-425 md:mt-[30px] md:text-[18px] md:text-gray-700 laptop:mt-[24px] laptop:text-[16px]">
              아르케 로보틱스의 최신 소식을 전해드립니다.
            </p>
          </div>
          <ViewMoreButton variant="solid" className="order-3 mt-[48px] md:mt-[74px] laptop:mt-[56px]" />
        </div>

        {/* 뉴스 리스트 878 폭, 행 높이 90 — 피그마 첫 행(Medium 22/20)을 hover 상태로 적용
            모바일: 제목 아래 날짜, 행 높이 60.4, 오른쪽은 화면 끝까지 */}
        <ul className="order-2 mt-[76px] w-full min-w-0 max-md:pl-0 md:mt-0 xl:mt-[63px] xl:max-w-[878px] laptop:mt-[50px] laptop:max-w-[702px]">
          {NEWS.map((news) => (
            <li key={news.date} className="max-md:-mr-5 xl:pr-[3px]">
              <a
                href="#newsroom"
                className="group flex h-[60.4px] flex-col items-start border-b-[0.4px] border-white/50 pt-[23px] text-white md:h-[90px] md:flex-row md:items-center md:justify-between md:gap-6 md:border-white md:pt-0 laptop:h-[72px]"
              >
                <span className="w-full min-w-0 truncate text-[14px] font-normal transition-all group-hover:font-medium max-md:pr-5 md:w-auto md:text-[20px] md:group-hover:text-[22px] laptop:text-[16px] laptop:group-hover:text-[18px]">
                  {news.title}
                </span>
                <span className="mt-[2px] shrink-0 text-[10px] font-normal text-gray-250 transition-all group-hover:font-medium md:mt-0 md:pr-[8px] md:text-[18px] md:text-white md:group-hover:pr-[3px] md:group-hover:text-[20px] laptop:text-[16px] laptop:group-hover:text-[16px]">
                  {news.date}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default NewsroomSection
