import type { ImageMetadata } from 'astro';
import { getCollection, getEntry } from 'astro:content';

const uploads = import.meta.glob<ImageMetadata>('/src/assets/uploads/**/*.{jpg,jpeg,png,webp,avif}', {
  eager: true, import: 'default',
});

const demoUploads = import.meta.env.MODE === 'demo'
  ? import.meta.glob<ImageMetadata>('/fixtures/uploads/**/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default' })
  : {};

export function imageFor(path: string, entry: string, field: string): ImageMetadata {
  const image = uploads[path] ?? demoUploads[path];
  if (!image) throw new Error(`${entry}: ${field} references a missing upload (${path})`);
  return image;
}

const newest = <T extends { id: string; data: { date: Date } }>(a: T, b: T) =>
  b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id);

export async function getProjects() {
  return (await getCollection('projects', ({ data }) => !data.draft)).sort(newest);
}

export async function getShots() {
  return (await getCollection('shots', ({ data }) => !data.draft)).sort(newest);
}

export async function getSettings() {
  const settings = await getEntry('site', 'settings');
  if (!settings) throw new Error('Missing src/content/site/settings.yml');
  return settings.data;
}
