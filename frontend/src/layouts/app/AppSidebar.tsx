import AnalyticsOutlinedIcon from '@mui/icons-material/AnalyticsOutlined';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import CloseIcon from '@mui/icons-material/Close';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { NavLink } from 'react-router';

import brandMark from '@/assets/brand/favicon-teal.svg';
import { navigation, type WorkspaceModule } from '@/config/navigation';
import { layout, workspaceColors, workspaceLayout } from '@/shared/theme/tokens';

const icons = {
  overview: DashboardOutlinedIcon,
  playground: AutoAwesomeOutlinedIcon,
  leads: GroupOutlinedIcon,
  agent: SmartToyOutlinedIcon,
  tasks: AssignmentOutlinedIcon,
  analytics: AnalyticsOutlinedIcon,
  settings: SettingsOutlinedIcon,
} satisfies Record<WorkspaceModule, typeof DashboardOutlinedIcon>;

export function AppSidebar({
  compact = false,
  onClose,
}: {
  compact?: boolean;
  onClose?: () => void;
}) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0 }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: compact ? 'center' : 'space-between',
          height: workspaceLayout.headerHeight,
          flexShrink: 0,
          px: `${workspaceLayout.sidebarPadding}px`,
          borderBottom: 1,
          borderColor: workspaceColors.sidebarDivider,
        }}
      >
        <Box aria-label="ReLead" sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Box
            component="img"
            src={brandMark}
            alt=""
            width={layout.brandMarkSize}
            height={layout.brandMarkSize}
          />
          {!compact && (
            <Typography component="span" sx={{ fontSize: 18, fontWeight: 700 }}>
              ReLead
            </Typography>
          )}
        </Box>
        {onClose && (
          <IconButton
            aria-label="Close navigation"
            color="inherit"
            onClick={onClose}
            sx={{ '&.Mui-focusVisible': { outlineColor: 'currentColor' } }}
          >
            <CloseIcon />
          </IconButton>
        )}
      </Box>
      <Box
        id="workspace-navigation"
        component="nav"
        aria-label="Workspace"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          overflow: 'auto',
          py: 2,
          px: `${workspaceLayout.sidebarPadding}px`,
        }}
      >
        {!compact && (
          <Typography
            sx={{
              px: 1.5,
              mb: 1,
              color: workspaceColors.sidebarText,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.12em',
            }}
          >
            WORKSPACE
          </Typography>
        )}
        <Box
          component="ul"
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 0.5,
            flex: 1,
            listStyle: 'none',
            p: 0,
            m: 0,
          }}
        >
          {navigation.map(({ id, label, to }) => {
            const Icon = icons[id];
            const contents = (
              <>
                <Icon sx={{ fontSize: 20 }} />
                {!compact && label}
                {!compact && !to && (
                  <Typography component="span" sx={{ ml: 'auto', fontSize: 10, fontWeight: 500 }}>
                    Soon
                  </Typography>
                )}
              </>
            );
            const row = {
              display: 'flex',
              alignItems: 'center',
              justifyContent: compact ? 'center' : 'flex-start',
              gap: 1.25,
              px: compact ? 0 : 1.5,
              height: workspaceLayout.navigationHeight,
              borderRadius: 1,
              color: workspaceColors.sidebarText,
              typography: 'body2',
              fontWeight: 500,
            } as const;

            return (
              <Box
                component="li"
                key={id}
                sx={id === 'settings' ? { mt: 'auto', pt: 2 } : undefined}
              >
                <Tooltip
                  title={compact ? (to ? label : `${label} · Coming soon`) : ''}
                  placement="right"
                >
                  {to ? (
                    <Link
                      component={NavLink}
                      to={to}
                      end
                      onClick={onClose}
                      aria-label={label}
                      underline="none"
                      sx={{
                        ...row,
                        position: 'relative',
                        '&:hover': { bgcolor: workspaceColors.sidebarHover },
                        '&:focus-visible': { outlineColor: 'secondary.main' },
                        '&[aria-current="page"]': {
                          color: 'primary.contrastText',
                          bgcolor: workspaceColors.sidebarSelected,
                          '&::before': {
                            content: '""',
                            position: 'absolute',
                            inset: '8px auto 8px 0',
                            width: workspaceLayout.activeIndicatorWidth,
                            borderRadius: 1,
                            bgcolor: 'secondary.main',
                          },
                        },
                      }}
                    >
                      {contents}
                    </Link>
                  ) : (
                    <Box
                      component="span"
                      role="link"
                      aria-disabled="true"
                      aria-label={`${label}, coming soon`}
                      sx={row}
                    >
                      {contents}
                    </Box>
                  )}
                </Tooltip>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
