import { Box, Button, Typography } from '@mui/material';
import Container from '../components/ui/Container.jsx';
import { COLORS, PAGE_PX } from '../theme.js';
import { asset } from '../utils/asset.js';

const BUTTON_WIDTH = { xs: 209.66, md: 240, lg: 260, xl: 364 };

// 노트북: 화면 높이에 맞추되 웹의 80%(823px)까지. 좁은 노트북에서는 제품이 커져 문구를 덮지 않게 폭으로도 제한
const LAPTOP_HEIGHT = 'clamp(700px, 100vh, min(823px, 73vw))';
const IMAGE_RATIO = 1.7915; // hero.webp 2560 × 1429

// 히어로 — 웹 1920 × 1029 / 모바일 360 × 635 (텍스트·버튼 가운데 정렬)
export default function HeroSection() {
  return (
    <Box
      component="section"
      id="top"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        height: { xs: 635, md: 820, lg: LAPTOP_HEIGHT, xl: 1029 },
        bgcolor: '#BFBEB8',
      }}
    >
      <Box
        component="img"
        src={asset('img/hero.webp')}
        alt="티트리 가지와 LEUCOS 수딩 라인 토너, 세럼, 크림"
        fetchPriority="high"
        sx={(theme) => ({
          position: 'absolute',
          maxWidth: 'none',
          objectFit: 'cover',
          // 모바일: 피그마 배치 (1158 × 646, 위로 11px). 넓은 화면에서도 오른쪽이 비지 않게 max로 제한
          top: { xs: -11, md: 0 },
          left: { xs: 'max(calc(50% - 886px), calc(100% - 1158px))', md: 0 },
          width: { xs: 1158, md: '100%' },
          height: { xs: 646, md: '100%' },
          // 태블릿: 꽉 채우고 제품 쪽(오른쪽)을 보여준다
          objectPosition: { md: '90% 50%' },
          // 노트북: 히어로를 채우는 가장 작은 크기로 줄이고, 크림 병(이미지의 93.2% 지점)이 화면 오른쪽 끝에서 5% 안쪽에 오도록 배치
          [theme.breakpoints.only('lg')]: {
            top: '50%',
            left: 'auto',
            right: '5%',
            width: `max(102%, calc(${LAPTOP_HEIGHT} * ${IMAGE_RATIO}))`,
            height: 'auto',
            transform: 'translate(6.8%, -50%)',
          },
          // 데스크톱: 피그마 배치 그대로 (높이 1228 = 히어로의 119.36%, 위로 99px, 오른쪽 끝 기준)
          // 높이 기준으로 맞춰야 1920보다 좁은 화면에서도 히어로를 꽉 채운다
          [theme.breakpoints.up('xl')]: {
            top: '-9.62%',
            left: 'auto',
            right: '-1.4%',
            width: 'auto',
            height: '119.36%',
          },
        })}
      />
      {/* 모바일(시안): 가운데가 밝은 베일 / 태블릿: 왼쪽 텍스트 가독성용 그라데이션 */}
      <Box
        sx={{
          display: { lg: 'none' },
          position: 'absolute',
          inset: 0,
          background: {
            xs: `linear-gradient(180deg, rgba(189,189,180,0) 69px, ${COLORS.heroVeil} 362px, rgba(189,189,180,0) 655px)`,
            md: 'linear-gradient(90deg, rgba(242,244,241,.8) 0%, rgba(242,244,241,.5) 45%, rgba(242,244,241,0) 70%)',
          },
        }}
      />

      <Container sx={{ height: '100%' }}>
        <Box
          sx={{
            position: 'absolute',
            // Container의 좌우 패딩(PAGE_PX)만큼 들여서 콘텐츠 시작선(1920 기준 240px)에 맞춤
            left: PAGE_PX,
            right: PAGE_PX,
            top: { xs: 312, md: 260, lg: '34%', xl: 383 },
            textAlign: { xs: 'center', md: 'left' },
          }}
        >
          <Box>
            <Typography
              component="h1"
              sx={{ fontWeight: 500, fontSize: { xs: 'min(26px, 7.2vw)', md: 38, lg: 40, xl: 48 }, color: COLORS.ink, lineHeight: 'normal' }}
            >
              A quiet day for your skin.
            </Typography>
            <Typography
              sx={{
                mt: { xs: '12px', lg: '22px', xl: '27px' },
                // 모바일은 좌우 여백(20px)보다 넓은 한 줄 문구
                mx: { xs: '-20px', md: 0 },
                fontWeight: 300,
                fontSize: { xs: 'min(18px, 5vw)', md: 20, lg: 18, xl: 24 },
                color: COLORS.text,
                lineHeight: { xs: 'normal', md: 1.5 },
              }}
            >
              호주 티트리 잎 오일로 완성한 세 단계 진정 루틴
            </Typography>
          </Box>

          {/* 버튼 중앙 위 세로 그라데이션 라인 (110px) */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, justifyContent: 'center', width: BUTTON_WIDTH, mt: { md: '38px', lg: '30px', xl: '38px' }, mb: { md: '55px', lg: '44px', xl: '55px' } }}>
            <Box sx={{ position: 'relative', width: '1px', height: { md: 110, lg: 88, xl: 110 } }}>
              {/* 피그마의 가로 라인(110 × 1)을 90° 회전 */}
              <Box
                component="img"
                src={asset('ic/line46.svg')}
                alt=""
                width={110}
                height={1}
                sx={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  maxWidth: 'none',
                  transform: 'translate(-50%, -50%) rotate(90deg)',
                  // 노트북: 길이 110 → 88
                  width: { lg: 88, xl: 'auto' },
                }}
              />
            </Box>
          </Box>

          <Button
            href="#line"
            sx={{
              // 모바일 버튼 위치: 히어로 위에서 534px
              position: { xs: 'absolute', md: 'static' },
              top: 222,
              left: { xs: '50%', md: 'auto' },
              transform: { xs: 'translateX(-50%)', md: 'none' },
              width: BUTTON_WIDTH,
              height: { xs: 39.74, md: 54, xl: 69 },
              p: 0,
              bgcolor: COLORS.black,
              color: COLORS.cream,
              fontSize: { xs: 15, md: 18, xl: 26 },
              fontWeight: 500,
              borderRadius: 0,
              transition: 'background-color .25s, color .25s',
              '&:hover': { bgcolor: COLORS.green, color: COLORS.white },
            }}
          >
            SHOP THE LINE
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
