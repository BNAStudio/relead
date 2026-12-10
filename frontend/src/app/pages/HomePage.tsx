import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

import brandMark from '@/assets/brand/favicon-teal.svg';
import { layout } from '@/shared/theme/tokens';

export function HomePage() {
  return (
    <Paper
      component="section"
      aria-labelledby="welcome-title"
      elevation={0}
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 3fr) minmax(0, 2fr)' },
        border: 1,
        borderColor: 'action.selected',
        borderRadius: 3,
        boxShadow: 2,
        overflow: 'hidden',
      }}
    >
      <title>Welcome to ReLead</title>
      <Box sx={{ alignSelf: 'center', p: { xs: 4, sm: 6, lg: 8 } }}>
        <Typography
          id="welcome-title"
          variant="h1"
          sx={{ fontSize: { xs: '2.25rem', sm: '3rem', lg: '3.75rem' }, letterSpacing: '-0.04em' }}
        >
          Welcome to ReLead
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 2, maxWidth: '38ch' }}>
          Sales intelligence and automation for sales teams. The workspace is unavailable from this
          public page.
        </Typography>
      </Box>
      <Box
        aria-hidden="true"
        sx={{
          display: 'grid',
          placeItems: 'center',
          gridRow: { xs: 1, md: 'auto' },
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          p: { xs: 4, sm: 5, lg: 8 },
          backgroundImage:
            'radial-gradient(circle at center, transparent 15%, var(--mui-palette-primary-main) 100%), radial-gradient(circle, color-mix(in srgb, currentColor 24%, transparent) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 20px 20px',
        }}
      >
        <Box
          component="img"
          src={brandMark}
          alt=""
          sx={{ width: layout.welcomeMarkSize, maxWidth: '100%', height: 'auto', display: 'block' }}
        />
      </Box>
    </Paper>
  );
}
