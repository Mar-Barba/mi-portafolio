/**
 * Centralized Color Palette for Portfolio - Baby Blue Edition
 */

export const colors = {
  // Base colors
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',

  // Primary Baby Blue Palette (Sustituye por completo al rosa)
  sky: {
    25: '#F0F9FF',        
    50: '#E0F2FE',        
    100: '#BAE6FD',       
    200: '#7DD3FC',       
    300: '#38BDF8',      
    400: '#0EA5E9',       
    500: '#0284C7',       
    600: '#0369A1',       
    700: '#075985',       
    800: '#0C4A6E',      
    900: '#082F49',       
  },

  // Dark theme colors
  dark: {
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
    950: '#020617',
  },

  // Semantic colors
  background: {
    light: {
      primary: '#FFFFFF',
      secondary: '#F0F9FF',
      gradient: 'linear-gradient(180deg, #F0F9FF 0%, #E0F2FE 50%, #BAE6FD 100%)',
      gradientEnd: '#BAE6FD', 
      overlay: 'rgba(255, 255, 255, 0.5)',
      sections: {
        about: 'linear-gradient(180deg, #FFFFFF 0%, #F0F9FF 30%, #E0F2FE 100%)',
        skills: 'linear-gradient(180deg, #E0F2FE 0%, #F8FAFC 30%, #F8FAFC 70%, #FFFFFF 100%)',
        projects: 'linear-gradient(180deg, #E0F2FE 0%, #FFFFFF 15%, #FFFFFF 85%, #E0F2FE 100%)',
        experience: 'linear-gradient(180deg, #E0F2FE 0%, #F0F9FF 25%, #F0F9FF 75%, #E0F2FE 100%)',
        certifications: 'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 60%, #F0F9FF 100%)',
      },
    },
    dark: {
      primary: '#0F172A',
      secondary: '#1E293B',
      gradient: '#0A0F1B',
      gradientEnd: '#0A0F1B',
      overlay: 'rgba(0, 0, 0, 0.7)',
      sections: {
        about: '#0A0F1B',
        skills: '#0A0F1B',
        projects: '#0A0F1B',
        experience: '#0A0F1B',
        certifications: '#0A0F1B',
      },
    },
  },

  // Text colors
  text: {
    light: {
      primary: '#1F2937',
      secondary: '#4B5563',
      tertiary: '#6B7280',
      accent: '#075985',      
      pink: '#0EA5E9',        
    },
    dark: {
      primary: '#FFFFFF',
      secondary: '#BAE6FD',
      tertiary: '#7DD3FC',
      accent: '#38BDF8',
      pink: '#7DD3FC',
    },
  },

  // Interactive elements
  interactive: {
    light: {
      primary: 'rgba(56, 189, 248, 0.1)',
      hover: 'rgba(56, 189, 248, 0.2)',
      active: '#38BDF8',
      focus: 'rgba(56, 189, 248, 0.3)',
    },
    dark: {
      primary: 'rgba(56, 189, 248, 0.1)',
      hover: 'rgba(56, 189, 248, 0.2)',
      active: '#38BDF8',
      focus: 'rgba(56, 189, 248, 0.3)',
    },
  },

  // Navigation specific
  navigation: {
    light: {
      background: 'rgba(224, 242, 254, 0.4)',
      backgroundScrolled: 'rgba(224, 242, 254, 0.6)',
      border: 'rgba(186, 230, 253, 0.15)',
      borderScrolled: 'rgba(186, 230, 253, 0.2)',
      shadow: 'rgba(186, 230, 253, 0.08)',
      shadowScrolled: 'rgba(186, 230, 253, 0.12)',
      mobile: 'rgba(240, 249, 255, 0.95)',
    },
    dark: {
      background: 'rgba(10, 15, 27, 0.4)',
      backgroundScrolled: 'rgba(10, 15, 27, 0.6)',
      border: 'rgba(56, 189, 248, 0.1)',
      borderScrolled: 'rgba(56, 189, 248, 0.15)',
      shadow: 'rgba(0, 0, 0, 0.2)',
      shadowScrolled: 'rgba(0, 0, 0, 0.3)',
      mobile: 'rgba(10, 15, 27, 0.95)',
    },
  },

  // Button variants
  button: {
    primary: {
      light: {
        background: '#38BDF8',
        text: '#FFFFFF',
        hover: '#0EA5E9',
        shadow: 'rgba(56, 189, 248, 0.3)',
      },
      dark: {
        background: '#38BDF8',
        text: '#0A0F1B',
        hover: '#7DD3FC',
        shadow: 'rgba(56, 189, 248, 0.4)',
      },
    },
    secondary: {
      light: {
        background: 'rgba(255, 255, 255, 0.8)',
        text: '#1F2937',
        border: '#38BDF8',
        hover: '#E0F2FE',
      },
      dark: {
        background: 'rgba(31, 41, 55, 0.9)',
        text: '#FFFFFF',
        border: '#38BDF8',
        hover: 'rgba(56, 189, 248, 0.1)',
      },
    },
    outline: {
      light: {
        background: 'transparent',
        text: '#0284C7',
        border: '#38BDF8',
        hover: '#E0F2FE',
      },
      dark: {
        background: '#1F2937',
        text: '#38BDF8',
        border: '#0EA5E9',
        hover: 'rgba(56, 189, 248, 0.1)',
      },
    },
  },

  // Card colors
  card: {
    light: {
      background: '#FFFFFF',
      border: 'rgba(56, 189, 248, 0.3)',
      shadow: 'rgba(0, 0, 0, 0.1)',
    },
    dark: {
      background: '#1F2937',
      border: 'rgba(56, 189, 248, 0.2)',
      shadow: 'rgba(0, 0, 0, 0.3)',
    },
  },

  // Special effects
  effects: {
    glow: 'rgba(186, 230, 253, 0.3)',
    dropShadow: 'rgba(56, 189, 248, 0.3)',
    textShadow: 'rgba(0, 0, 0, 0.1)',
    blur: 'rgba(255, 255, 255, 0.1)',
  },

  // Utility colors
  utility: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#0EA5E9',
    neutral: '#6B7280',
  },

  // Special colors
  special: {
    dragMe: '#38BDF8',       
    aurora: {
      dark: '#0EA5E9',      
      light: {
        1: '#BAE6FD',        
        2: '#7DD3FC',        
        3: '#E0F2FE',        
      }
    }
  },
} as const;

// Type definitions permanecen igual
type ColorTheme = 'light' | 'dark';
type ColorVariant = keyof typeof colors;

export type { ColorTheme, ColorVariant };

export const getThemeColors = (theme: ColorTheme) => ({
  background: colors.background[theme],
  text: colors.text[theme],
  interactive: colors.interactive[theme],
  navigation: colors.navigation[theme],
  button: {
    primary: colors.button.primary[theme],
    secondary: colors.button.secondary[theme],
    outline: colors.button.outline[theme],
  },
  card: colors.card[theme],
});