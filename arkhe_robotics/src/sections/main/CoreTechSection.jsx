import ViewMoreButton from '../../components/common/ViewMoreButton'
import SectionTitle from '../../components/common/SectionTitle'
import CycleDiagram from './CycleDiagram'

// 노트북: 제목과 원 전체(570)가 헤더 아래 한 화면(720 - 76)에 들어오도록 위 여백을 줄이고, 줄인 만큼 Business 아래 여백에 더했다
// 웹: 왼쪽 텍스트·버튼 + 오른쪽 다이어그램 / 모바일·태블릿: 텍스트 → 다이어그램 → 버튼
function CoreTechSection() {
  return (
    <section id="technology" className="overflow-hidden bg-section-tech pb-[80px] pt-[161px] md:pb-[255px] md:pt-[369px] laptop:pb-[153px] laptop:pt-[40px]">
      <div className="container-content flex flex-col items-center xl:grid xl:grid-cols-[506px_auto] xl:grid-rows-[auto_1fr] xl:items-start xl:justify-items-start laptop:grid-cols-[1fr_auto]">
        <div className="text-center xl:pt-[251px] laptop:pt-[150px] xl:text-left">
          <SectionTitle
            align="left"
            title="Core Technology"
            subtitle="보고, 생각하고, 움직이고, 배웁니다"
            subtitleWeight="font-medium"
          />
          <p className="mt-[20px] text-[14px] leading-[1.5] text-gray-450 md:mt-[40px] md:text-[18px] xl:mt-[68px] laptop:mt-[40px] laptop:text-[16px]">
            AI 플랫폼 NOUS를 중심으로, 아르케의 모든
            <br />
            로봇은 현장을 이해하고 스스로 더 나아집니다.
          </p>
        </div>

        {/* 화면 폭에 맞춰 비율을 유지한 채 확대·축소 (zoom은 레이아웃 크기까지 함께 줄어든다) */}
        <div className="mt-[42px] md:mt-16 xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:mt-0">
          <CycleDiagram variant="mobile" className="max-[359px]:[zoom:0.87] min-[480px]:[zoom:1.4] md:hidden" />
          <CycleDiagram className="hidden md:block md:[zoom:0.8] min-[1601px]:[zoom:1] laptop:hidden" />
          <CycleDiagram variant="laptop" className="hidden laptop:block" />
        </div>

        <ViewMoreButton variant="outline" className="mt-[73px] xl:col-start-1 xl:row-start-2 xl:mt-[127px] laptop:mt-[72px]" />
      </div>
    </section>
  )
}

export default CoreTechSection
