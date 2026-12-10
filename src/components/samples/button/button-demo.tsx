import { Button, buttonStyles } from '@/components/ui/button'

const variants = Object.keys(buttonStyles.variants.variant) as (keyof typeof buttonStyles.variants.variant)[]

export default () => {
  return (
    <div className='flex flex-wrap gap-2'>
      {variants.map((variant) => (
        <Button key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  )
}
