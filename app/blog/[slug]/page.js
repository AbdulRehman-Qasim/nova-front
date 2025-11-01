import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blog } from '@/data/blog';

export function generateStaticParams() {
  return blog.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const post = blog.find(p => p.slug === params.slug);
  return { title: post ? post.title : 'Blog', description: post?.excerpt };
}

export default function BlogDetails({ params }) {
  const post = blog.find(p => p.slug === params.slug);
  if (!post) return notFound();

  return (
    <main className="container mx-auto px-4 py-16">
      <div className="mb-4 text-sm text-gray-400"><Link href="/blog">← Back to blog</Link></div>
      <h1 className="text-3xl md:text-4xl">{post.title}</h1>
      <div className="mt-1 text-sm text-gray-400">{post.category} • {post.readingTime} min read</div>
      <Image src={post.image} alt={post.title} width={1600} height={900} className="mt-6 h-[420px] w-full rounded-2xl object-cover" />
      <article className="mt-8 max-w-none leading-relaxed">
        <h2 className="text-2xl">Introduction</h2>
        <p className="mt-2 text-gray-400">{post.excerpt}</p>
        <h3 className="mt-6 text-xl">Deep dive</h3>
        <p className="mt-2 text-gray-400">{post.content}</p>
      </article>
      <div className="mt-8 flex gap-3 text-sm text-slate-600 dark:text-gray-400">
        <span>Share:</span>
        <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent('https://nova-front.example.com/blog/'+post.slug)}`} target="_blank" rel="noopener" className="hover:text-slate-900 dark:hover:text-white">Twitter</a>
        <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://nova-front.example.com/blog/'+post.slug)}`} target="_blank" rel="noopener" className="hover:text-slate-900 dark:hover:text-white">LinkedIn</a>
      </div>
    </main>
  );
}
