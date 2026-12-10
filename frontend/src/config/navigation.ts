import { isDevelopment } from './env';
import { paths } from './paths';

export interface WorkspaceRouteMetadata {
  title: string;
}

export const workspaceRouteMetadata = {
  workspace: { title: 'Workspace' },
  overview: { title: 'Overview' },
} satisfies Record<string, WorkspaceRouteMetadata>;

export type WorkspaceModule =
  'overview' | 'playground' | 'leads' | 'agent' | 'tasks' | 'analytics' | 'settings';

export interface NavigationItem {
  id: WorkspaceModule;
  label: string;
  to?: (typeof paths)[Exclude<keyof typeof paths, 'notFound'>];
}

export const mainNavigation: readonly NavigationItem[] = [
  {
    id: 'overview',
    label: workspaceRouteMetadata.overview.title,
    ...(isDevelopment ? { to: paths.devWorkspace } : {}),
  },
  { id: 'playground', label: 'AI Playground' },
  { id: 'leads', label: 'Leads' },
  { id: 'agent', label: 'AI Sales Agent' },
  { id: 'tasks', label: 'Tasks' },
  { id: 'analytics', label: 'Analytics' },
];

export const bottomNavigation: readonly NavigationItem[] = [{ id: 'settings', label: 'Settings' }];
