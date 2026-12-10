import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Outlet } from 'react-router';

import brandMark from '@/assets/brand/favicon-primary.svg';
import { layout } from '@/shared/theme/tokens';

export function PublicLayout() {
  return (
    <Box sx={{ minHeight: '100dvh', bgcolor: 'background.default' }}>
      <Box
        component="header"
        sx={{ bgcolor: 'background.paper', borderBottom: 1, borderColor: 'action.selected' }}
      >
        <Container maxWidth="lg" disableGutters sx={{ px: layout.gutter }}>
          <Stack
            direction="row"
            spacing={1.25}
            sx={{ alignItems: 'center', minHeight: layout.headerHeight }}
          >
            <Box
              component="img"
              src={brandMark}
              alt=""
              width={layout.brandMarkSize}
              height={layout.brandMarkSize}
            />
            <Typography variant="subtitle1" component="span" sx={{ fontWeight: 700 }}>
              ReLead
            </Typography>
          </Stack>
        </Container>
      </Box>
      <Container
        component="main"
        maxWidth="lg"
        disableGutters
        sx={{ px: layout.gutter, py: { xs: 4, sm: 7, lg: 10 }, overflowWrap: 'anywhere' }}
      >
        <Outlet />
      </Container>
    </Box>
  );
}
