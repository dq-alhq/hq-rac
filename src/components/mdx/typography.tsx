import type { ComponentPropsWithRef } from 'react'

export function TypographyH1(props: ComponentPropsWithRef<'h1'>) {
  return <h1 className='scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance' {...props} />
}

export function TypographyH2(props: ComponentPropsWithRef<'h2'>) {
  return <h2 className='my-6 scroll-m-20 text-2xl font-semibold tracking-tight' {...props} />
}

export function TypographyH3(props: ComponentPropsWithRef<'h3'>) {
  return <h3 className='mt-6 mb-2 scroll-m-20 text-xl font-semibold tracking-tight' {...props} />
}

export function TypographyH4(props: ComponentPropsWithRef<'h4'>) {
  return <h4 className='scroll-m-20 text-xl font-semibold tracking-tight' {...props} />
}

export function TypographyP(props: ComponentPropsWithRef<'p'>) {
  return <p className='leading-relaxed text-foreground/80 not-first:mt-6' {...props} />
}

export function TypographyBlockquote(props: ComponentPropsWithRef<'blockquote'>) {
  return <blockquote className='mt-6 border-l-2 pl-6 italic' {...props} />
}

export function TypographyUl(props: ComponentPropsWithRef<'ul'>) {
  return <ul className='my-6 ml-6 list-disc [&>li]:mt-2' {...props} />
}

export function TypographyOl(props: ComponentPropsWithRef<'ol'>) {
  return <ol className='my-6 ml-6 list-decimal [&>li]:mt-2' {...props} />
}

export function TypographyTable(props: ComponentPropsWithRef<'table'>) {
  return <table className='my-6 w-full overflow-clip rounded-lg border' {...props} />
}

export function TypographyThead(props: ComponentPropsWithRef<'thead'>) {
  return <thead className='bg-muted/50' {...props} />
}

export function TypographyTbody(props: ComponentPropsWithRef<'tbody'>) {
  return <tbody {...props} />
}

export function TypographyTr(props: ComponentPropsWithRef<'tr'>) {
  return <tr className='divide-x border-b' {...props} />
}

export function TypographyTh(props: ComponentPropsWithRef<'th'>) {
  return <th className='p-2 text-xs' {...props} />
}

export function TypographyTd(props: ComponentPropsWithRef<'td'>) {
  return <td className='p-2 text-xs wrap-break-word' {...props} />
}

export function TypographyCode(props: ComponentPropsWithRef<'code'>) {
  return (
    <code className='relative rounded bg-secondary p-[0.2rem] font-mono text-sm text-secondary-foreground' {...props} />
  )
}

export function TypographySmall(props: ComponentPropsWithRef<'small'>) {
  return <small className='text-sm' {...props} />
}

export function TypographyA(props: ComponentPropsWithRef<'a'>) {
  return <a className='font-medium underline underline-offset-4 hover:text-primary' {...props} />
}
