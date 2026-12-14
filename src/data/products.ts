import type { CategoryId } from './categories';

import heroCordlessToolsImg from '../assets/images/hero_cordless_tools_1797232996486.jpg';
import cordlessDrillImg from '../assets/images/product_cordless_drill_1797232997253.jpg';
import impactDriverImg from '../assets/images/product_impact_driver_1797232997127.jpg';
import angleGrinderImg from '../assets/images/product_angle_grinder_1797232999135.jpg';
import circularSawImg from '../assets/images/product_circular_saw_1797232997299.jpg';
import batteryKitImg from '../assets/images/product_battery_charger_kit_1797232998859.jpg';
import rotaryHammerSvg from '../assets/images/product_rotary_hammer.svg';
import jigsawCordlessSvg from '../assets/images/product_jigsaw_cordless.svg';
import screwdriverCompactSvg from '../assets/images/product_screwdriver_compact.svg';
import drillBitsSetSvg from '../assets/images/product_drill_bits_set.svg';
import toolBagProSvg from '../assets/images/product_tool_bag_pro.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'ezmir-drill-bl20',
    title: 'دریل پیچ‌گوشتی چکشی شارژی براشلس ۲۰ ولت (نمونه کارگاهی)',
    englishModel: 'BL-20V Hammer Drill',
    brandName: 'سری صنعتی',
    categoryId: 'drills',
    categoryLabel: 'دریل و پیچ‌گوشتی شارژی',
    image: cordlessDrillImg,
    gallery: [cordlessDrillImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'دریل شارژی سه‌نظام ۱۳ میلی‌متری فلزی با موتور بدون ذغال، گیربکس دو سرعته و قابلیت چکشی.',
    fullDescription:
      'این محصول نمونه برای نمایش ساختار انتخاب پکیج باتری و مشخصات فنی در فروشگاه بازرگانی ازمیر طراحی شده است. موتور براشلس کم‌مصرف، بدنه ارگونومیک با روکش ضدلغزش و کنترل گشتاور دقیق آن را برای نصب کابینت، سازه‌های فلزی و کارهای روزمره مناسب می‌سازد.',
    variants: [
      {
        id: 'drill-bl20-dual4a',
        label: 'پکیج کامل · دو باتری ۴ آمپر + شارژر',
        colorName: 'آبی صنعتی و مشکی',
        colorHex: '#2c6e85',
        optionGroupLabel: 'پکیج باتری و لوازم',
        optionValue: '20V · 2x 4.0Ah + کیف BMC',
        price: 7850000,
        originalPrice: 8600000,
        stock: 8,
        image: cordlessDrillImg,
      },
      {
        id: 'drill-bl20-single2a',
        label: 'پکیج اقتصادی · تک باتری ۲ آمپر',
        colorName: 'آبی صنعتی و مشکی',
        colorHex: '#2c6e85',
        optionGroupLabel: 'پکیج باتری و لوازم',
        optionValue: '20V · 1x 2.0Ah',
        price: 5950000,
        originalPrice: 6450000,
        stock: 11,
        image: cordlessDrillImg,
      },
      {
        id: 'drill-bl20-bare',
        label: 'بدنه تنها · بدون باتری و شارژر',
        colorName: 'آبی صنعتی و مشکی',
        colorHex: '#1e293b',
        optionGroupLabel: 'پکیج باتری و لوازم',
        optionValue: '20V · بدنه تنها (Solo)',
        price: 4250000,
        stock: 0,
        image: cordlessDrillImg,
      },
    ],
    specs: [
      { label: 'نوع موتور', value: 'براشلس (بدون ذغال) ۲۰ ولت — نمونه' },
      { label: 'حداکثر گشتاور', value: '۶۵ نیوتن‌متر با ترکمتر ۲۱+۳ حالته' },
      { label: 'سه‌نظام', value: '۱۳ میلی‌متری تمام فلزی اتوماتیک قفل‌دار' },
      { label: 'سرعت در حالت بی‌باری', value: '۰ تا ۵۰۰ / ۰ تا ۱۸۰۰ دور در دقیقه' },
      { label: 'ظرفیت سوراخ‌کاری نمونه', value: 'چوب ۳۸ میلی‌متر · فلز ۱۳ میلی‌متر · مصالح ۱۳ میلی‌متر' },
    ],
    faqs: [
      {
        question: 'تفاوت پکیج تک باتری و دو باتری در چیست؟',
        answer:
          'در پروژه‌های مداوم پیمانکاری و نجاری، وجود باتری دوم ۴ آمپر باعث می‌شود حین شارژ یکی از باتری‌ها کار متوقف نشود؛ برای استفاده خانگی تک باتری ۲ آمپر سبک‌تر و به‌صرفه‌تر است.',
      },
      {
        question: 'آیا مشخصات و موجودی این صفحه قطعی است؟',
        answer:
          'خیر، این داده‌ها جهت پیش‌نمایش فروشگاه بازرگانی ازمیر درج شده‌اند. برای استعلام مدل‌های موجود واقعی و قیمت روز با شماره فروشگاه تماس بگیرید.',
      },
    ],
  },
  {
    id: 'ezmir-impact-18v',
    title: 'ایمپکت درایور شارژی ۱۸ ولت براشلس با درایو شش‌گوش',
    englishModel: 'ID-18V Brushless Impact',
    brandName: 'سری کارگاهی',
    categoryId: 'drills',
    categoryLabel: 'دریل و پیچ‌گوشتی شارژی',
    image: impactDriverImg,
    gallery: [impactDriverImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'پیچ‌گوشتی ضربه‌ای با گشتاور بالا برای باز و بسته کردن پیچ‌های بلند، پیچ‌های خودکار و کارهای نصب.',
    fullDescription:
      'ایمپکت درایور ۱۸ ولت با طول بدنه کوتاه، دسترسی راحت در فضاهای تنگ کابینت و اسکلت فلزی را فراهم می‌کند. مکانیزم ضربه دورانی فشار مچ دست را به حداقل می‌رساند.',
    variants: [
      {
        id: 'impact-18v-2x4a',
        label: 'دو باتری ۴ آمپر ۱۸ ولت',
        colorName: 'زرد صنعتی و مشکی',
        colorHex: '#d99b1e',
        optionGroupLabel: 'پکیج تغذیه',
        optionValue: '18V · 2x 4.0Ah',
        price: 7200000,
        originalPrice: 7950000,
        stock: 6,
        image: impactDriverImg,
      },
      {
        id: 'impact-18v-1x4a',
        label: 'تک باتری ۴ آمپر ۱۸ ولت',
        colorName: 'زرد صنعتی و مشکی',
        colorHex: '#d99b1e',
        optionGroupLabel: 'پکیج تغذیه',
        optionValue: '18V · 1x 4.0Ah',
        price: 5850000,
        stock: 9,
        image: impactDriverImg,
      },
    ],
    specs: [
      { label: 'ابزارگیر', value: 'شش‌گوش ۱/۴ اینچ (۶.۳۵ میلی‌متر) ضامن‌دار' },
      { label: 'حداکثر گشتاور نمونه', value: '۱۸۰ نیوتن‌متر' },
      { label: 'نرخ ضربه', value: '۰ تا ۳۶۰۰ ضربه در دقیقه' },
      { label: 'تنظیم سرعت', value: '۳ حالته الکترونیکی + کلید چپ‌گرد/راست‌گرد' },
    ],
    faqs: [
      {
        question: 'چه زمانی ایمپکت درایور بهتر از دریل معمولی عمل می‌کند؟',
        answer:
          'برای بستن پیچ‌های بلند چوب، پیچ‌های سرمته ورق‌کاری و کارهای پیاپی نصب، ایمپکت بدون هرز کردن گل پیچ سرعت و گشتاور بالاتری ارائه می‌دهد.',
      },
    ],
  },
  {
    id: 'ezmir-grinder-115',
    title: 'مینی فرز شارژی براشلس ۱۱۵ میلی‌متر با حفاظ ایمنی و دسته کمکی',
    englishModel: 'AG-115 Cordless Grinder',
    brandName: 'سری صنعتی',
    categoryId: 'cutting',
    categoryLabel: 'ابزارهای برش و فرز',
    image: angleGrinderImg,
    gallery: [angleGrinderImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 3,
    shortDescription:
      'مینی فرز شارژی با استارت نرم، قفل شفت، حفاظ قابل تنظیم و مناسب برش فلز و سنگ در ارتفاع.',
    fullDescription:
      'مینی فرز شارژی یک ابزار کلیدی برای آهنگری، لوله‌کشی، برق‌کاری و پروژه‌های ساختمانی بدون دسترسی به برق است. بدنه باریک و دسته جانبی ضدلرزش کنترل دستگاه را حین برش افزایش می‌دهد.',
    variants: [
      {
        id: 'grinder-115-5a',
        label: 'صفحه ۱۱۵ میلی‌متر · دو باتری ۵ آمپر',
        colorName: 'قرمز صنعتی و ذغالی',
        colorHex: '#b92b2c',
        optionGroupLabel: 'قطر صفحه برش',
        optionValue: '115mm · 2x 5.0Ah',
        price: 8900000,
        originalPrice: 9800000,
        stock: 7,
        image: angleGrinderImg,
      },
      {
        id: 'grinder-125-5a',
        label: 'صفحه ۱۲۵ میلی‌متر · دو باتری ۵ آمپر',
        colorName: 'قرمز صنعتی و ذغالی',
        colorHex: '#b92b2c',
        optionGroupLabel: 'قطر صفحه برش',
        optionValue: '125mm · 2x 5.0Ah',
        price: 9450000,
        stock: 4,
        image: angleGrinderImg,
      },
    ],
    specs: [
      { label: 'قطر صفحه قابل نصب', value: '۱۱۵ یا ۱۲۵ میلی‌متر (بسته به نسخه)' },
      { label: 'سرعت گردش آزاد', value: '۸۵۰۰ دور در دقیقه' },
      { label: 'رزوه شفت', value: 'M14 استاندارد' },
      { label: 'امکانات حفاظتی نمونه', value: 'ترمز الکترونیکی صفحه و محافظ اضافه‌بار' },
    ],
    faqs: [
      {
        question: 'برای مینی فرز شارژی چه آمپری از باتری پیشنهاد می‌شود؟',
        answer:
          'به دلیل جریان کشی بالای فرز هنگام برش، استفاده از باتری‌های ۴ یا ۵ آمپر ساعت راندمان و مدت کارکرد بسیار بهتری دارد.',
      },
    ],
  },
  {
    id: 'ezmir-circular-saw-185',
    title: 'اره گردبر شارژی ۱۸ ولت با تیغه الماسه ۱۸۵ میلی‌متر',
    englishModel: 'CS-185 Wood Saw',
    brandName: 'سری نجاری',
    categoryId: 'cutting',
    categoryLabel: 'ابزارهای برش و فرز',
    image: circularSawImg,
    gallery: [circularSawImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'اره گردبر دقیق برای برش الوار، ام‌دی‌اف و صفحات چوبی با کفی آلومینیومی و تنظیم زاویه ۴۵ درجه.',
    fullDescription:
      'اره گردبر ۱۸ ولت با تیغه کاربید ۲۴ دندانه و گونیای خط‌کش موازی، برش‌های صاف و طولی را در کارگاه نجاری و محل نصب پروژه بدون نیاز به سیم برق ممکن می‌سازد.',
    variants: [
      {
        id: 'saw-185-2x5a',
        label: 'با دو باتری ۵ آمپر و تیغه کاربید',
        colorName: 'سبز جنگلی و نقره‌ای',
        colorHex: '#2f6b4f',
        optionGroupLabel: 'پکیج عرضه',
        optionValue: '185mm · 2x 5.0Ah',
        price: 10800000,
        originalPrice: 11900000,
        stock: 5,
        image: circularSawImg,
      },
      {
        id: 'saw-185-solo',
        label: 'بدنه تنها همراه تیغه ۱۸۵ میلی‌متر',
        colorName: 'سبز جنگلی و نقره‌ای',
        colorHex: '#2f6b4f',
        optionGroupLabel: 'پکیج عرضه',
        optionValue: '185mm · بدنه تنها',
        price: 6900000,
        stock: 8,
        image: circularSawImg,
      },
    ],
    specs: [
      { label: 'قطر تیغه', value: '۱۸۵ میلی‌متر (۷-۱/۴ اینچ) با ۲۴ دندانه کاربید' },
      { label: 'عمق برش در ۹۰ درجه', value: 'تا ۶۴ میلی‌متر' },
      { label: 'تنظیم زاویه', value: '۰ تا ۴۵ درجه برای برش فارسی' },
      { label: 'جنس کفی', value: 'آلومینیوم ریخته‌گری شده مقاوم' },
    ],
    faqs: [
      {
        question: 'آیا برای برش ام‌دی‌اف روکش‌دار هم قابل استفاده است؟',
        answer:
          'بله، با نصب تیغه دندانه‌ریز ۴۸ یا ۶۰ دندانه مخصوص MDF می‌توانید برش‌های بدون لب‌پریدگی انجام دهید.',
      },
    ],
  },
  {
    id: 'ezmir-battery-kit-5a',
    title: 'پک دوتایی باتری لیتیوم ۲۰ ولت و شارژر سریع دوقلو',
    englishModel: 'DualCharge 20V 5.0Ah Kit',
    brandName: 'تغذیه و انرژی',
    categoryId: 'batteries',
    categoryLabel: 'باتری و شارژر',
    image: batteryKitImg,
    gallery: [batteryKitImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ایستگاه شارژ هم‌زمان دو باتری کشویی همراه با دو باتری ۲۰ ولت دارای نشانگر میزان شارژ.',
    fullDescription:
      'این پک تغذیه برای کارگاه‌هایی که به‌طور پیوسته از دریل، فرز و اره شارژی استفاده می‌کنند طراحی شده تا در زمان توقف پروژه هیچ کمبود انرژی رخ ندهد.',
    variants: [
      {
        id: 'bat-kit-5a-dual',
        label: 'دو باتری ۵ آمپر + شارژر دوقلو',
        colorName: 'ذغالی و طوسی صنعتی',
        colorHex: '#334155',
        optionGroupLabel: 'ظرفیت باتری',
        optionValue: '2x 20V 5.0Ah + Dual Charger',
        price: 4950000,
        originalPrice: 5500000,
        stock: 14,
        image: batteryKitImg,
      },
      {
        id: 'bat-kit-4a-single',
        label: 'دو باتری ۴ آمپر + شارژر استاندارد',
        colorName: 'ذغالی و طوسی صنعتی',
        colorHex: '#475569',
        optionGroupLabel: 'ظرفیت باتری',
        optionValue: '2x 20V 4.0Ah + Single Charger',
        price: 3850000,
        stock: 18,
        image: batteryKitImg,
      },
    ],
    specs: [
      { label: 'نوع سلول', value: 'لیتیوم-یون (Li-Ion) ۲۰ ولت با مدیریت دما' },
      { label: 'نشانگر شارژ', value: 'LED چهار مرحله‌ای روی بدنه هر باتری' },
      { label: 'جریان خروجی شارژر', value: '۴.۰ آمپر در هر کانال به‌صورت مجزا' },
    ],
    faqs: [
      {
        question: 'آیا باتری‌های ۲۰ ولت برندهای مختلف با هم قابل استفاده‌اند؟',
        answer:
          'خیر، فرم ریل و پین‌های اتصال هر برند اختصاصی است؛ هنگام خرید باتری یدک باید سازگاری با پلتفرم همان برند بررسی شود.',
      },
    ],
  },
  {
    id: 'ezmir-rotary-hammer-26',
    title: 'بتن‌کن شارژی سه‌کاره SDS-Plus با انرژی ضربه ۲.۶ ژول',
    englishModel: 'RH-26 SDS-Plus Cordless',
    brandName: 'سری سنگین',
    categoryId: 'industrial',
    categoryLabel: 'تجهیزات صنعتی',
    image: rotaryHammerSvg,
    gallery: [rotaryHammerSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'چکش تخریب و سوراخ‌کاری سه‌حالته مناسب تأسیسات، نصب رول‌بولت و سوراخ‌کاری بتن مسلح.',
    fullDescription:
      'بتن‌کن شارژی ۲۶ میلی‌متری با سه عملکرد سوراخ‌کاری ساده، سوراخ‌کاری چکشی و قلم‌زنی، گزینه‌ای حرفه‌ای برای نصابان تأسیسات، برق‌کاران و پیمانکاران ساختمانی است.',
    variants: [
      {
        id: 'rh26-kit-5a',
        label: 'همراه دو باتری ۵ آمپر و مته‌های چهارشیار',
        colorName: 'قرمز صنعتی',
        colorHex: '#c82829',
        optionGroupLabel: 'پکیج فروش',
        optionValue: '20V · 2.6J + 2x 5.0Ah',
        price: 11400000,
        originalPrice: 12300000,
        stock: 5,
        image: rotaryHammerSvg,
      },
      {
        id: 'rh26-solo',
        label: 'بدنه تنها همراه دسته جانبی و خط‌کش عمق',
        colorName: 'قرمز صنعتی',
        colorHex: '#c82829',
        optionGroupLabel: 'پکیج فروش',
        optionValue: '20V · 2.6J (بدنه تنها)',
        price: 7600000,
        stock: 7,
        image: rotaryHammerSvg,
      },
    ],
    specs: [
      { label: 'ابزارگیر', value: 'چهارشیار SDS-Plus' },
      { label: 'قدرت هر ضربه', value: '۲.۶ ژول' },
      { label: 'عملکردها', value: '۳ کاره (دریل ساده / دریل چکشی / تخریب سبک)' },
      { label: 'حداکثر قطر مته در بتن', value: '۲۶ میلی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا برای تخریب کاشی و شیارزنی سبک مناسب است؟',
        answer:
          'بله، در حالت قلم‌زنی برای کندن کاشی، گچ‌بری و شیارهای تأسیساتی سبک عملکرد مناسبی دارد.',
      },
    ],
  },
  {
    id: 'ezmir-jigsaw-wood',
    title: 'اره عمودبر (چکشی) شارژی ۱۸ ولت با برش پاندولی ۴ حالته',
    englishModel: 'JS-18V Orbital Jigsaw',
    brandName: 'سری نجاری',
    categoryId: 'cutting',
    categoryLabel: 'ابزارهای برش و فرز',
    image: jigsawCordlessSvg,
    gallery: [jigsawCordlessSvg],
    hasVariants: false,
    bestSellerRank: 7,
    shortDescription:
      'عمودبر خوش‌دست برای برش‌های منحنی و قوس‌دار در چوب، MDF و ورق‌های آلومینیومی.',
    fullDescription:
      'اره عمودبر شارژی با سیستم تعویض سریع تیغه بدون آچار و کفی زاویه‌گیر، سرعت و ظرافت برش در کارهای دکوراسیون و کابینت‌سازی را افزایش می‌دهد.',
    variants: [
      {
        id: 'jigsaw-18v-std',
        label: '۱۸ ولت · همراه باتری ۴ آمپر و ۳ عدد تیغه',
        colorName: 'سبز کارگاهی و مشکی',
        colorHex: '#2f6b4f',
        optionGroupLabel: 'تغذیه',
        optionValue: '18V · 1x 4.0Ah',
        price: 6250000,
        stock: 9,
        image: jigsawCordlessSvg,
      },
    ],
    specs: [
      { label: 'کورس حرکت تیغه', value: '۲۶ میلی‌متر' },
      { label: 'تنظیم حرکت پاندولی', value: '۴ حالته برای برش نرم تا سریع' },
      { label: 'ظرفیت برش چوب', value: 'تا ۹۰ میلی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'ezmir-screwdriver-36v',
    title: 'پیچ‌گوشتی شارژی ۳.۶ ولت خانگی و تکنسین با درگاه USB-C',
    englishModel: 'SD-3.6V Pocket Driver',
    brandName: 'کاربری خانگی و فنی',
    categoryId: 'drills',
    categoryLabel: 'دریل و پیچ‌گوشتی شارژی',
    image: screwdriverCompactSvg,
    gallery: [screwdriverCompactSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 8,
    shortDescription:
      'پیچ‌گوشتی سبک و جمع‌وجور مناسب تعمیرات لوازم خانگی، تابلو برق، مونتاژ مبلمان و مصارف منزل.',
    fullDescription:
      'با وزن سبک، کلاچ قابل تنظیم جهت جلوگیری از آسیب به رزوه پیچ‌های ظریف و شارژ آسان از طریق کابل USB-C، انتخابی کاربردی برای تعمیرکاران و جعبه ابزار منزل است.',
    variants: [
      {
        id: 'sd36-kit',
        label: 'همراه کیف پارچه‌ای و ۱۲ عدد سری Cr-V',
        colorName: 'قرمز و ذغالی',
        colorHex: '#c82829',
        optionGroupLabel: 'پکیج لوازم',
        optionValue: '3.6V · 12-Piece Bit Set',
        price: 1650000,
        originalPrice: 1920000,
        stock: 22,
        image: screwdriverCompactSvg,
      },
      {
        id: 'sd36-basic',
        label: 'نسخه پایه با ۲ عدد سری دوسو و چهارسو',
        colorName: 'قرمز و ذغالی',
        colorHex: '#1e293b',
        optionGroupLabel: 'پکیج لوازم',
        optionValue: '3.6V · Basic',
        price: 1380000,
        stock: 15,
        image: screwdriverCompactSvg,
      },
    ],
    specs: [
      { label: 'باتری داخلی', value: '۳.۶ ولت لیتیوم ۲۰۰۰ میلی‌آمپر ساعت' },
      { label: 'حداکثر گشتاور', value: '۶ نیوتن‌متر (کلاچ ۶ حالته)' },
      { label: 'درگاه شارژ', value: 'USB Type-C' },
    ],
    faqs: [
      {
        question: 'آیا برای سوراخ‌کاری دیوار هم مناسب است؟',
        answer:
          'خیر، این دستگاه مخصوص باز و بسته کردن پیچ‌های خانگی، تابلو برق و مونتاژ قطعات است؛ برای سوراخ‌کاری دیوار به دریل چکشی نیاز دارید.',
      },
    ],
  },
  {
    id: 'ezmir-bits-set-42',
    title: 'ست ۴۲ پارچه مته کبالت، الماسه و سری پیچ‌گوشتی صنعتی S2',
    englishModel: 'ProBit 42-Piece Set',
    brandName: 'لوازم جانبی صنعتی',
    categoryId: 'accessories',
    categoryLabel: 'مته و لوازم جانبی',
    image: drillBitsSetSvg,
    gallery: [drillBitsSetSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'مجموعه کامل مته‌های فلز، چوب و دیوار همراه با سری‌های ضربه‌خور و رابط مگنتی قفل‌دار.',
    fullDescription:
      'یک جعبه منظم و مقاوم شامل پرکاربردترین سایزهای مته و سری پیچ‌گوشتی ویژه دریل‌ها و ایمپکت‌های شارژی، طراحی‌شده برای جلوگیری از خوردگی نوک پیچ.',
    variants: [
      {
        id: 'bits-42',
        label: 'پکیج ۴۲ پارچه صنعتی با جعبه نشکن',
        colorName: 'ذغالی و قرمز',
        colorHex: '#1e293b',
        optionGroupLabel: 'تعداد قطعات',
        optionValue: '42 پارچه (HSS + سنگ + S2)',
        price: 1490000,
        originalPrice: 1750000,
        stock: 26,
        image: drillBitsSetSvg,
      },
      {
        id: 'bits-29',
        label: 'پکیج ۲۹ پارچه کاربردی',
        colorName: 'ذغالی و قرمز',
        colorHex: '#334155',
        optionGroupLabel: 'تعداد قطعات',
        optionValue: '29 پارچه',
        price: 1080000,
        stock: 19,
        image: drillBitsSetSvg,
      },
    ],
    specs: [
      { label: 'جنس سری پیچ‌گوشتی', value: 'فولاد سخت‌کاری‌شده S2 مقاوم در برابر ضربه' },
      { label: 'مته فلز', value: 'HSS-TiN روکش تیتانیوم سایز ۲ تا ۸ میلی‌متر' },
      { label: 'مته دیوار و مصالح', value: 'نوک تنگستن کاربید سایز ۴ تا ۱۰ میلی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'ezmir-tool-bag-pro',
    title: 'کیف ابزار برزنتی کارگاهی با کف قالب‌گیری شده ضدآب',
    englishModel: 'HeavyDuty Tote 45cm',
    brandName: 'تجهیزات کارگاه',
    categoryId: 'accessories',
    categoryLabel: 'مته و لوازم جانبی',
    image: toolBagProSvg,
    gallery: [toolBagProSvg],
    hasVariants: false,
    shortDescription:
      'کیف مهندسی مقاوم با ۱۲ جیب بیرونی، دسته فلزی روکش‌دار و فضای کافی برای دو ابزار شارژی.',
    fullDescription:
      'طراحی دهانه باز این کیف دسترسی سریع به دریل، باتری‌های یدک، متر و انبردست را در محیط پروژه آسان می‌کند و کف پلیمری سخت آن از نفوذ رطوبت جلوگیری می‌نماید.',
    variants: [
      {
        id: 'bag-45cm',
        label: 'سایز بزرگ ۴۵ سانتی‌متر',
        colorName: 'ذغالی و قرمز',
        colorHex: '#334155',
        optionGroupLabel: 'ابعاد',
        optionValue: '45 × 24 × 30 سانتی‌متر',
        price: 1850000,
        stock: 14,
        image: toolBagProSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'برزنت ضخیم ۱۶۸۰ دنیر دوخت دوبل' },
      { label: 'کفی', value: 'قالب پلی‌پروپیلن مقاوم در برابر رطوبت' },
      { label: 'تعداد جیب', value: '۱۲ جیب بیرونی + ۸ جایگاه داخلی' },
    ],
    faqs: [],
  },
  {
    id: 'ezmir-combo-workshop',
    title: 'پکیج دوتایی کارگاهی دریل چکشی و ایمپکت درایور ۱۸ ولت',
    englishModel: 'Ezmir Workshop Combo 18V',
    brandName: 'پکیج پیمانکاری',
    categoryId: 'industrial',
    categoryLabel: 'تجهیزات صنعتی',
    image: heroCordlessToolsImg,
    gallery: [heroCordlessToolsImg, cordlessDrillImg, impactDriverImg],
    hasVariants: true,
    shortDescription:
      'ست هماهنگ دریل سه‌نظام و ایمپکت درایور ۱۸ ولت همراه با دو باتری ۵ آمپر و باتری زاپاس.',
    fullDescription:
      'برای نصابان، نجاران و پیمانکارانی که هم به سوراخ‌کاری دقیق و هم به پیچ‌بندی سریع نیاز دارند، این پکیج دوتایی تمام ابزارهای اصلی را با یک پلتفرم باتری مشترک فراهم می‌کند.',
    variants: [
      {
        id: 'combo-18v-5a',
        label: 'دریل + ایمپکت + دو باتری ۵ آمپر',
        colorName: 'آبی استیل و مشکی',
        colorHex: '#254b62',
        optionGroupLabel: 'پکیج کارگاهی',
        optionValue: '2 Tools · 2x 5.0Ah',
        price: 14200000,
        originalPrice: 15600000,
        stock: 4,
        image: heroCordlessToolsImg,
      },
    ],
    specs: [
      { label: 'اقلام پکیج نمونه', value: '۱ عدد دریل چکشی ۱۳mm + ۱ عدد ایمپکت درایور ۱۸۰Nm' },
      { label: 'منبع تغذیه', value: 'دو عدد باتری لیتیوم ۱۸ ولت ۵ آمپر ساعت' },
      { label: 'کاربری پیشنهادی', value: 'کابینت‌سازی، نصابی صنعتی، پروژه‌های فنی' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
