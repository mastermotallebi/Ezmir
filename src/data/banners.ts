import type { CategoryId } from './categories';

import heroCordlessToolsImg from '../assets/images/hero_cordless_tools_1797232996486.jpg';
import cordlessDrillImg from '../assets/images/product_cordless_drill_1797232997253.jpg';
import impactDriverImg from '../assets/images/product_impact_driver_1797232997127.jpg';
import angleGrinderImg from '../assets/images/product_angle_grinder_1797232999135.jpg';
import circularSawImg from '../assets/images/product_circular_saw_1797232997299.jpg';
import batteryKitImg from '../assets/images/product_battery_charger_kit_1797232998859.jpg';
import rotaryHammerSvg from '../assets/images/product_rotary_hammer.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-cordless-workshop',
    eyebrow: 'عرضه تخصصی ابزارآلات شارژی در بازرگانی ازمیر',
    title: 'قدرت بدون سیم، اعتماد در هر پروژه',
    subtitle:
      'انواع دریل شارژی براشلس، ایمپکت درایور و تجهیزات کارگاهی از برندهای معتبر برای حرفه‌ای‌ها و مصارف خانگی',
    ctaLabel: 'بررسی ست کارگاهی ۱۸ ولت',
    targetProductId: 'ezmir-combo-workshop',
    image: heroCordlessToolsImg,
    gradientBg: 'from-[#f8f5ef] via-[#eef3ef] to-[#e4ece7]',
  },
  {
    id: 'slide-cutting-power',
    eyebrow: 'تجهیزات برش فلز و چوب',
    title: 'مینی فرز و اره گردبر شارژی',
    subtitle:
      'برش دقیق و سریع در پروژه‌های ساختمانی و کارگاه‌های نجاری بدون وابستگی به کابل و پریز برق',
    ctaLabel: 'مشاهده ابزارهای برش',
    targetCategory: 'cutting',
    image: angleGrinderImg,
    gradientBg: 'from-[#fdf5f3] via-[#f8ebe8] to-[#f1e1de]',
  },
  {
    id: 'slide-battery-ecosystem',
    eyebrow: 'انرژی پایدار در کارگاه',
    title: 'باتری‌های ۲۰ ولت ۵ آمپر و شارژر سریع',
    subtitle:
      'سلول‌های لیتیوم-یون پرظرفیت با نمایشگر میزان شارژ و حفاظت دمایی برای کار بی‌وقفه تکنسین‌ها',
    ctaLabel: 'مشاهده باتری و شارژرها',
    targetCategory: 'batteries',
    image: batteryKitImg,
    gradientBg: 'from-[#f1f6f3] via-[#e7f0eb] to-[#dce8e2]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-drills',
    tag: 'سوراخ‌کاری و پیچ‌بندی',
    title: 'دریل و پیچ‌گوشتی شارژی',
    subtitle: 'مدل‌های چکشی و براشلس',
    categoryId: 'drills',
    image: cordlessDrillImg,
    surfaceGradient: 'from-[#fdf3f1] via-[#fae7e4] to-[#f5dad6]',
  },
  {
    id: 'quad-cutting',
    tag: 'برش دقیق و سریع',
    title: 'مینی فرز و اره گردبر',
    subtitle: 'ویژه آهنگری و نجاری',
    categoryId: 'cutting',
    image: circularSawImg,
    surfaceGradient: 'from-[#eff5f2] via-[#e4eee9] to-[#d8e7e0]',
  },
  {
    id: 'quad-industrial',
    tag: 'سنگین و پیمانکاری',
    title: 'تجهیزات صنعتی و بتن‌کن',
    subtitle: 'ابزارگیر SDS-Plus و پکیج‌ها',
    categoryId: 'industrial',
    image: rotaryHammerSvg,
    surfaceGradient: 'from-[#faf6ee] via-[#f3ecde] to-[#ebe1cf]',
  },
  {
    id: 'quad-batteries',
    tag: 'تأمین انرژی کارگاه',
    title: 'باتری لیتیومی و شارژر',
    subtitle: 'تک‌کاناله و دوقلوی سریع',
    categoryId: 'batteries',
    image: batteryKitImg,
    surfaceGradient: 'from-[#f2f5f3] via-[#e7ede9] to-[#dbe4df]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-makita', name: 'Makita', subtitle: 'ابزارآلات صنعتی و براشلس' },
  { id: 'b-dewalt', name: 'DeWalt', subtitle: 'دریل و ایمپکت‌های سنگین' },
  { id: 'b-bosch', name: 'Bosch', subtitle: 'سیستم حرفه‌ای ۱۸ ولت' },
  { id: 'b-milwaukee', name: 'Milwaukee', subtitle: 'تجهیزات پیمانکاری M18' },
  { id: 'b-metabo', name: 'Metabo', subtitle: 'مینی فرز و مهندسی آلمان' },
  { id: 'b-hikoki', name: 'HiKOKI', subtitle: 'ابزارهای چندولتاژ کارگاهی' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-ronix', name: 'Ronix', subtitle: 'تنوع کامل شارژی و برقی' },
  { id: 'b-arva', name: 'Arva', subtitle: 'ابزارآلات کارگاهی و صنعتی' },
  { id: 'b-total', name: 'TOTAL', subtitle: 'پلتفرم یکپارچه ۲۰ ولت' },
  { id: 'b-ingco', name: 'INGCO', subtitle: 'ابزارهای فنی و اقتصادی' },
  { id: 'b-crown', name: 'CROWN', subtitle: 'دریل و تجهیزات برش' },
  { id: 'b-stanley', name: 'STANLEY', subtitle: 'ابزار دستی و جعبه‌ابزار' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-drills',
    title: 'دریل‌های چکشی و ایمپکت درایورها',
    subtitle: 'موتورهای براشلس پرقدرت برای صنعتگران و نصب',
    categoryId: 'drills',
    image: impactDriverImg,
  },
  {
    id: 'spot-cutting',
    title: 'ابزارهای برش؛ مینی فرز و اره گردبر',
    subtitle: 'آزادی عمل کامل در کارگاه چوب و فلز بدون سیم برق',
    categoryId: 'cutting',
    image: angleGrinderImg,
  },
];
