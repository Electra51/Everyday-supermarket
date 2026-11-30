import { ConfigProvider } from 'antd';
import type { ReactNode } from 'react';

import { appTheme } from './theme';

/**
 * Scopes the antd theme to the routes that actually use antd components. The
 * landing page and shared layout stay antd-free, keeping the initial bundle
 * small; this provider loads with the first antd-powered route or the mobile
 * navigation drawer.
 */
export function AntdTheme({ children }: { children: ReactNode }) {
  return <ConfigProvider theme={appTheme}>{children}</ConfigProvider>;
}
