export type CategoryId =
  | 'all'
  | 'drills'
  | 'cutting'
  | 'industrial'
  | 'batteries'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه ابزارآلات',
    shortTitle: 'همه',
    description: 'نمایش تمام ابزارآلات شارژی، تجهیزات برش و لوازم جانبی در پیش‌نمایش بازرگانی ازمیر',
  },
  {
    id: 'drills',
    title: 'دریل و پیچ‌گوشتی شارژی',
    shortTitle: 'دریل شارژی',
    description: 'دریل‌های چکشی براشلس، ایمپکت درایورها و پیچ‌گوشتی‌های شارژی خانگی و کارگاهی',
  },
  {
    id: 'cutting',
    title: 'ابزارهای برش و فرز',
    shortTitle: 'برش و فرز',
    description: 'مینی فرز شارژی، اره گردبر نجاری و اره عمودبر با تیغه‌های دقیق',
  },
  {
    id: 'industrial',
    title: 'تجهیزات صنعتی',
    shortTitle: 'تجهیزات صنعتی',
    description: 'بتن‌کن شارژی، ست‌های کارگاهی پیمانکاری و ابزارهای سنگین',
  },
  {
    id: 'batteries',
    title: 'باتری و شارژر',
    shortTitle: 'باتری و شارژر',
    description: 'پک‌های باتری لیتیوم-یون ۱۸ و ۲۰ ولت و شارژرهای سریع تک‌کاناله و دوقلو',
  },
  {
    id: 'accessories',
    title: 'مته و لوازم جانبی',
    shortTitle: 'لوازم جانبی',
    description: 'ست‌های مته کبالت و الماسه، سری پیچ‌گوشتی S2 و کیف‌های برزنتی ابزار',
  },
];
