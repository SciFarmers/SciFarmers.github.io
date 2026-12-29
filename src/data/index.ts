// Checks the JSON files, so that a typo stops the build instead of reaching the site.
import { existsSync } from 'node:fs';
import { z } from 'astro/zod';
import membersJson from './members.json';
import papersJson from './papers.json';
import toolsJson from './tools.json';

// Headings on the page, in this order. Add a new research field here first.
export const fields = ['Genomics', 'Energy economics'] as const;

const url = z.string().regex(/^https:\/\/\S+$/, 'must be a link that starts with https://');
const text = z.string().trim().min(1);
const file = z.string().refine((path) => path.startsWith('/') && existsSync(`public${path}`), 'must be a file in public/');

function check<T extends z.ZodType>(file: string, schema: T, data: unknown): z.infer<T> {
  const result = schema.safeParse(data);
  if (result.success) return result.data;
  const problems = result.error.issues.map(
    (issue) => `  entry ${Number(issue.path[0]) + 1}, ${issue.path.slice(1).join('.')}: ${issue.message}`,
  );
  throw new Error(`src/data/${file} has a problem:\n${problems.join('\n')}`);
}

export const papers = check(
  'papers.json',
  z.array(
    z.strictObject({
      field: z.enum(fields),
      title: text,
      venue: text,
      year: z.number().int(),
      url,
      isNew: z.boolean().optional(),
    }),
  ),
  papersJson,
);

export const members = check(
  'members.json',
  z.array(
    z.strictObject({ name: text, role: text, links: z.array(z.strictObject({ label: text, url })) }),
  ),
  membersJson,
);

export const tools = check(
  'tools.json',
  z.array(
    z.strictObject({
      name: text,
      description: text,
      url: url.optional(),
      features: z.array(text).optional(),
      image: z.strictObject({ src: file, alt: text, width: z.number().int(), height: z.number().int() }).optional(),
      download: z.strictObject({ file, label: text, about: text, help: text }).optional(),
    }),
  ),
  toolsJson,
);
