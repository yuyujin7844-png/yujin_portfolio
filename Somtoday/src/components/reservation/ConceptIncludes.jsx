import { Box } from '@mui/material';
import { CONCEPT_INCLUDES } from '../../data/reservation.js';

// 컨셉 1개에 포함된 구성 (촬영 1시간, 의상 1벌 …)
export default function ConceptIncludes({ sx }) {
  return (
    <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', ...sx }}>
      {CONCEPT_INCLUDES.map(([label, value]) => (
        <li key={label}>
          {label}{' '}
          <Box component="span" sx={{ fontWeight: 500 }}>
            {value}
          </Box>
        </li>
      ))}
    </Box>
  );
}
