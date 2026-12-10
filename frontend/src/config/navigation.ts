import { paths } from './paths';

export type WorkspaceModule =
  'overview' | 'playground' | 'leads' | 'agent' | 'tasks' | 'analytics' | 'settings';

interface NavigationItem {
  id: WorkspaceModule;
  label: string;
  to?: string;
}

export const navigation: readonly NavigationItem[] = [
  { id: 'overview', label: 'Overview', to: paths.devWorkspace },
  { id: 'playground', label: 'AI Playground' },
  { id: 'leads', label: 'Leads' },
  { id: 'agent', label: 'AI Sales Agent' },
  { id: 'tasks', label: 'Tasks' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'settings', label: 'Settings' },
];

export interface WorkspaceRouteMetadata {
  breadcrumb: string;
}
