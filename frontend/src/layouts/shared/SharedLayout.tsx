import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Outlet } from 'react-router';

import brandMark from '@/assets/brand/favicon-primary.svg';
import { layout } from '@/shared/theme/tokens';

export function SharedLayout() {
  return (
    <Box
      sx={{
        minHeight: '100dvh',
        bgcolor: 'background.default',
        borderTop: 4,
        borderColor: 'secondary.main',
      }}
    >
      <Container maxWidth="md" disableGutters sx={{ px: layout.gutter }}>
        <Stack
          component="header"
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
        <Paper
          component="main"
          elevation={0}
          sx={{
            mb: layout.gutter,
            p: layout.gutter,
            border: 1,
            borderColor: 'action.selected',
            borderRadius: 2,
            overflowWrap: 'anywhere',
          }}
        >
          <Outlet />
        </Paper>
      </Container>
    </Box>
  );
}
