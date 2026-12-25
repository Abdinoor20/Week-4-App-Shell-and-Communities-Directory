import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';

export interface PlatformModule {
  id: string;
  name: string;
  path: string;
  description?: string;
  enabled: boolean;
  icon?: ReactNode;
}

/**
 * Feature flags are controlled by Vite environment variables.
 * A module is visible only when its flag is explicitly set to "true".
 */
export const platformModules: PlatformModule[] = [
  {
    id: 'events',
    name: 'Events',
    path: '/events',
    description: 'Community events',
    enabled: import.meta.env.VITE_ENABLE_EVENTS === 'true',
  },
  {
    id: 'learning',
    name: 'Learning',
    path: '/learning',
    description: 'Learning resources',
    enabled: import.meta.env.VITE_ENABLE_LEARNING === 'true',
  },
  {
    id: 'marketplace',
    name: 'Marketplace',
    path: '/marketplace',
    description: 'Community marketplace',
    enabled: import.meta.env.VITE_ENABLE_MARKETPLACE === 'true',
  },
];

export const enabledModules = platformModules.filter((module) => module.enabled);

export function ModuleNavigation() {
  return (
    <>
      {enabledModules.map((module) => (
        <NavLink key={module.id} to={module.path} className="nav-link">
          {module.name}
        </NavLink>
      ))}
    </>
  );
}
