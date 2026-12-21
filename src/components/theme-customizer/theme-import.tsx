'use client'

import { IconAlertTriangle, IconDownload } from '@tabler/icons-react'
import { cn } from 'cn'
import { useState } from 'react'

import type { Preset, ThemeStyleProps, ThemeVar } from '@/types/themes'

import { Button } from '@/components/ui/button'
import { Empty } from '@/components/ui/empty'
import { useTheme } from '@/stores/theme-store'

import { ColorSwatch } from '../ui/colors'
import { TextareaField, TextField } from '../ui/field'
import { Sheet } from '../ui/sheet'

export function ThemeImport() {
  const { setVar, theme } = useTheme()
  const [isValid, setIsValid] = useState<boolean>(false)

  const applyTheme = () => {
    if (isValid && parsed) {
      Object.entries(parsed.light).forEach(([key, value]) => {
        setVar({ key: key as ThemeVar['key'], value, theme: 'light' })
      })
      Object.entries(parsed.dark).forEach(([key, value]) => {
        setVar({ key: key as ThemeVar['key'], value, theme: 'dark' })
      })
    }
  }

  const [parsed, setParsed] = useState<Preset | null>(null)
  const onPaste = async (e: string) => {
    if (!e.includes(':root') || !e.includes('.dark')) {
      setIsValid(false)
    }
    for (const variable of Object.keys(parseThemeStyles(e).light)) {
      if (!isValidThemeKey(variable)) {
        setIsValid(false)
      }
    }
    for (const variable of Object.keys(parseThemeStyles(e).dark)) {
      if (!isValidThemeKey(variable)) {
        setIsValid(false)
      }
    }
    setIsValid(true)
    setParsed(parseThemeStyles(e))
  }

  return (
    <Sheet>
      <Button variant={'outline'}>
        <IconDownload />
        Import
      </Button>
      <Sheet.Content position='right'>
        <Sheet.Header>
          <Sheet.Title>Import Themes</Sheet.Title>
          <Sheet.Description>Paste the css code</Sheet.Description>
        </Sheet.Header>
        <Sheet.Body>
          <div className='grid scroll-fade gap-3 overflow-auto p-0.5'>
            <TextareaField label='CSS Code' onChange={onPaste} />
            <div className='grid grid-cols-2 overflow-auto rounded-lg bg-muted'>
              {isValid && parsed ? (
                Object.keys(parsed).map((mode) => (
                  <div
                    className={cn(
                      `flex flex-col gap-1.5 p-2`,
                      mode === theme ? 'bg-popover text-popover-foreground' : 'bg-foreground text-background',
                    )}
                    key={mode}
                  >
                    <h4 className='font-medium'>{mode}</h4>
                    {Object.entries(parsed[mode as 'light' | 'dark']).map(([variable, color], i) => {
                      if (!variable.includes('font') && !variable.includes('radius'))
                        return (
                          <div key={i} className='flex items-center gap-2'>
                            <ColorSwatch color={color} />
                            {variable}
                          </div>
                        )
                      else {
                        return <TextField label={variable} isReadOnly value={color} key={i} />
                      }
                    })}
                  </div>
                ))
              ) : (
                <Empty className='col-span-full'>
                  <Empty.Header>
                    <Empty.Media variant='icon'>
                      <IconAlertTriangle />
                    </Empty.Media>
                    <Empty.Title>Invalid Value</Empty.Title>
                    <Empty.Description>Check your pasted code</Empty.Description>
                  </Empty.Header>
                </Empty>
              )}
            </div>
          </div>
        </Sheet.Body>
        <Sheet.Footer>
          <Button slot='close' variant='secondary'>
            Close
          </Button>
          <Button isDisabled={!parsed || !isValid} onPress={applyTheme}>
            Apply
          </Button>
        </Sheet.Footer>
      </Sheet.Content>
    </Sheet>
  )
}

export function parseThemeStyles(css: string): Preset {
  return {
    light: parseBlock(css, ':root'),
    dark: parseBlock(css, '.dark'),
  }
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function parseBlock(css: string, selector: ':root' | '.dark'): Partial<ThemeStyleProps> {
  const selectorRegex = new RegExp(`${escapeRegExp(selector)}\\s*\\{([\\s\\S]*?)\\}`, 'm')

  const match = css.match(selectorRegex)

  if (!match) return {}

  const result: Partial<ThemeStyleProps> = {}

  const variableRegex = /^\s*--([\w-]+)\s*:\s*([^;]+);/gm

  for (const [, key, value] of match[1].matchAll(variableRegex)) {
    if (!isValidThemeKey(key)) {
      continue
    }

    result[key] = value.trim()
  }

  return result
}

export const THEME_KEYS = {
  background: true,
  foreground: true,
  card: true,
  'card-foreground': true,
  popover: true,
  'popover-foreground': true,
  primary: true,
  'primary-foreground': true,
  secondary: true,
  'secondary-foreground': true,
  muted: true,
  'muted-foreground': true,
  accent: true,
  'accent-foreground': true,
  destructive: true,
  border: true,
  input: true,
  ring: true,
  'chart-1': true,
  'chart-2': true,
  'chart-3': true,
  'chart-4': true,
  'chart-5': true,
  sidebar: true,
  'sidebar-foreground': true,
  'sidebar-primary': true,
  'sidebar-primary-foreground': true,
  'sidebar-accent': true,
  'sidebar-accent-foreground': true,
  'sidebar-border': true,
  'sidebar-ring': true,
  'font-sans': true,
  'font-mono': true,
  radius: true,
}

function isValidThemeKey(key: string): key is keyof typeof THEME_KEYS {
  return key in THEME_KEYS
}
