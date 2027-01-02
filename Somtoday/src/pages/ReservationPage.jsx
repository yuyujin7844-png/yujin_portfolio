import { useEffect, useMemo, useRef, useState } from 'react';
import { Box, Typography } from '@mui/material';
import Header from '../components/layout/Header.jsx';
import MobileHeader from '../components/layout/MobileHeader.jsx';
import Footer from '../components/layout/Footer.jsx';
import FloatingMenu from '../components/layout/FloatingMenu.jsx';
import Container from '../components/ui/Container.jsx';
import ActionButton from '../components/reservation/ActionButton.jsx';
import StepIndicator from '../components/reservation/StepIndicator.jsx';
import ConceptStep from '../components/reservation/ConceptStep.jsx';
import SelectedConceptSheet from '../components/reservation/SelectedConceptSheet.jsx';
import SelectedConceptTray from '../components/reservation/SelectedConceptTray.jsx';
import OptionStep from '../components/reservation/OptionStep.jsx';
import SummaryStep from '../components/reservation/SummaryStep.jsx';
import DateTimeStep from '../components/reservation/DateTimeStep.jsx';
import CompleteStep from '../components/reservation/CompleteStep.jsx';
import { BOOKING_MONTHS, QTY_OPTIONS, RESERVATION_CONCEPTS } from '../data/reservation.js';
import { COLORS, FONT_KO, MAIN_CONTAINER_SX } from '../theme.js';
import { asset, pageUrl } from '../utils/asset.js';
import { toKey } from '../utils/calendar.js';
import { getTotal } from '../utils/price.js';

const PHONE_RE = /^01[016789]-?\d{3,4}-?\d{4}$/;

// 메인 페이지 컨셉 카드에서 넘어오면 ?concept=03 처럼 선택된 컨셉을 받는다 (없으면 첫 번째 컨셉)
function getInitialConcepts() {
  const no = new URLSearchParams(window.location.search).get('concept');
  return RESERVATION_CONCEPTS.some((c) => c.no === no) ? [no] : [RESERVATION_CONCEPTS[0].no];
}

const NEXT_LABELS = ['선 택 완 료', '선 택 완 료', '확 인', '예 약 하 기'];

const createInitialForm = () => ({
  concepts: getInitialConcepts(),
  extraConcept: '',
  qty: Object.fromEntries(Object.keys(QTY_OPTIONS).map((key) => [key, 0])),
  date: '',
  time: '',
  name: '',
  phone: '',
  request: '',
});

// 서브 히어로 — 비눗방울 아기 이미지, 시안 크롭 비율 유지
// 웹 1920×771 / 모바일 360×348 (이미지를 오른쪽에 붙이고 가운데에 '예약하기' 제목)
function SubHero() {
  return (
    <Box
      component="section"
      id="top"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        height: { xs: 'clamp(348px, 52vw, 400px)', tablet: 'calc(100vw * 771 / 1920)' },
      }}
    >
      <Box
        component="img"
        src={asset('img/sub-hero.webp')}
        alt="정원에서 비눗방울을 부는 아이"
        fetchPriority="high"
        sx={{
          position: 'absolute',
          left: { xs: 'auto', tablet: '-6.619%' },
          right: { xs: 0, tablet: 'auto' },
          top: { xs: 0, tablet: '-21.293%' },
          width: { xs: 'max(574px, 100%)', tablet: '111.015%' },
          height: { xs: 'auto', tablet: '185.473%' },
          maxWidth: 'none',
          objectFit: 'cover',
        }}
      />
      <Typography
        component="h1"
        sx={{
          display: { xs: 'block', tablet: 'none' },
          position: 'absolute',
          left: 0,
          right: 0,
          top: 178,
          textAlign: 'center',
          fontFamily: FONT_KO,
          fontWeight: 500,
          fontSize: 24,
          lineHeight: '35px',
          color: '#FFFFFF',
        }}
      >
        예약하기
      </Typography>
    </Box>
  );
}

export default function ReservationPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(createInitialForm);
  const [showErrors, setShowErrors] = useState(false);
  const [reservationNo, setReservationNo] = useState('');
  const stepTopRef = useRef(null);
  const prevStep = useRef(step);

  // 오늘(자정 기준)과 예약 가능 마지막 날
  const { today, maxDate } = useMemo(() => {
    const now = new Date();
    const t = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return { today: t, maxDate: new Date(t.getFullYear(), t.getMonth() + BOOKING_MONTHS, 0) };
  }, []);

  const total = getTotal(form);
  const phoneValid = PHONE_RE.test(form.phone.trim());
  const dateTimeValid = Boolean(form.date && form.time && form.name.trim() && phoneValid);

  const update = (patch) =>
    setForm((prev) => {
      const next = { ...prev, ...patch };
      // Step 1에서 고른 컨셉과 겹치면 추가 컨셉은 해제
      if (next.concepts.includes(next.extraConcept)) next.extraConcept = '';
      return next;
    });

  const toggleConcept = (no) =>
    update({
      concepts: form.concepts.includes(no) ? form.concepts.filter((v) => v !== no) : [...form.concepts, no],
    });

  // 단계가 바뀌면 '예약하기' 제목 위치로 스크롤
  useEffect(() => {
    if (prevStep.current === step) return; // 처음 열었을 때는 스크롤하지 않음
    prevStep.current = step;
    stepTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [step]);

  const goNext = () => {
    if (step === 3) {
      if (!dateTimeValid) {
        setShowErrors(true);
        return;
      }
      const pad = Math.floor(1000 + Math.random() * 9000);
      setReservationNo(`ST-${toKey(today).replaceAll('-', '')}-${pad}`);
    }
    setStep((s) => s + 1);
  };
  const goPrev = () => setStep((s) => s - 1);
  const restart = () => {
    setForm(createInitialForm());
    setShowErrors(false);
    setStep(0);
  };


  const isConceptStep = step === 0;
  // 선택 내역 영역(웹)·시트(모바일)가 함께 쓰는 값
  const selection = { value: form.concepts, total, onRemove: toggleConcept, onNext: goNext, nextLabel: NEXT_LABELS[0] };

  return (
    <Box sx={{ position: 'relative', overflowX: 'hidden' }}>
      <Header variant="sub" active="reservation" />
      <MobileHeader />
      <Box component="main">
        <SubHero />

        <Container
          sx={{
            ...MAIN_CONTAINER_SX,
            px: { ...MAIN_CONTAINER_SX.px, xs: '20px' },
            pt: { xs: '38px', tablet: '100px', web: '150px' },
            // Step 1: 웹은 선택 영역이 푸터와 맞닿고, 모바일은 고정 시트(307px) 높이만큼 비워 둠
            pb: isConceptStep ? { xs: '331px', tablet: 0 } : { xs: '80px', tablet: '200px', web: '306px' },
          }}
        >
          <Box ref={stepTopRef} sx={{ scrollMarginTop: { xs: '76px', tablet: '40px' } }}>
            <Typography
              component="h2"
              sx={{
                display: { xs: 'none', tablet: 'block' },
                mb: { tablet: '32px', web: '44px' },
                fontFamily: FONT_KO,
                fontWeight: 500,
                fontSize: { tablet: 32, web: 40 },
                lineHeight: { tablet: '46px', web: '58px' },
                color: '#000',
              }}
            >
              예약하기
            </Typography>
            <StepIndicator current={step} />
          </Box>

          <Box sx={{ mt: { xs: '39px', tablet: '100px', web: '169px' } }}>
            {isConceptStep && <ConceptStep value={form.concepts} onToggle={toggleConcept} />}
            {step === 1 && <OptionStep form={form} onChange={update} total={total} />}
            {step === 2 && <SummaryStep form={form} total={total} />}
            {step === 3 && (
              <DateTimeStep
                form={form}
                onChange={update}
                today={today}
                maxDate={maxDate}
                showErrors={showErrors}
                phoneValid={phoneValid}
              />
            )}
            {step === 4 && <CompleteStep form={form} total={total} reservationNo={reservationNo} />}
          </Box>

          {isConceptStep ? (
            <>
              <SelectedConceptTray {...selection} />
              <SelectedConceptSheet {...selection} />
            </>
          ) : (
            <Box
              sx={{
                mt: { xs: '48px', tablet: '100px', web: '151px' },
                display: 'flex',
                flexDirection: { xs: 'column-reverse', sm: 'row' },
                justifyContent: 'center',
                gap: { xs: '10px', tablet: '20px' },
              }}
            >
              {step < 4 ? (
                <>
                  <ActionButton variant="outlined" onClick={goPrev}>
                    이 전
                  </ActionButton>
                  <ActionButton onClick={goNext}>{NEXT_LABELS[step]}</ActionButton>
                </>
              ) : (
                <>
                  <ActionButton variant="outlined" onClick={restart}>
                    새 예약하기
                  </ActionButton>
                  <ActionButton href={pageUrl()}>메인으로</ActionButton>
                </>
              )}
            </Box>
          )}
          {step === 3 && showErrors && !dateTimeValid && (
            <Typography role="alert" sx={{ mt: 2, textAlign: 'center', fontFamily: FONT_KO, color: COLORS.holiday }}>
              날짜, 시간, 예약자 정보를 모두 입력해 주세요.
            </Typography>
          )}
        </Container>
      </Box>
      {/* 모바일 시안에는 푸터가 없음 (하단은 선택 내역 시트) */}
      <Box sx={{ display: { xs: 'none', tablet: 'block' } }}>
        <Footer />
      </Box>
      <FloatingMenu />
    </Box>
  );
}
