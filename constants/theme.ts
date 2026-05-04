/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

/**
 * Light theme colors
 */
const lightColors = {
  text: '#11181C',
  background: '#fff',
  tint: tintColorLight,
  icon: '#687076',
  tabIconDefault: '#687076',
  tabIconSelected: tintColorLight,
};

/**
 * Dark theme colors
 */
const darkColors = {
  text: '#ECEDEE',
  background: '#151718',
  tint: tintColorDark,
  icon: '#9BA1A6',
  tabIconDefault: '#9BA1A6',
  tabIconSelected: tintColorDark,
};

/**
 * Flat color object with semantic color names for use throughout the app.
 * These work across both themes, with theme-specific values for light/dark modes.
 */
export const Colors = {
  ...lightColors,
  light: lightColors,
  dark: darkColors,
  textMuted: '#687076',
  surface: '#fff',
  primary: tintColorLight,
  border: '#e0e0e0',
  textSecondary: '#687076',
  palette: {
    blue: {
      light: '#A1CEDC',
      DEFAULT: tintColorLight,
      dark: '#1D3D47',
    },
    gray: {
      50: '#fafafa',
      100: '#f0f0f0',
      200: '#e0e0e0',
      300: '#c8c8c8',
      400: '#9ba1a6',
      500: '#687076',
      600: '#353636',
      700: '#1D3D47',
      800: '#151718',
      900: '#0a0a0a',
    },
  },
} as const;

/**
 * Platform-specific font families
 */
export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
