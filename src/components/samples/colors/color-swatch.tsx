import { ColorSwatch } from '@/components/ui/colors'

export default function ColorSwatchHexDemo() {
  return (
    <div className='flex gap-2'>
      <ColorSwatch color={'rgb(59, 130, 246)'} />
      <ColorSwatch color={'#00FF00'} />
      <ColorSwatch color={'#000000'} />
      <ColorSwatch color={'#FFFFFF'} />
    </div>
  )
}
