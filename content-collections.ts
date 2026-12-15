import { defineCollection, defineConfig } from '@content-collections/core'
import { compileMDX } from '@content-collections/mdx'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeSlug from 'rehype-slug'
import rehypeStringify from 'rehype-stringify'
import remarkGfm from 'remark-gfm'
import { z } from 'zod'

const docs = defineCollection({
  name: 'docs',
  directory: './src/docs',
  include: '**/*.mdx',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    content: z.string(),
    published: z.boolean().default(true),
    references: z.array(z.string()).optional(),
    status: z.enum(['stable', 'alpha', 'beta', 'new']).optional().default('stable'),
    order: z.number().default(0),
  }),
  transform: async (doc, ctx) => {
    const html = await compileMDX(ctx, doc, {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [
        rehypeSlug,
        [
          rehypePrettyCode,
          { theme: { light: 'catppuccin-latte', dark: 'catppuccin-macchiato' }, keepBackground: false },
        ],
        rehypeStringify,
      ],
    })
    return {
      ...doc,
      html,
      slug: doc._meta.path,
    }
  },
})

export default defineConfig({
  content: [docs],
})
