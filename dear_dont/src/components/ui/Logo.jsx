import Box from '@mui/material/Box';
import InsetIcon from './InsetIcon.jsx';

const PARTS = [
  { src: 'ic/logo-dear.svg', inset: '0 7.73% 48.38% 36.8%' },
  { src: 'ic/logo-donut.svg', inset: '27.43% 0 0 0' },
];

export default function Logo({ width, height }) {
  return (
    <Box role="img" aria-label="Dear Donut">
      <InsetIcon width={width} height={height} parts={PARTS} />
    </Box>
  );
}
