export type Role = 'super_admin' | 'admin' | 'editor';
export type PostStatus = 'draft' | 'published' | 'archived';
export type ProjectStatus = 'draft' | 'ongoing' | 'completed' | 'archived';
export type DomainCategory = 'Santé & Nutrition' | 'Eau, Hygiène & WASH' | 'Mobilisation & Protection';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  role: Role;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  created_at: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  cover_image?: string;
  gallery?: string[];
  category_id?: string;
  author_id?: string;
  status: PostStatus;
  is_featured: boolean;
  views_count: number;
  published_at?: string;
  created_at: string;
  updated_at: string;
  // Joins
  category?: Category;
  author?: Profile;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  cover_image?: string;
  domain: DomainCategory;
  location?: string;
  period?: string;
  status: ProjectStatus;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  slug: string;
  description?: string;
  cover_image?: string;
  created_at: string;
  media_count?: number;
}

export interface GalleryMedia {
  id: string;
  album_id?: string;
  title: string;
  url: string;
  media_type: 'image' | 'video';
  caption?: string;
  created_at: string;
  album?: GalleryAlbum;
}

export interface Partner {
  id: string;
  name: string;
  logo_url?: string;
  website_url?: string;
  description?: string;
  status: 'active' | 'inactive';
  display_order: number;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  is_read: boolean;
  is_archived: boolean;
  created_at: string;
}

export interface Dirigeant {
  id: string;
  name: string;
  role: string;
  highlight: string;
  description: string;
  image: string;
  order_index: number;
  created_at?: string;
}
