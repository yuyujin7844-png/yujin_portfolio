import { Box, ButtonBase, Typography } from '@mui/material';
import { COLORS, FONT_EN, FONT_KO } from '../../theme.js';
import { RESERVATION_CONCEPTS } from '../../data/reservation.js';
import { asset } from '../../utils/asset.js';
import CroppedImage from '../ui/CroppedImage.jsx';
import SectionHeading from './SectionHeading.jsx';

const pct = (v, base) => `${(v / base) * 100}%`;

// 컨셉 카드 — 웹 459×358(사진 459×267) / 모바일 320×210(사진 320×150)
// 여러 개 선택 가능. 선택: 그림자 + 진한 글자 / 기본: 연한 테두리 + 회색 글자(모바일은 진한 글자)
function ConceptOption({ concept, selected, onToggle }) {
  const { img } = concept;
  const mobile = concept.imgMobile ?? { left: img.left * (320 / 459), top: img.top * 0.45, width: img.width * (320 / 459) };

  return (
    <ButtonBase
      onClick={onToggle}
      aria-pressed={selected}
      sx={{
        display: 'block',
        width: '100%',
        textAlign: 'left',
        bgcolor: '#FFFFFF',
        border: `1px solid ${selected ? 'transparent' : COLORS.cardLine}`,
        boxShadow: selected ? `0 0 6px ${COLORS.cardShadow}` : 'none',
        transition: 'box-shadow .25s, border-color .25s, transform .25s',
        '&:hover': { transform: 'translateY(-4px)' },
        '&:hover img': { transform: 'scale(1.04)' },
        '&.Mui-focusVisible': { outline: `2px solid ${COLORS.sky}`, outlineOffset: 2 },
      }}
    >
      <CroppedImage
        src={asset(concept.image)}
        alt={`${concept.title} 컨셉`}
        crop={concept.img}
        frameW={459}
        frameH={267}
        sx={{
          aspectRatio: { xs: '320 / 150', tablet: '459 / 267' },
          '& img': {
            transition: 'transform .5s ease',
            left: { xs: pct(mobile.left, 320), tablet: pct(img.left, 459) },
            top: { xs: pct(mobile.top, 150), tablet: pct(img.top, 267) },
            width: { xs: pct(mobile.width, 320), tablet: pct(img.width, 459) },
            // 모바일은 사진 영역이 더 납작해서 이미지 높이는 원본 비율로
            height: { xs: 'auto', tablet: pct(img.height, 267) },
          },
        }}
      />
      <Box
        sx={{
          height: { xs: 59, tablet: 76, web: 90 },
          pt: { xs: '14px', tablet: '15px', web: '20px' },
          px: { xs: '9px', tablet: '13px', web: '15px' },
        }}
      >
        <Typography
          sx={{
            fontFamily: FONT_EN,
            fontSize: { xs: 12, tablet: 14, web: 16 },
            lineHeight: { xs: '15px', tablet: '18px', web: '19px' },
            color: { xs: COLORS.ink, tablet: selected ? COLORS.ink : COLORS.unselected },
          }}
        >
          concept {concept.no}
        </Typography>
        <Typography
          sx={{
            mt: { xs: '2px', tablet: 0 },
            fontFamily: FONT_KO,
            fontWeight: { xs: 400, tablet: 500 },
            fontSize: { xs: 16, tablet: 18, web: 20 },
            lineHeight: { xs: '22px', tablet: '26px', web: '29px' },
            color: { xs: COLORS.ink, tablet: selected ? COLORS.deep : COLORS.unselected },
          }}
        >
          {concept.title}
        </Typography>
      </Box>
    </ButtonBase>
  );
}

export default function ConceptStep({ value, onToggle }) {
  return (
    <Box>
      <SectionHeading>컨셉 선택</SectionHeading>
      <Box
        sx={{
          mt: { xs: '39px', tablet: '56px', web: '88px' },
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            tablet: 'repeat(auto-fill, minmax(250px, 1fr))',
            laptop: 'repeat(3, 1fr)',
          },
          columnGap: { xs: '12px', tablet: '25px', web: '31px' },
          rowGap: { xs: '12px', tablet: '32px', web: '45px' },
        }}
      >
        {RESERVATION_CONCEPTS.map((c) => (
          <ConceptOption key={c.no} concept={c} selected={value.includes(c.no)} onToggle={() => onToggle(c.no)} />
        ))}
      </Box>
    </Box>
  );
}
