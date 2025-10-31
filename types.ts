
export type Platform = 'Android' | 'iOS' | 'Web' | 'Desktop' | 'Google Play' | 'App Store';

export interface Resource {
  id: string;
  category: string;
  subCategory?: string;
  title: string;
  author?: string;
  description: string;
  link?: string;
  platforms?: Platform[];
}

export interface Category {
  name: string;
  subCategories?: string[];
}
