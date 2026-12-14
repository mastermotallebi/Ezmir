export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  competitiveEdge: string;
  address: string;
  phone: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'ezmir',
  persianName: 'بازرگانی ازمیر',
  latinName: 'Ezmir',
  domainTitle: 'فروش تخصصی ابزارآلات شارژی و تجهیزات صنعتی',
  slogan: 'قدرت بدون سیم، اعتماد در هر پروژه',
  description:
    'بازرگانی ازمیر عرضه‌کننده تخصصی انواع ابزارآلات شارژی شامل دریل شارژی، پیچ‌گوشتی شارژی، ابزارهای برش، تجهیزات صنعتی و لوازم جانبی ابزارآلات با تمرکز بر ارائه برندهای معتبر برای صنعتگران، تکنسین‌ها، پیمانکاران و کاربران خانگی.',
  competitiveEdge: 'عرضه تخصصی برندهای معتبر ابزارآلات شارژی',
  address: 'اصفهان، خیابان عبدالرزاق، نبش خیابان سنبلستان',
  phone: '03134719377',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه بازرگانی ازمیر؛ محصولات، قیمت‌ها و موجودی درج‌شده نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/317738082_1232604857324724_1731398429937218904_n_54357aae.jpg`,
  palette: {
    primary: '#d64231',
    primaryHover: '#b83222',
    primarySoft: 'rgba(214, 66, 49, 0.1)',
    secondary: '#3b6b5c',
    background: '#faf8f4',
    surface: '#ffffff',
    surfaceAlt: '#f2efe8',
    text: '#1c2421',
    muted: '#5c6662',
    border: '#e5e0d6',
    dark: '#2c4a42',
    darkElevated: '#36584f',
  },
  searchKeywords: [
    'دریل شارژی',
    'پیچ‌گوشتی شارژی',
    'مینی فرز شارژی',
    'اره گردبر',
    'بتن‌کن شارژی',
    'باتری و شارژر',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
