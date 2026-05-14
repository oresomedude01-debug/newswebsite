import Image from 'next/image';
import Link from 'next/link';
import { urlFor } from '@/lib/sanity/image';

interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  mainImage: any;
  categories?: { title: string }[];
}

export function NewsGrid({ title, posts }: { title: string, posts: Post[] }) {
  if (!posts || posts.length === 0) return null;

  return (
    <section className="mb-12">
      <h3 className="section-title">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {posts.map((post) => (
          <Link key={post._id} href={`/article/${post.slug.current}`} className="group flex flex-col gap-3">
            <div className="relative aspect-video w-full overflow-hidden">
              <Image
                src={urlFor(post.mainImage).url()}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            {post.categories && post.categories.length > 0 && (
              <span className="text-xs font-bold uppercase text-accent tracking-widest">
                {post.categories[0].title}
              </span>
            )}
            <h4 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">
              {post.title}
            </h4>
          </Link>
        ))}
      </div>
    </section>
  );
}
