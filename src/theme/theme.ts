import type { ThemeConfig } from 'antd';

export const palette = {
  paper: '#FAF7F1',
  surface: '#FFFFFF',
  surfaceMuted: '#F4EFE6',
  ink: '#1E1B16',
  inkSoft: '#5F594F',
  inkFaint: '#6E675C',
  border: '#E7E0D4',
  borderSoft: '#EFEAE1',
  primary: '#40379B',
  primaryHover: '#332B80',
  primarySoft: '#EEEBF9',
  accent: '#A8491F',
  accentSoft: '#FBEDE5',
  success: '#2C7A55',
  successSoft: '#E7F2EC',
  warning: '#8A5A0F',
  warningSoft: '#FBF1DE',
  danger: '#B42318',
  dangerSoft: '#FBECEA',
  star: '#B4770F',
} as const;

export const fontFamily =
  "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export const appTheme: ThemeConfig = {
  token: {
    colorPrimary: palette.primary,
    colorInfo: palette.primary,
    colorLink: palette.primary,
    colorLinkHover: palette.primaryHover,
    colorSuccess: palette.success,
    colorWarning: palette.warning,
    colorError: palette.danger,
    colorText: palette.ink,
    colorTextSecondary: palette.inkSoft,
    colorTextTertiary: palette.inkFaint,
    colorTextPlaceholder: palette.inkFaint,
    colorBgBase: palette.surface,
    colorBgLayout: palette.paper,
    colorBgContainer: palette.surface,
    colorBorder: palette.border,
    colorBorderSecondary: palette.borderSoft,
    fontFamily,
    fontSize: 15,
    borderRadius: 12,
    borderRadiusLG: 16,
    borderRadiusSM: 8,
    controlHeight: 42,
    lineWidth: 1,
    wireframe: false,
  },
  components: {
    Button: {
      fontWeight: 600,
      primaryShadow: 'none',
      defaultShadow: 'none',
      dangerShadow: 'none',
    },
    Input: {
      activeShadow: '0 0 0 3px rgba(64, 55, 155, 0.12)',
      paddingInline: 14,
    },
    InputNumber: {
      activeShadow: '0 0 0 3px rgba(64, 55, 155, 0.12)',
    },
    Select: {
      optionSelectedBg: palette.primarySoft,
      optionActiveBg: palette.surfaceMuted,
    },
    Pagination: {
      itemActiveBg: palette.primary,
      itemActiveColor: '#FFFFFF',
      itemActiveColorHover: '#FFFFFF',
    },
    Rate: {
      starColor: palette.star,
      starBg: '#E7E0D4',
    },
    Card: {
      borderRadiusLG: 16,
    },
    Drawer: {
      paddingLG: 24,
    },
    Breadcrumb: {
      fontSize: 13,
    },
    Tag: {
      borderRadiusSM: 999,
    },
    Skeleton: {
      gradientFromColor: 'rgba(231, 224, 212, 0.45)',
      gradientToColor: 'rgba(231, 224, 212, 0.9)',
    },
    Tooltip: {
      colorBgSpotlight: palette.ink,
    },
  },
};
