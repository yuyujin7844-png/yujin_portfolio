import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import EventCard from '../components/ui/EventCard.jsx';
import { COLORS, PAGE_PX } from '../theme.js';
import { EVENTS } from '../data/home.js';

export default function EventSection() {
  return (
    <Box component="section" aria-labelledby="event-title" sx={{ pt: '86px', pb: '147px', px: PAGE_PX }}>
      <Typography id="event-title" component="h2" sx={{ fontSize: 16, fontWeight: 700, lineHeight: '19px', color: COLORS.brown }}>
        EVENT
      </Typography>
      <Box sx={{ mt: '18px', display: 'grid', rowGap: '19px' }}>
        {EVENTS.map(({ id, ...event }) => (
          <EventCard key={id} {...event} />
        ))}
      </Box>
    </Box>
  );
}
