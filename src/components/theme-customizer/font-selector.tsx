import { Select } from '@/components/ui/select';
import { fontMono, fontSans, fontSerif } from '@/lib/fonts';
import { useFont } from '@/stores/font-store';

const FONT_SANS = fontSans.map((font) => ({ value: `'${font}'`, label: font }))
const FONT_SERIF = fontSerif.map((font) => ({ value: `'${font}'`, label: font }))
const FONT_MONO = fontMono.map((font) => ({ value: `'${font}'`, label: font }))

export function FontSansSelector() {
  const { fontSans: selectedFont, setFontSans: onFontChange } = useFont()

  const grouped = [
    { value: 'Sans Serif', items: FONT_SANS },
    { value: 'Serif', items: FONT_SERIF },
    { value: 'Monospace', items: FONT_MONO },
  ]

  return (
    <Select isSearchable label='Font Sans' items={grouped} onChange={(v) => v && onFontChange(v as string)} value={selectedFont.split(',')[0]}>
      {(group) => (
        <Select.Section items={group.items} title={group.value} id={group.value}>
          {(item) => (
            <Select.Item style={{ fontFamily: item.value }} id={item.value}>
              {item.label}
            </Select.Item>
          )}
        </Select.Section>
      )}
    </Select>
  )
}

export function FontMonoSelector() {
  const { fontMono: selectedFont, setFontMono: onFontChange } = useFont()
  const handleValueChange = (value: string | null) => {
    if (!value) return

    const font = fontMono.find((f) => f === value)
    const fontName = font ? font : value
    onFontChange(fontName)
  }

  return (
    <Select
      label='Font Mono'
      items={FONT_MONO}
      onChange={(v) => v && handleValueChange(v as string)}
      value={selectedFont.split(',')[0]}
      isSearchable
    >
      {(item) => (
        <Select.Item style={{ fontFamily: item.value }} id={item.value}>
          {item.label}
        </Select.Item>
      )}
    </Select>
  )
}
