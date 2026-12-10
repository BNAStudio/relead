import WorkspacesOutlinedIcon from '@mui/icons-material/WorkspacesOutlined';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import brandMark from '@/assets/brand/favicon-primary.svg';
import { workspaceRouteMetadata } from '@/config/navigation';
import { workspaceColors, workspaceLayout } from '@/shared/theme/tokens';

const panelPadding = { xs: 2.5, sm: 3, lg: 4 };

export function OverviewPage() {
  return (
    <Stack spacing={3}>
      <title>{`${workspaceRouteMetadata.overview.title} | ReLead`}</title>
      <Box>
        <Typography variant="h1" sx={{ fontSize: 28, letterSpacing: '-0.02em' }}>
          {workspaceRouteMetadata.overview.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Your workspace for sales intelligence and automation.
        </Typography>
      </Box>
      <Box
        component="section"
        aria-labelledby="welcome-heading"
        sx={{
          position: 'relative',
          isolation: 'isolate',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          borderRadius: `${workspaceLayout.panelRadius}px`,
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          minHeight: { xs: 152, sm: 168 },
          p: panelPadding,
        }}
      >
        <Box
          component="img"
          src={brandMark}
          alt=""
          sx={{
            position: 'absolute',
            zIndex: -1,
            width: { xs: 176, sm: 240 },
            right: { xs: -60, sm: 0, lg: 24 },
            top: '50%',
            transform: 'translateY(-50%)',
            opacity: 0.12,
            pointerEvents: 'none',
          }}
        />
        <Box sx={{ width: 24, height: 3, bgcolor: 'secondary.main', borderRadius: 1, mb: 1.5 }} />
        <Typography id="welcome-heading" variant="h2" sx={{ fontSize: { xs: 24, sm: 28 } }}>
          Every opportunity counts.
        </Typography>
        <Typography variant="body2" sx={{ mt: 1, color: workspaceColors.sidebarText }}>
          Find the right leads and keep your next steps in view.
        </Typography>
      </Box>
      <Stack
        component="section"
        aria-labelledby="workspace-heading"
        direction="row"
        spacing={2}
        sx={{
          alignItems: 'flex-start',
          p: panelPadding,
          bgcolor: 'background.paper',
          border: 1,
          borderColor: workspaceColors.border,
          borderRadius: `${workspaceLayout.panelRadius}px`,
        }}
      >
        <Box
          sx={{
            display: 'grid',
            placeItems: 'center',
            flexShrink: 0,
            width: 40,
            height: 40,
            borderRadius: 1,
            bgcolor: workspaceColors.accentTint,
            color: 'secondary.dark',
          }}
        >
          <WorkspacesOutlinedIcon fontSize="small" />
        </Box>
        <Box>
          <Typography id="workspace-heading" variant="h2" sx={{ fontSize: 16, fontWeight: 600 }}>
            Workspace features are coming
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75, maxWidth: '60ch' }}>
            Lead management, AI sales tools, tasks, and analytics will appear in the sidebar as each
            module becomes available.
          </Typography>
        </Box>
      </Stack>
    </Stack>
  );
}
