import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'drill'
  | 'wrench'
  | 'disc'
  | 'saw'
  | 'battery'
  | 'hammer'
  | 'layers'
  | 'briefcase';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-drill-bl20',
    title: 'دریل براشلس',
    icon: 'drill',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'دریل چکشی ۲۰ ولت با موتور براشلس',
        caption:
          'سه‌نظام ۱۳ میلی‌متری فلزی و گشتاور ۶۵ نیوتن‌متر برای سوراخ‌کاری چوب، فلز و مصالح.',
        accentLabel: 'دریل و پیچ‌گوشتی',
        targetProductId: 'ezmir-drill-bl20',
        gradientClass: 'from-[#faf8f4] via-[#eef3ef] to-[#fbece9]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب پکیج تک باتری یا دو باتری ۴ آمپر',
        caption:
          'در صفحه محصول می‌توانید بر اساس نوع کاربری خانگی یا کارگاهی نسخه مناسب را بررسی کنید.',
        accentLabel: 'انتخاب پکیج',
        targetProductId: 'ezmir-drill-bl20',
        gradientClass: 'from-[#f4f7f5] via-[#e6efe9] to-[#faf6ef]',
      },
    ],
  },
  {
    id: 'story-impact',
    title: 'ایمپکت ۱۸ ولت',
    icon: 'wrench',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'پیچ‌بندی سریع با گشتاور ۱۸۰ نیوتن‌متر',
        caption:
          'مکانیزم ضربه‌ای برای بستن پیچ‌های بلند و پیچ‌های سرمته بدون فشار اضافی به مچ دست.',
        accentLabel: 'سری کارگاهی',
        targetProductId: 'ezmir-impact-18v',
        gradientClass: 'from-[#fbf7ef] via-[#f4ece0] to-[#f8f5ef]',
      },
    ],
  },
  {
    id: 'story-grinder',
    title: 'مینی فرز',
    icon: 'disc',
    slides: [
      {
        id: 'st-3-1',
        headline: 'مینی فرز شارژی ۱۱۵ و ۱۲۵ میلی‌متر',
        caption:
          'مجهز به ترمز الکترونیکی و استارت نرم برای برش ایمن فلز و پروفیل در کارگاه و ارتفاع.',
        accentLabel: 'ابزارهای برش',
        targetProductId: 'ezmir-grinder-115',
        gradientClass: 'from-[#fdf3f1] via-[#fae7e4] to-[#f8f5ef]',
      },
    ],
  },
  {
    id: 'story-saw',
    title: 'اره گردبر',
    icon: 'saw',
    slides: [
      {
        id: 'st-4-1',
        headline: 'برش دقیق نجاری با تیغه ۱۸۵ میلی‌متر',
        caption:
          'کفی آلومینیومی مستحکم و تنظیم زاویه ۴۵ درجه برای کارگاه‌های چوب و دکوراسیون.',
        accentLabel: 'نجاری و برش',
        targetProductId: 'ezmir-circular-saw-185',
        gradientClass: 'from-[#eff5f2] via-[#e3ede8] to-[#f8f5ef]',
      },
    ],
  },
  {
    id: 'story-battery',
    title: 'باتری ۵ آمپر',
    icon: 'battery',
    badge: 'پرکاربرد',
    slides: [
      {
        id: 'st-5-1',
        headline: 'پک دوگانه باتری ۲۰ ولت و شارژر سریع',
        caption:
          'نشانگر LED وضعیت شارژ و کنترل هوشمند حرارت سلول‌ها برای کار پیوسته در پروژه.',
        accentLabel: 'تغذیه و انرژی',
        targetProductId: 'ezmir-battery-kit-5a',
        gradientClass: 'from-[#f2f6f4] via-[#e7eeea] to-[#faf8f4]',
      },
    ],
  },
  {
    id: 'story-hammer',
    title: 'بتن‌کن شارژی',
    icon: 'hammer',
    slides: [
      {
        id: 'st-6-1',
        headline: 'چکش تخریب و بتن‌کن سه‌کاره SDS-Plus',
        caption:
          'قدرت ضربه ۲.۶ ژول برای سوراخ‌کاری بتن مسلح و نصب تأسیسات بدون نیاز به کابل.',
        accentLabel: 'تجهیزات صنعتی',
        targetProductId: 'ezmir-rotary-hammer-26',
        gradientClass: 'from-[#fdf3f1] via-[#f7e8e5] to-[#f3f5f3]',
      },
    ],
  },
  {
    id: 'story-bits',
    title: 'ست مته S2',
    icon: 'layers',
    slides: [
      {
        id: 'st-7-1',
        headline: 'ست ۴۲ پارچه مته و سری پیچ‌گوشتی صنعتی',
        caption:
          'ترکیب مته‌های HSS تیتانیوم، الماسه دیوار و سری‌های سخت‌کاری‌شده S2.',
        accentLabel: 'لوازم جانبی',
        targetProductId: 'ezmir-bits-set-42',
        gradientClass: 'from-[#f5f3ee] via-[#ebe7de] to-[#f8f7f4]',
      },
    ],
  },
  {
    id: 'story-bag',
    title: 'کیف ابزار',
    icon: 'briefcase',
    slides: [
      {
        id: 'st-8-1',
        headline: 'کیف برزنتی مهندسی با کف ضدآب',
        caption:
          'جایگاه مجزا برای دو دستگاه شارژی، باتری‌ها و ابزارهای دستی تکنسین‌ها.',
        accentLabel: 'نظم کارگاهی',
        targetProductId: 'ezmir-tool-bag-pro',
        gradientClass: 'from-[#eff4f1] via-[#e6ede9] to-[#faf8f4]',
      },
    ],
  },
];
