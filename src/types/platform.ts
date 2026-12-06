import type { Timestamp } from 'firebase/firestore';

export type LayoutType =
  | 'profile'
  | 'media'
  | 'technical'
  | 'lifestyle'
  | 'hobbies'
  | 'social'
  | 'editorial'
  | 'gallery'
  | 'cinematic'
  | 'academic';

export type BlockType =
  | 'skill'
  | 'project'
  | 'experiment'
  | 'tech'
  | 'photo'
  | 'video'
  | 'timeline'
  | 'story'
  | 'hobby'
  | 'link'
  | 'achievement'
  | 'gear'
  | 'certification'
  | 'resource'
  | 'highlight';

export type ContentStatus = 'published' | 'draft' | 'scheduled';

export type ButtonStyle = 'solid' | 'outline' | 'minimal';
export type CardStyle = 'bordered' | 'elevated' | 'flat';
export type ContentWidth = 'narrow' | 'standard' | 'wide';

export interface ModeTheme {
  bgColor: string;
  surfaceColor: string;
  textColor: string;
  mutedTextColor: string;
  accentColor: string;
  borderColor: string;
  darkModeDefault: boolean;
  displayFont: string;
  bodyFont: string;
  buttonStyle: ButtonStyle;
  cardStyle: CardStyle;
  contentWidth: ContentWidth;
}

export interface ProfileMode {
  id: string;
  slug: string;
  name: string;
  shortLabel: string;
  tagline: string;
  description: string;
  icon: string;
  layoutType: LayoutType;
  order: number;
  isEnabled: boolean;
  isPublished: boolean;
  isFeatured: boolean;
  avatarUrl: string;
  coverImageUrl: string;
  ctaPrimaryLabel: string;
  ctaPrimaryUrl: string;
  ctaSecondaryLabel: string;
  ctaSecondaryUrl: string;
  theme: ModeTheme;
  visibleSections: string[];
  seoTitle: string;
  seoDescription: string;
  ownerUid: string;
  createdAt?: Timestamp | string;
  updatedAt?: Timestamp | string;
}

export interface ContentBlock {
  id: string;
  blockType: BlockType;
  title: string;
  subtitle: string;
  summary: string;
  category: string;
  status: ContentStatus;
  scheduledAt: string;
  isFeatured: boolean;
  isShared: boolean;
  modeIds: string[];
  order: number;
  imageUrl: string;
  externalUrl: string;
  demoUrl: string;
  docUrl: string;
  tags: string[];
  meta: Record<string, string>;
  ownerUid: string;
  createdAt?: Timestamp | string;
  updatedAt?: Timestamp | string;
}

export interface SiteSettings {
  ownerName: string;
  handle: string;
  headline: string;
  bio: string;
  location: string;
  publicContactEmail: string;
  featuredModeSlug: string;
  avatarUrl: string;
  resumeUrl: string;
  ownerUid: string;
  updatedAt?: Timestamp | string;
}

export interface AnalyticsEvent {
  id?: string;
  eventType: 'mode_view' | 'content_click';
  modeSlug: string;
  targetId: string;
  targetTitle: string;
  createdAt?: Timestamp | string;
}

export const ALL_SECTION_KEYS = [
  { key: 'hero', label: 'Compact Header' },
  { key: 'gallery', label: 'Photo & Visual Gallery' },
  { key: 'featured', label: 'Videos & Reels' },
  { key: 'projects', label: 'Projects & Tech Grid' },
  { key: 'hobbies', label: 'Hobbies Visual Grid' },
  { key: 'links', label: 'Direct Social Links' },
  { key: 'crossMode', label: 'Explore Other Categories' },
] as const;

export const ICON_OPTIONS = [
  'User',
  'Camera',
  'Cpu',
  'Heart',
  'Compass',
  'Share2',
  'Film',
  'Code2',
  'BookOpen',
  'Sparkles',
  'Layers',
] as const;

export const LAYOUT_OPTIONS: { value: LayoutType; label: string }[] = [
  { value: 'profile', label: 'Profile Summary (/)' },
  { value: 'media', label: 'Photography & Videography' },
  { value: 'technical', label: 'Projects & Tech' },
  { value: 'lifestyle', label: 'Personal Gallery' },
  { value: 'hobbies', label: 'Hobbies & Interests' },
  { value: 'social', label: 'Connect Links & QR' },
];

export const ADMIN_EMAIL = 'prolayjitbiswas14112004@gmail.com';

export function clampStr(value: string, maxLen: number): string {
  return (value ?? '').trim().slice(0, maxLen);
}

export function sanitizeSlug(value: string): string {
  const cleaned = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return cleaned || 'category';
}

export function sanitizeId(value: string): string {
  const cleaned = value
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  return cleaned || `item-${Date.now()}`;
}

export function sanitizeMeta(meta: Record<string, string>): Record<string, string> {
  const result: Record<string, string> = {};
  const entries = Object.entries(meta || {}).slice(0, 25);
  for (const [k, v] of entries) {
    const key = clampStr(k, 40);
    if (key) {
      result[key] = clampStr(String(v ?? ''), 300);
    }
  }
  return result;
}
