export type Theme = 'light' | 'dark'

export type ThemeStyleProps = {
  background: string
  foreground: string
  card: string
  'card-foreground': string
  popover: string
  'popover-foreground': string
  primary: string
  'primary-foreground': string
  secondary: string
  'secondary-foreground': string
  muted: string
  'muted-foreground': string
  accent: string
  'accent-foreground': string
  destructive: string
  'destructive-foreground'?: string
  border: string
  input: string
  ring: string
  'chart-1': string
  'chart-2': string
  'chart-3': string
  'chart-4': string
  'chart-5': string
  sidebar: string
  'sidebar-foreground': string
  'sidebar-primary': string
  'sidebar-primary-foreground': string
  'sidebar-accent': string
  'sidebar-accent-foreground': string
  'sidebar-border': string
  'sidebar-ring': string
  radius?: string
  'font-sans'?: string
  'font-mono'?: string
  spacing?: string
  'letter-spacing'?: string
  'tracking-normal'?: string
  shadow?: string
  'shadow-color'?: string
  'shadow-opacity'?: string
  'shadow-blur'?: string
  'shadow-spread'?: string
  'shadow-offset-x'?: string
  'shadow-offset-y'?: string
  'shadow-x'?: string
  'shadow-y'?: string
  'shadow-2xs'?: string
  'shadow-xs'?: string
  'shadow-sm'?: string
  'shadow-md'?: string
  'shadow-lg'?: string
  'shadow-xl'?: string
  'shadow-2xl'?: string
}

export type Preset = {
  light: Partial<ThemeStyleProps>
  dark: Partial<ThemeStyleProps>
}

export type ThemeVar = {
  key: keyof ThemeStyleProps
  value: string
  theme: Theme
}

export type ColorSpace = 'hsl' | 'rgb' | 'hex' | 'oklch'
export type StyleMap = Record<string, string>
