import { ColorSwatchPicker, ColorSwatchPickerItem } from '@/components/ui/colors'

export default function ColorSwatchPickerHexDemo() {
  return (
    <ColorSwatchPicker>
      <ColorSwatchPickerItem color={'#FF0000'} />
      <ColorSwatchPickerItem color={'#00FF00'} />
      <ColorSwatchPickerItem color={'#0000FF'} />
      <ColorSwatchPickerItem color={'#000000'} />
      <ColorSwatchPickerItem color={'#FFFFFF'} />
    </ColorSwatchPicker>
  )
}
