import { projects } from '@/data/projects';
import { blog } from '@/data/blog';

export default function sitemap() {
  const base = 'https://nova-front.example.com';
  const staticPages = ['', '/services', '/projects', '/about', '/blog', '/pricing', '/contact', '/careers'].map(p => ({ url: base + p, lastModified: new Date() }));
  const projectPages = projects.map(p => ({ url: `${base}/projects/${p.slug}`, lastModified: new Date() }));
  const blogPages = blog.map(p => ({ url: `${base}/blog/${p.slug}`, lastModified: new Date() }));
  return [...staticPages, ...projectPages, ...blogPages];
}
