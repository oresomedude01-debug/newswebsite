import Image from 'next/image';
import Link from 'next/link';
import { urlFor } from '@/lib/sanity/image';

interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  mainImage: any;
  excerpt: string;
  publishedAt: string;
  categories?: { title: string }[];
}

export function HeroNews({ mainPost, supportingPosts }: { mainPost: Post; supportingPosts: Post[] }) {
  if (!mainPost) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 editorial-border-dark pb-8">
      {/* Main Headline (8 columns on large screens) */}
      <div className="lg:col-span-8 group">
        <Link href={`/article/${mainPost.slug.current}`} className="flex flex-col gap-4">
          <div className="relative aspect-video w-full overflow-hidden">
            <Image
              src={urlFor(mainPost.mainImage).url()}
              alt={mainPost.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
          </div>
          <div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-[0.95] group-hover:text-primary transition-colors">
              {mainPost.title}
            </h1>
            <p className="mt-4 text-lg text-foreground/80 font-editorial leading-relaxed max-w-3xl">
              {mainPost.excerpt}
            </p>
          </div>
        </Link>
      </div>

      {/* Supporting Stories (4 columns) */}
      <div className="lg:col-span-4 flex flex-col gap-6 lg:border-l border-border lg:pl-6">
        {supportingPosts.slice(0, 3).map((post, idx) => (
          <Link key={post._id} href={`/article/${post.slug.current}`} className="group flex flex-col gap-2">
            <div className="relative aspect-[3/2] w-full overflow-hidden">
              <Image
                src={urlFor(post.mainImage).url()}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <h3 className="text-xl font-bold leading-snug group-hover:text-primary transition-colors">
              {post.title}
            </h3>
            {idx < 2 && <div className="border-b border-border mt-2" />}
          </Link>
        ))}
      </div>
    </div>
  );
}
