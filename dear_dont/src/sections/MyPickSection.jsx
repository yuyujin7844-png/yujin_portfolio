import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import InsetIcon from '../components/ui/InsetIcon.jsx';
import PickCard from '../components/ui/PickCard.jsx';
import { COLORS, PAGE_PX } from '../theme.js';
import { MY_PICKS, MY_STATUS, USER_NAME } from '../data/home.js';
import { asset } from '../utils/asset.js';
import useNotice from '../hooks/useNotice.js';

export default function MyPickSection() {
  const notice = useNotice();

  return (
    <Box component="section" aria-label="나의 디어도넛" sx={{ mt: '49px', pt: '31px', bgcolor: COLORS.yellow }}>
      <Box sx={{ mx: PAGE_PX, height: 177, pt: '21px', borderRadius: '6px', bgcolor: COLORS.yellowCard }}>
        <Typography component="h1" sx={{ pl: '10px', fontSize: 18, lineHeight: '22px', color: COLORS.ink }}>
          안녕하세요!{' '}
          <Box component="span" sx={{ fontWeight: 500, color: COLORS.brown }}>
            {USER_NAME} 님
          </Box>{' '}
          <span aria-hidden>❤️</span>
        </Typography>
        <Box sx={{ mt: '18px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
          {MY_STATUS.map(({ label, value, total, isNew, size, center, parts }) => (
            <ButtonBase key={label} onClick={notice} sx={{ position: 'relative', height: 104, borderRadius: '6px' }}>
              <InsetIcon width={size} parts={parts} sx={{ position: 'absolute', top: center - size / 2 }} />
              <Box component="span" sx={{ position: 'absolute', top: 60, fontSize: 14, lineHeight: '17px', color: COLORS.ink, textAlign: 'center' }}>
                <Box component="span" sx={{ position: 'relative', display: 'block' }}>
                  {label}
                  {isNew && <Box component="img" src={asset('ic/dot.svg')} alt="새 소식" sx={{ position: 'absolute', top: 0, left: 'calc(100% + 1px)', width: 6, height: 6 }} />}
                </Box>
                <Box component="b" sx={{ color: COLORS.brown }}>
                  {value}
                </Box>
                {total && ` / ${total}`}
              </Box>
            </ButtonBase>
          ))}
        </Box>
      </Box>

      <Typography component="h2" sx={{ mt: '32px', pl: '30px', fontSize: 14, fontWeight: 500, lineHeight: '17px', color: '#000' }}>
        MY PICK!
      </Typography>
      <Box
        sx={{
          display: 'flex',
          gap: '9.5px',
          pt: '19px',
          pb: '39px',
          px: PAGE_PX,
          overflowX: 'auto',
          scrollSnapType: 'x proximity',
          scrollPaddingInline: PAGE_PX,
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        }}
      >
        {MY_PICKS.map((pick) => (
          <PickCard key={pick.id} {...pick} />
        ))}
      </Box>
    </Box>
  );
}
