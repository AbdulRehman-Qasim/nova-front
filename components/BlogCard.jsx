import Link from 'next/link';
import Image from 'next/image';

export default function BlogCard({ post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="block overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5">
      <Image src={post.image} alt={post.title} width={1200} height={800} sizes="(max-width: 1024px) 100vw, 33vw" className="h-48 w-full object-cover" />
      <div className="p-4">
        <div className="text-xs text-slate-600 dark:text-gray-400">{post.category} • {post.readingTime} min read</div>
        <h3 className="mt-1 text-slate-900 dark:text-white">{post.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-gray-400">{post.excerpt}</p>
      </div>
    </Link>
  );
}
