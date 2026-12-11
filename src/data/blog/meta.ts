import type { BlogBlock, BlogPostFull } from './types';
import { blogPosts } from './posts';

const READ_MINUTE_BUCKETS = [4, 5, 6, 7, 8, 10, 12, 14] as const;
const MAX_READ_MINUTES = 14;
const WORDS_PER_MINUTE = 200;

function blockText(block: BlogBlock): string {
  switch (block.type) {
    case 'p':
    case 'h2':
    case 'h3':
      return block.text;
    case 'ul':
      return block.items.join(' ');
    case 'table':
      return [...block.headers, ...block.rows.flat()].join(' ');
    case 'cta':
      return `${block.title} ${block.text}`;
    case 'image':
      return block.caption ?? block.alt;
    default:
      return '';
  }
}

export function blogBodyWordCount(body: BlogBlock[]): number {
  const text = body
    .map(blockText)
    .join(' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
  if (!text) return 0;
  return text.split(' ').filter(Boolean).length;
}

export function postWordCount(
  post: BlogPostFull | { title?: string; desc?: string; body?: BlogBlock[]; faqs?: { q: string; a: string }[] },
): number {
  const parts = [post.title ?? '', post.desc ?? ''];
  if (post.body?.length) parts.push(post.body.map(blockText).join(' '));
  if ('faqs' in post && post.faqs?.length) {
    parts.push(post.faqs.map((f) => `${f.q} ${f.a}`).join(' '));
  }
  return blogBodyWordCount([{ type: 'p', text: parts.join(' ') } as BlogBlock]);
}

function snapToReadBucket(exactMinutes: number): number {
  let chosen: number = READ_MINUTE_BUCKETS[0];
  let best = Infinity;
  for (const bucket of READ_MINUTE_BUCKETS) {
    const dist = Math.abs(exactMinutes - bucket);
    if (dist < best || (dist === best && bucket < chosen)) {
      best = dist;
      chosen = bucket;
    }
  }
  return Math.min(chosen, MAX_READ_MINUTES);
}

/** Word-count tiers → allowed buckets (4–14); longer guides get higher minutes. */
function readBucketFromWordCount(words: number): number {
  if (words < 220) return 4;
  if (words < 310) return 5;
  if (words < 380) return 6;
  if (words < 430) return 7;
  if (words < 520) return 8;
  if (words < 700) return 10;
  if (words < 1200) return 12;
  return 14;
}

/** Proportional read minutes per slug — monotonic with word count, snapped to 4–14 bucket set. */
const READ_MINUTES_BY_SLUG: Map<string, number> = (() => {
  const map = new Map<string, number>();
  const indexable = blogPosts
    .filter((p) => !p.supportOf)
    .map((post) => ({ post, words: postWordCount(post) }))
    .filter((row) => row.words >= 80)
    .sort((a, b) => a.words - b.words);

  let prevBucket = READ_MINUTE_BUCKETS[0];

  for (let i = 0; i < indexable.length; i++) {
    const { post, words } = indexable[i]!;
    let bucket = readBucketFromWordCount(words);
    if (i > 0) {
      const prevWords = indexable[i - 1]!.words;
      if (words > prevWords && bucket < prevBucket) bucket = prevBucket;
    }
    bucket = Math.min(bucket, MAX_READ_MINUTES);
    map.set(post.slug, bucket);
    prevBucket = bucket;
  }

  for (const post of blogPosts) {
    if (map.has(post.slug)) continue;
    const words = postWordCount(post);
    if (words < 80) continue;
    map.set(post.slug, snapToReadBucket(words / WORDS_PER_MINUTE));
  }

  return map;
})();

/** Reading time from word count — buckets 4,5,6,7,8,10,12,14 min (max 14). */
export function getEffectiveReadTime(
  post: BlogPostFull | { slug?: string; readTime: string; body?: BlogBlock[]; title?: string; desc?: string; faqs?: { q: string; a: string }[] },
): string {
  const words = post.body?.length ? postWordCount(post) : 0;
  if (words < 80) return post.readTime;

  const fromSlug = 'slug' in post && post.slug ? READ_MINUTES_BY_SLUG.get(post.slug) : undefined;
  const mins =
    fromSlug ??
    Math.min(snapToReadBucket(words / WORDS_PER_MINUTE), MAX_READ_MINUTES);

  return `${mins} min read`;
}

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

function formatBlogDate(d: Date): string {
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

/** Staggered publish dates from Oct 2025 — spread by list order + length bias. */
const SCHEDULED_DATES = new Map<string, string>(
  blogPosts.map((post, index) => {
    const extra = Math.floor(blogBodyWordCount(post.body) / 900);
    const base = new Date(2025, 9, 12);
    base.setDate(base.getDate() + index * 3 + extra);
    return [post.slug, formatBlogDate(base)];
  }),
);

export function getEffectivePublishDate(post: BlogPostFull): string {
  return SCHEDULED_DATES.get(post.slug) ?? post.date;
}

export function getEffectiveReadMinutes(post: BlogPostFull): number {
  const match = getEffectiveReadTime(post).match(/(\d+)/);
  return match ? Number(match[1]) : 0;
}