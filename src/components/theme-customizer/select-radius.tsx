'use client'
import { useEffect, useRef, useState } from 'react'

import { Slider } from '@/components/ui/slider'
import { useTheme } from '@/stores/theme-store'

export const SelectRadius = () => {
  const { preset, setVar } = useTheme()
  const currentRadius = Number(preset.light.radius?.replace('rem', '')) || 0.625
  const [value, setValue] = useState(currentRadius)

  const previousRadiusRef = useRef(currentRadius)

  useEffect(() => {
    if (previousRadiusRef.current !== currentRadius) {
      previousRadiusRef.current = currentRadius
      setValue(currentRadius)
    }
  }, [currentRadius])

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const setRadius = (v: number) => {
    setValue(v)
    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }
    debounceRef.current = setTimeout(() => {
      setVar({ key: 'radius', value: `${v as number}rem`, theme: 'light' })
    }, 500)
  }
  return (
    <Slider
      formatOptions={{
        minimumFractionDigits: 0,
        maximumFractionDigits: 3,
      }}
      maxValue={1}
      minValue={0}
      onChange={(v) => setValue(v as number)}
      onChangeEnd={(v) => setRadius(v as number)}
      step={0.025}
      value={value}
      label='Radius'
      showOutput
    />
  )
}
