import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tag = z.string().refine(
  (value) => value === value.toLowerCase() && !/\s/.test(value),
  'Tags must be lowercase and contain no spaces.',
);

const technologyTag = z.enum([
  'assembly', 'bcrypt', 'browser-automation', 'c', 'cli', 'cpp', 'csharp', 'css',
  'electron', 'express', 'flask', 'flautim', 'flower', 'go', 'gurobi', 'html',
  'javascript', 'json', 'julia', 'jump', 'matplotlib', 'mongodb', 'mustache',
  'node-js', 'numpy', 'pandas', 'php', 'postgresql', 'pthreads', 'pyppeteer',
  'pytest', 'python', 'pytorch', 'risc-v', 'scikit-learn', 'swift', 'unity', 'verilog',
]);

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    period: z.string().regex(/^\d{4}-(01|02)$/).optional(),
    origin: z.enum(['academic', 'personal']),
    discipline: z.string().optional(),
    disciplineTags: z.array(tag).default([]),
    technologyTags: z.array(technologyTag).default([]),
    role: z.string(),
    repository: z.url().optional(),
    placeholder: z.boolean().default(false),
    image: z.string().startsWith('/images/projects/').optional(),
    featured: z.boolean().default(false),
    order: z.number().int().default(0),
    visual: z.enum(['placeholder', 'scheduler', 'routes', 'traces', 'compiler', 'pixels', 'data', 'solar-sorting', 'binary-relations', 'board-games', 'indirect-sorting', 'hospital-events', 'flight-search', 'modulo-five', 'risc-assembly', 'risc-datapath', 'cache-simulator', 'housing-analysis', 'shelter-network', 'defense-cut', 'queen-route', 'trie-search', 'clustering', 'optimization-models', 'simplex', 'starfleet-protocol', 'deforestation-patrol', 'basket-mining', 'music-clustering', 'hit-classification', 'game-sales', 'shell-redirection', 'virtual-memory', 'federated-privacy', 'adversarial-search', 'cookie-storefront', 'pdf-workflow', 'url-shortener', 'audio-metadata', 'practice-archive', 'study-pack', 'combination-tree', 'genetic-programming', 'pixel-combinations', 'media-collection', 'playback-speed', 'playlist-duration', 'wishlist-history', 'language-practice', 'console-games']),
  }).refine((project) => project.placeholder || Boolean(project.period && project.repository), {
    message: 'Completed projects require a period and a repository URL.',
  }).refine((project) => project.visual !== 'placeholder' || Boolean(project.image), {
    message: 'Placeholder visuals require an image path.',
  }),
});

const projectTranslations = defineCollection({
  loader: glob({ base: './src/content/project-translations', pattern: '**/*.md' }),
  schema: z.object({
    summary: z.string().min(1),
    role: z.string().default(''),
  }),
});

export const collections = { projects, projectTranslations };
