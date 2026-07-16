import { defineCollection, z } from 'astro:content';

/**
 * 单一 collection：articles
 * 完全 pudding 化后，所有内容按 /YYYY/MM/slug 归档，不分类型
 * 参考：docs/05 内容工作流.md
 */

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().min(1).max(60),
    description: z.string().min(1).max(155),
    date: z.coerce.date(),
    number: z.number().int().positive().optional(),
    cover: z.string().default('./cover.jpg'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** 内部标签（不展示在 URL，可用于筛选） */
    category: z.enum(['thoughts', 'projects', 'research', 'notes', 'experiments']).optional(),
  }),
});

export const collections = { articles };
