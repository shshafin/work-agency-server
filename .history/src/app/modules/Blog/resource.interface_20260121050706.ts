import { Model } from 'mongoose';

export type TBlog = {
  title: string;
  slug: string; // URL friendly title
  content: string; // Rich text content
  image: string; // Cloudinary image URL
  category: 'News' | 'Updates' | 'Guide' | 'Others';
  author: string; // Default: "Admin"
  isPublished: boolean;
  isDeleted: boolean;
};

export interface BlogModel extends Model<TBlog> {}
