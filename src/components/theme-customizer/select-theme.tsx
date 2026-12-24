'use client'

import { IconArrowsShuffle } from '@tabler/icons-react';
import { useCallback, useMemo } from 'react';

import type { ThemeStyleProps } from '@/types/themes';

import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { titleCase } from '@/lib/str';
import { type ThemeName, themes } from '@/lib/themes/generated';
import { useTheme } from '@/stores/theme-store';

const getThemeColor = (themeName: string, color: keyof ThemeStyleProps) => {
  const theme = themeName === 'default' ? themes.default : themes[themeName as ThemeName]
  return theme?.light?.[color] || theme?.dark?.[color] || '#000000'
}

const SelectThemePreset = () => {
  const { name, setPreset } = useTheme()

  const presetNames = useMemo(() => {
    return [
      'default',
      ...Object.keys(themes)
        .sort((a, b) => a.localeCompare(b))
        .filter((t) => t !== 'default'),
    ]
  }, [])
  const items = presetNames.map((preset) => ({
    value: preset,
    label: titleCase(preset),
  }))
  const randomize = useCallback(() => {
    const random = Math.floor(Math.random() * presetNames.length)
    setPreset(presetNames[random])
  }, [presetNames, setPreset])

  return (
    <div className='flex flex-col gap-4'>
      <Button className='cursor-pointer' onClick={randomize}>
        <IconArrowsShuffle />
        Random
      </Button>
      <Select isSearchable label='Theme Preset' items={items} onChange={(v) => setPreset(v as string)} value={name}>
        {(theme) => (
          <Select.Item key={theme.value} id={theme.value}>
            <div className='relative grid aspect-square size-5 grid-cols-2 grid-rows-2 gap-0 overflow-hidden rounded-[inherit] border p-0'>
              <div
                style={{
                  backgroundColor: getThemeColor(theme.value, 'primary'),
                }}
              />
              <div
                style={{
                  backgroundColor: getThemeColor(theme.value, 'secondary'),
                }}
              />
              <div
                style={{
                  backgroundColor: getThemeColor(theme.value, 'background'),
                }}
              />
              <div
                style={{
                  backgroundColor: getThemeColor(theme.value, 'foreground'),
                }}
              />
            </div>
            {theme.label.replace(/-/g, ' ').replace(/\b\w/g, (char: string) => char.toUpperCase())}
          </Select.Item>
        )}
      </Select>
    </div>
  )
}

export default SelectThemePreset
