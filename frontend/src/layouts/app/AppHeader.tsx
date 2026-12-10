import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import MenuIcon from '@mui/icons-material/Menu';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { useMatches } from 'react-router';

import type { WorkspaceRouteMetadata } from '@/config/navigation';
import { workspaceColors, workspaceLayout } from '@/shared/theme/tokens';

interface AppHeaderProps {
  mobile: boolean;
  navigationExpanded: boolean;
  onToggleNavigation: () => void;
}

export function AppHeader({ mobile, navigationExpanded, onToggleNavigation }: AppHeaderProps) {
  const breadcrumbs = useMatches().flatMap(({ id, handle }) => {
    const label = (handle as WorkspaceRouteMetadata | undefined)?.breadcrumb;
    return label ? [{ id, label }] : [];
  });
  const toggleLabel = navigationExpanded
    ? mobile
      ? 'Close navigation'
      : 'Collapse sidebar'
    : mobile
      ? 'Open navigation'
      : 'Expand sidebar';

  return (
    <Box
      component="header"
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: { xs: 1, sm: 2 },
        px: workspaceLayout.gutter,
        bgcolor: 'background.paper',
        borderBottom: 1,
        borderColor: workspaceColors.border,
        minWidth: 0,
      }}
    >
      <IconButton
        aria-label={toggleLabel}
        aria-expanded={navigationExpanded}
        aria-haspopup={mobile ? 'dialog' : undefined}
        aria-controls={mobile && !navigationExpanded ? undefined : 'workspace-navigation'}
        onClick={onToggleNavigation}
        sx={{ color: 'text.secondary', ml: -0.5 }}
      >
        {navigationExpanded && !mobile ? <MenuOpenIcon /> : <MenuIcon />}
      </IconButton>
      <Breadcrumbs
        aria-label="Breadcrumb"
        separator={<ChevronRightIcon sx={{ fontSize: 16 }} />}
        sx={{ minWidth: 0, '& .MuiBreadcrumbs-ol': { flexWrap: 'nowrap' } }}
      >
        {!mobile && (
          <Typography variant="body2" color="text.secondary">
            Workspace
          </Typography>
        )}
        {breadcrumbs.map(({ id, label }, index) => (
          <Typography
            key={id}
            variant="body2"
            aria-current={index === breadcrumbs.length - 1 ? 'page' : undefined}
            sx={{ fontWeight: 600, color: 'text.primary' }}
          >
            {label}
          </Typography>
        ))}
      </Breadcrumbs>
      {import.meta.env.DEV && (
        <Chip
          label="Development"
          size="small"
          sx={{
            ml: 'auto',
            bgcolor: workspaceColors.accentTint,
            color: 'text.primary',
            fontWeight: 600,
          }}
        />
      )}
    </Box>
  );
}
