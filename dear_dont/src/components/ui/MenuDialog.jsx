import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { COLORS, FRAME_MAX, PRATA } from '../../theme.js';
import { NUTRITION } from '../../data/menu.js';
import { asset } from '../../utils/asset.js';

const headingSx = { fontSize: 14, fontWeight: 500, lineHeight: '17px', color: '#000' };
const textSx = { mt: '7px', fontSize: 12, lineHeight: 1.5, color: '#000' };

// 메뉴 상세 모달 — 내용이 화면보다 길면 안쪽만 스크롤되고 닫기 버튼은 제자리에 남는다
export default function MenuDialog({ menu, open, onClose }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="menu-dialog-title"
      slotProps={{
        backdrop: { sx: { bgcolor: COLORS.backdrop } },
        paper: {
          sx: {
            position: 'relative',
            width: `min(calc(100% - 57px), ${FRAME_MAX - 57}px)`,
            m: 0,
            maxHeight: 'calc(100dvh - 48px)',
            borderRadius: '6px',
            bgcolor: COLORS.sheet,
            backgroundImage: 'none',
          },
        },
      }}
    >
      {menu && (
        <Box tabIndex={0} role="group" aria-label={`${menu.name} 상세 정보`} sx={{ overflowY: 'auto', overscrollBehavior: 'contain', pt: '37px', pb: '45px', px: '20px', outline: 'none' }}>
          <Box sx={{ height: 245, display: 'grid', placeItems: 'center', borderRadius: '6px', bgcolor: COLORS.cream }}>
            <Box
              component="img"
              src={asset(menu.img)}
              alt={`${menu.name} 도넛`}
              sx={{ width: 236, maxWidth: '100%', height: 236, objectFit: 'contain', transform: menu.flip ? 'scaleX(-1)' : 'none' }}
            />
          </Box>
          <Box sx={{ mt: '37px', display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', columnGap: '15px' }}>
            <Typography id="menu-dialog-title" component="h2" sx={{ fontSize: 20, fontWeight: 500, lineHeight: '24px', color: '#000' }}>
              {menu.name}
            </Typography>
            <Typography component="span" lang="en" sx={{ fontFamily: PRATA, fontSize: 14, lineHeight: '19px', color: '#000' }}>
              {menu.detailEn ?? menu.en}
            </Typography>
          </Box>
          <Typography sx={{ ...textSx, mt: '12px' }}>{menu.desc}</Typography>
          <Typography component="h3" sx={{ ...headingSx, mt: '24px' }}>
            알레르기 유발요인
          </Typography>
          <Typography sx={textSx}>{menu.allergy}</Typography>
          <Typography component="h3" sx={{ ...headingSx, mt: '16px' }}>
            원산지
          </Typography>
          <Typography sx={textSx}>{menu.origin}</Typography>
          <Typography component="h3" sx={{ ...headingSx, mt: '17px' }}>
            제품 영양 정보
          </Typography>
          <Box component="ul" sx={{ m: 0, mt: '7px', p: 0, listStyle: 'none', display: 'grid', rowGap: '11px' }}>
            {NUTRITION.map((row) => (
              <Typography key={row} component="li" sx={{ fontSize: 12, lineHeight: '14px', color: '#000' }}>
                {row}
              </Typography>
            ))}
          </Box>
        </Box>
      )}
      <IconButton
        onClick={onClose}
        aria-label="닫기"
        sx={{
          position: 'absolute',
          top: 7,
          right: 5,
          width: 34,
          height: 34,
          p: 0,
          // 손가락으로 누르기 쉽게 누르는 영역만 44px로 넓힌다
          '&::after': { content: '""', position: 'absolute', inset: '-5px' },
        }}
      >
        <Box component="img" src={asset('ic/close.svg')} alt="" sx={{ position: 'absolute', top: 0, left: -3, width: 40, height: 40, maxWidth: 'none' }} />
      </IconButton>
    </Dialog>
  );
}
