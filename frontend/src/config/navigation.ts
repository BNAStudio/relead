import { paths } from './paths';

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
    label: 'Overview',
    ...(import.meta.env.DEV ? { to: paths.devWorkspace } : {}),
  },
  { id: 'playground', label: 'AI Playground' },
  { id: 'leads', label: 'Leads' },
  { id: 'agent', label: 'AI Sales Agent' },
  { id: 'tasks', label: 'Tasks' },
  { id: 'analytics', label: 'Analytics' },
];

export const bottomNavigation: readonly NavigationItem[] = [{ id: 'settings', label: 'Settings' }];

export interface WorkspaceRouteMetadata {
  breadcrumb: string;
}
