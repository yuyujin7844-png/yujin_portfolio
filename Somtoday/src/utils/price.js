import { CONCEPT_PRICE, EXTRA_CONCEPT_PRICE, QTY_OPTIONS, RESERVATION_CONCEPTS } from '../data/reservation.js';

export const findConcept = (no) => RESERVATION_CONCEPTS.find((c) => c.no === no);

// 고른 컨셉 이름 나열 (예: 장난감 마을, 아티스트)
export const conceptTitles = (concepts) => concepts.map((no) => findConcept(no)?.title).join(', ');

// 예약 상태 → 금액 내역 [{ label, detail, amount }]
export function getPriceLines({ concepts, extraConcept, qty }) {
  const lines = [
    { label: '컨셉 촬영', detail: conceptTitles(concepts), amount: CONCEPT_PRICE * concepts.length },
  ];
  if (extraConcept) {
    lines.push({ label: '컨셉 추가', detail: findConcept(extraConcept)?.title, amount: EXTRA_CONCEPT_PRICE });
  }
  Object.entries(QTY_OPTIONS).forEach(([key, opt]) => {
    const count = qty[key];
    if (count > 0) {
      lines.push({ label: opt.label, detail: `${count}${opt.suffix}`, amount: opt.unit * count });
    }
  });
  return lines;
}

export const getTotal = (state) => getPriceLines(state).reduce((sum, line) => sum + line.amount, 0);
