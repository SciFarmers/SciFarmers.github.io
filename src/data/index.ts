// Checks the JSON files, so that a typo stops the build instead of reaching the site.
import { existsSync } from 'node:fs';
import { z } from 'astro/zod';
import membersJson from './members.json';
import papersJson from './papers.json';
import houseToolsJson from './house-tools.json';
import scientificToolsJson from './scientific-tools.json';
import downloadsJson from './downloads.json';

// Headings on the page, in this order. Add a new research field here first.
export const fields = ['Genomics', 'Energy economics'] as const;

const url = z.string().regex(/^https:\/\/\S+$/, 'must be a link that starts with https://');
const text = z.string().trim().min(1);
const file = z.string().refine((path) => path.startsWith('https://github.com/SciFarmers/') || (path.startsWith('/') && existsSync(`public${path}`)), 'must be a file of a release on GitHub or in public/');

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

/** Tools for science. The home page links to their code. */
export const scientificTools = check(
  'scientific-tools.json',
  z.array(z.strictObject({ name: text, url })),
  scientificToolsJson,
);

/** Tools that we made for our own work. Each has its documents in src/pages/tools/. */
export const houseTools = check(
  'house-tools.json',
  z.array(
    z.strictObject({
      name: text,
      summary: text,
      description: text,
      page: z.string().regex(/^\/tools\/[a-z-]+\/$/, 'must look like /tools/name/'),
      source: url,
      sourceVersion: z.string().optional(),
      version: text,
      downloads: z.array(z.strictObject({ system: text, file, size: text, needs: text })).min(1),
      needs: text,
    }),
  ),
  houseToolsJson,
);

/** How often TexFarm was downloaded, with the updates. scripts/count-downloads.mjs writes the file once a day. */
const files: { system: string; count: number }[] = Object.values(downloadsJson.files);
export const downloads = {
  since: downloadsJson.since,
  on: (system: string) => files.filter((f) => f.system === system).reduce((n, f) => n + f.count, 0),
};
