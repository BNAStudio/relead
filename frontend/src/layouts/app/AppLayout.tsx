import { useState } from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Outlet, useLocation } from 'react-router';

import { workspaceLayout } from '@/shared/theme/tokens';

import { AppHeader } from './AppHeader';
import { AppSidebar } from './AppSidebar';

const navigationId = 'workspace-navigation';
const sidebarSurface = { bgcolor: 'primary.main', color: 'primary.contrastText' } as const;

export function AppLayout() {
  const mobile = useMediaQuery((theme) => theme.breakpoints.down(workspaceLayout.tabletBreakpoint));
  const desktop = useMediaQuery((theme) => theme.breakpoints.up(workspaceLayout.desktopBreakpoint));
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const location = useLocation();
  const [sidebarExpanded, setSidebarExpanded] = useState<boolean>();
  const [drawerLocation, setDrawerLocation] = useState<typeof location | null>(null);
  const drawerOpen = mobile && drawerLocation === location;

  if (drawerLocation && !drawerOpen) {
    setDrawerLocation(null);
  }

  const expanded = sidebarExpanded ?? desktop;
  const sidebarWidth = expanded
    ? workspaceLayout.sidebarWidth
    : workspaceLayout.compactSidebarWidth;

  function closeDrawer() {
    setDrawerLocation(null);
  }

  function toggleNavigation() {
    if (mobile) {
      setDrawerLocation(drawerOpen ? null : location);
      return;
    }

    setSidebarExpanded((current) => !(current ?? desktop));
  }

  return (
    <Box
      sx={(theme) => ({
        display: 'grid',
        gridTemplateColumns: mobile ? 'minmax(0, 1fr)' : `${sidebarWidth}px minmax(0, 1fr)`,
        gridTemplateRows: 'minmax(0, 1fr)',
        transition: mobile
          ? 'none'
          : theme.transitions.create('grid-template-columns', {
              duration: theme.transitions.duration.shorter,
            }),
        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
        height: '100vh',
        '@supports (height: 100dvh)': { height: '100dvh' },
        bgcolor: 'background.default',
        overflow: 'hidden',
      })}
    >
      {mobile ? (
        <Drawer
          open={drawerOpen}
          onClose={closeDrawer}
          transitionDuration={reduceMotion ? 0 : undefined}
          slotProps={{
            paper: {
              id: navigationId,
              'aria-label': 'Workspace navigation',
              sx: {
                ...sidebarSurface,
                width: workspaceLayout.sidebarWidth,
                maxWidth: workspaceLayout.drawerMaxWidth,
              },
            },
          }}
        >
          <AppSidebar onClose={closeDrawer} />
        </Drawer>
      ) : (
        <Box
          component="aside"
          id={navigationId}
          sx={{ ...sidebarSurface, minWidth: 0, minHeight: 0, overflow: 'hidden' }}
        >
          <AppSidebar compact={!expanded} />
        </Box>
      )}
      <Box
        sx={{
          display: 'grid',
          gridTemplateRows: `${workspaceLayout.headerHeight}px minmax(0, 1fr)`,
          minWidth: 0,
          minHeight: 0,
        }}
      >
        <AppHeader
          mobile={mobile}
          navigationExpanded={mobile ? drawerOpen : expanded}
          navigationControls={!mobile || drawerOpen ? navigationId : undefined}
          onToggleNavigation={toggleNavigation}
        />
        <Box
          component="main"
          aria-label="Main content"
          tabIndex={0}
          sx={{
            minWidth: 0,
            minHeight: 0,
            overflow: 'auto',
            overflowWrap: 'anywhere',
            p: workspaceLayout.gutter,
            '&:focus-visible': { outlineOffset: -2 },
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
