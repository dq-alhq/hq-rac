import { converter, formatHex, formatHex8, parse, toGamut, type Color } from 'culori'

export type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'hsb' | 'oklch'

const toRgb = converter('rgb')
const toHsl = converter('hsl')
const toHsv = converter('hsv') // HSB sama dengan HSV
const toOklch = converter('oklch')
// Memetakan warna OKLCH di luar sRGB agar tetap valid
const toSrgbGamut = toGamut('rgb', 'oklch')

const HSB_REGEX =
  /^hs[bv]a?\(\s*([+-]?[\d.]+)(?:deg)?(?:\s*,\s*|\s+)([\d.]+)%(?:\s*,\s*|\s+)([\d.]+)%(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))

const round = (n: number | undefined, digits = 2) => Number((n ?? 0).toFixed(digits))

function parseColor(input: string): Color {
  const value = input.trim()
  const hsb = value.match(HSB_REGEX)

  if (hsb) {
    const [, h, s, b, a] = hsb
    const alpha = a === undefined ? 1 : a.endsWith('%') ? parseFloat(a) / 100 : Number(a)
    const color = {
      mode: 'hsv' as const,
      h: Number(h),
      s: clamp01(Number(s) / 100),
      v: clamp01(Number(b) / 100),
      alpha: clamp01(alpha),
    }

    if (Object.values(color).some((v) => Number.isNaN(v))) {
      throw new Error(`Format warna tidak valid: "${input}"`)
    }
    return color
  }

  const color = parse(value)
  if (!color) {
    throw new Error(`Format warna tidak valid: "${input}"`)
  }
  return color
}

export function formatColor(input: string, format: ColorFormat): string {
  const color = parseColor(input)
  const alpha = round(clamp01(color.alpha ?? 1))
  const isOpaque = alpha === 1
  const slashAlpha = isOpaque ? '' : ` / ${alpha}`

  if (format === 'oklch') {
    const { l, c, h } = toOklch(color)
    const chroma = round(c, 3)
    // Hue tidak bermakna untuk warna abu-abu
    const hue = chroma === 0 ? 0 : round(h)
    return `oklch(${round(l, 3)} ${chroma} ${hue}${slashAlpha})`
  }

  const rgb = toRgb(toSrgbGamut(color))

  switch (format) {
    case 'hex':
      return (isOpaque ? formatHex(rgb) : formatHex8(rgb)).toUpperCase()

    case 'rgb': {
      const [r, g, b] = [rgb.r, rgb.g, rgb.b].map((v) => Math.round(clamp01(v) * 255))
      return isOpaque ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${alpha})`
    }

    case 'hsl': {
      const { h, s, l } = toHsl(rgb)
      const body = `${round(h)}, ${round((s ?? 0) * 100)}%, ${round(l * 100)}%`
      return isOpaque ? `hsl(${body})` : `hsla(${body}, ${alpha})`
    }

    case 'hsb': {
      const { h, s, v } = toHsv(rgb)
      const body = `${round(h)}, ${round((s ?? 0) * 100)}%, ${round(v * 100)}%`
      return isOpaque ? `hsb(${body})` : `hsba(${body}, ${alpha})`
    }

    default:
      throw new Error(`Format output tidak didukung: ${format}`)
  }
}
