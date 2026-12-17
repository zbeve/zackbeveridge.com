import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { videoEmbed } from './lib/video';

const text = z.string().trim().nullish().transform(value => value ?? '');
const requiredText = z.string().trim().min(1);
const flag = z.boolean().nullish().transform(value => value ?? false);
const date = z.union([z.iso.date(), z.date()]).pipe(z.coerce.date());
const webUrl = z.url({ protocol: /^https?$/ });
const list = <T extends z.ZodType>(item: T) => z.array(item).nullish().transform(value => value ?? []);
const siteLink = (fallback: string) => text.default(fallback).pipe(z.union([z.literal(''), webUrl]));
const filenameId = ({ entry }: { entry: string }) => entry.replace(/\.(md|yml)$/, '');
const contentRoot = import.meta.env.MODE === 'demo' ? './fixtures' : './src/content';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: `${contentRoot}/projects`, generateId: filenameId }),
  schema: z.object({
    title: requiredText,
    type: z.enum(['photo', 'video', 'graphics', 'code']),
    date,
    summary: text,
    cover: text,
    coverAlt: text,
    coverCaption: text,
    wide: flag,
    gallery: list(z.object({ image: requiredText, alt: requiredText, caption: text, wide: flag })),
    video: z.object({ url: text, duration: text }).nullish().transform(value => value ?? { url: '', duration: '' }),
    links: list(z.object({ label: requiredText, url: webUrl })),
    draft: flag,
  }).superRefine((project, ctx) => {
    if (project.cover && !project.coverAlt) {
      ctx.addIssue({ code: 'custom', path: ['coverAlt'], message: 'Add alt text for the cover' });
    }
    if ((project.type === 'video' || project.video.url) && !videoEmbed(project.video.url)) {
      ctx.addIssue({ code: 'custom', path: ['video', 'url'], message: 'Enter a supported YouTube or Vimeo URL' });
    }
  }),
});

const shots = defineCollection({
  loader: glob({ pattern: '*.md', base: `${contentRoot}/shots`, generateId: filenameId }),
  schema: z.object({ image: requiredText, alt: requiredText, date, draft: flag }),
});

const site = defineCollection({
  loader: glob({ pattern: 'settings.yml', base: `${contentRoot}/site`, generateId: filenameId }),
  schema: z.object({
    intro: text,
    heroImage: text,
    heroAlt: text,
    heroCredit: text.transform(value => value || 'photo / me'),
    aboutHeading: text.transform(value => value || "Hi, I'm Zack"),
    aboutBody: text,
    portrait: text,
    portraitAlt: text,
    email: text.transform(value => value || 'zackbeveridge.biz@gmail.com').pipe(z.email()),
    instagram: siteLink('https://www.instagram.com/back_zeveridge/'),
    github: siteLink('https://github.com/zbeve'),
    linkedin: siteLink('https://www.linkedin.com/in/zackbeveridge/'),
    accent: text.transform(value => value || '#A259FF').pipe(z.enum(['#A259FF', '#B347FF', '#8F5CFF', '#F2EFE6'])),
  }).superRefine((settings, ctx) => {
    for (const [image, alt] of [['heroImage', 'heroAlt'], ['portrait', 'portraitAlt']] as const) {
      if (settings[image] && !settings[alt]) ctx.addIssue({ code: 'custom', path: [alt], message: `Add alt text for ${image}` });
    }
  }),
});

export const collections = { projects, shots, site };
