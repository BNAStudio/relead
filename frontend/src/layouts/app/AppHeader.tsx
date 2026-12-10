import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import MenuIcon from '@mui/icons-material/Menu';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { useMatches } from 'react-router';

import { isDevelopment } from '@/config/env';
import { workspaceColors, workspaceLayout } from '@/shared/theme/tokens';

interface AppHeaderProps {
  mobile: boolean;
  navigationExpanded: boolean;
  navigationControls: string | undefined;
  onToggleNavigation: () => void;
}

export function AppHeader({
  mobile,
  navigationExpanded,
  navigationControls,
  onToggleNavigation,
}: AppHeaderProps) {
  const breadcrumbs = useMatches().flatMap(({ id, handle }) => {
    if (typeof handle !== 'object' || handle === null || !('title' in handle)) return [];
    return typeof handle.title === 'string' && handle.title ? [{ id, title: handle.title }] : [];
  });
  const visibleBreadcrumbs = mobile ? breadcrumbs.slice(-1) : breadcrumbs;
  const toggleLabel = mobile
    ? 'Open navigation'
    : navigationExpanded
      ? 'Collapse sidebar'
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
        aria-controls={navigationControls}
        onClick={onToggleNavigation}
        sx={{ color: 'text.secondary', ml: -0.5, flexShrink: 0 }}
      >
        {navigationExpanded && !mobile ? <MenuOpenIcon /> : <MenuIcon />}
      </IconButton>
      <Breadcrumbs
        aria-label="Breadcrumb"
        separator={<ChevronRightIcon sx={{ fontSize: 16 }} />}
        maxItems={3}
        sx={{
          flex: 1,
          minWidth: 0,
          '& .MuiBreadcrumbs-ol': { flexWrap: 'nowrap' },
          '& .MuiBreadcrumbs-li': { minWidth: 0 },
        }}
      >
        {visibleBreadcrumbs.map(({ id, title }, index) => {
          const current = index === visibleBreadcrumbs.length - 1;

          return (
            <Typography
              key={id}
              variant="body2"
              noWrap
              aria-current={current ? 'page' : undefined}
              sx={{
                fontWeight: current ? 600 : 400,
                color: current ? 'text.primary' : 'text.secondary',
              }}
            >
              {title}
            </Typography>
          );
        })}
      </Breadcrumbs>
      {isDevelopment && (
        <Chip
          label="Development"
          size="small"
          sx={{
            flexShrink: 0,
            bgcolor: workspaceColors.accentTint,
            color: 'text.primary',
            fontWeight: 600,
          }}
        />
      )}
    </Box>
  );
}
