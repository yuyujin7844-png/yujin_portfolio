import { asset } from '../../utils/asset'

// tone: dark(메인, 어두운 배경) / light(회사소개, 흰 배경) — 피그마 값 그대로 (모바일은 공통으로 가운데 정렬)
const TONES = {
  dark: {
    line: 'ic/line-footer.svg',
    logo: 'text-white',
    text: 'text-gray-400',
    pt: 'md:pt-[110px] laptop:pt-[66px]',
    infoGap: 'md:mt-[17px]',
    copyGap: 'md:pt-[11px]',
    pb: 'md:pb-[80px] laptop:pb-[48px]',
  },
  light: {
    line: 'ic/line-footer-dark.svg',
    logo: 'text-surface-900',
    text: 'text-surface-900',
    pt: 'md:pt-[120px] laptop:pt-[72px]',
    infoGap: 'md:mt-[15px]',
    copyGap: 'md:pt-[2px]',
    pb: 'md:pb-[50px] laptop:pb-[40px]',
  },
}

function Footer({ tone = 'dark' }) {
  const t = TONES[tone]

  return (
    <footer className={`pb-[29px] ${t.pb}`}>
      <img src={asset(t.line)} alt="" width="1920" height="0.6" className="block h-[0.6px] w-full" />

      <div className={`container-content pt-[18px] text-center md:text-left ${t.pt}`}>
        <p className={`font-unbounded text-[16px] font-medium md:text-[30px] laptop:text-[24px] ${t.logo}`}>ARKHE</p>
        <div className={`mt-[9px] space-y-[5px] text-[10px] md:space-y-[6px] md:text-[14px] ${t.infoGap} ${t.text}`}>
          <p>(주)아르케 로보틱스 | 대표이사 OOO | 사업자등록번호 000-00-00000</p>
          <p className="max-md:tracking-[-0.01em]">
            서울특별시 OO구 OO로 00 | T. 02-000-0000 |{' '}
            <a href="mailto:contact@arkherobotics.com" className="underline">
              contact@arkherobotics.com
            </a>
          </p>
          <p className={`pt-[27px] font-medium ${t.copyGap}`}>© 2026 ARKHE Robotics. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
