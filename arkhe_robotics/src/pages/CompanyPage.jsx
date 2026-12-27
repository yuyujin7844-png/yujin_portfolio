import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import FloatingMenu from '../components/layout/FloatingMenu'
import useScrollToHash from '../hooks/useScrollToHash'
import CompanyHero from '../sections/company/CompanyHero'
import WhyArkheSection from '../sections/company/WhyArkheSection'
import CoreValuesSection from '../sections/company/CoreValuesSection'
import HistorySection from '../sections/company/HistorySection'

function CompanyPage() {
  useScrollToHash()

  return (
    // laptop-scaled: 노트북 구간(1025~1600px) 축소 스타일 적용
    <div className="laptop-scaled">
      <Header active="Company" showBack />

      <main>
        <CompanyHero />
        <WhyArkheSection />

        {/* 피그마 하단 그라데이션 (#1D1D20 → #54565D → #FFFFFF, 모바일은 중간에 #B1B2B5) */}
        <div className="bg-section-company-mobile md:bg-section-company">
          <CoreValuesSection />
          <HistorySection />
          <Footer tone="light" />
        </div>
      </main>

      <FloatingMenu />
    </div>
  )
}

export default CompanyPage
