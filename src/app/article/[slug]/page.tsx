import { client } from '@/lib/sanity/client';
import { POST_QUERY } from '@/lib/sanity/queries';
import { urlFor } from '@/lib/sanity/image';
import Header from '@/components/layout/Header';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Calendar, Share2, Bookmark, ArrowLeft } from 'lucide-react';
import { PortableText } from '@portabletext/react';
import { groq } from 'next-sanity';
import PageWrapper from '@/components/shared/PageWrapper';
import ScrollReveal from '@/components/shared/ScrollReveal';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

import type { Metadata } from 'next';

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await client.fetch(groq`*[_type == "post"]{ "slug": slug.current }`);
  return posts.map((post: any) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await client.fetch(POST_QUERY, { slug: params.slug });
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author?.name],
      images: [
        {
          url: urlFor(post.mainImage).url(),
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [urlFor(post.mainImage).url()],
    },
  };
}

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const post = await client.fetch(POST_QUERY, { slug: params.slug });

  if (!post) {
    notFound();
  }

  // Google News Schema (NewsArticle)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "headline": post.title,
    "image": [urlFor(post.mainImage).url()],
    "datePublished": post.publishedAt,
    "dateModified": post.publishedAt,
    "author": [{
      "@type": "Person",
      "name": post.author?.name,
      "url": `https://chrononews.com/author/${post.author?.slug?.current || ''}`
    }],
    "publisher": {
      "@type": "Organization",
      "name": "ChronoNews",
      "logo": {
        "@type": "ImageObject",
        "url": "https://chrononews.com/logo.png"
      }
    },
    "description": post.excerpt
  };

  const date = new Date(post.publishedAt).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <PageWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="min-h-screen pb-40">
        <Header />
        
        {/* Article Header */}
        <div className="container max-w-4xl pt-40 pb-12">
          <Link href="/" className="mb-12 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary group">
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" /> Back to News
          </Link>
          
          <ScrollReveal>
            <div className="mb-6 flex flex-wrap gap-3">
              {post.categories?.map((cat: any) => (
                <span key={cat.title} className="text-xs font-black uppercase tracking-[0.2em] text-primary">
                  {cat.title}
                </span>
              ))}
            </div>
            <h1 className="mb-12 text-5xl font-black leading-[0.95] tracking-tighter md:text-7xl">
              {post.title}
            </h1>
            
            <div className="mb-16 flex flex-col items-start justify-between gap-8 border-y border-border/50 py-10 md:flex-row md:items-center">
              <div className="flex items-center gap-5">
                <div className="relative h-16 w-16 overflow-hidden rounded-full border-4 border-primary/10 shadow-xl">
                  <Image
                    src={urlFor(post.author?.image).url() || 'https://via.placeholder.com/64'}
                    alt={post.author?.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="text-xl font-black tracking-tight flex items-center gap-2">
                    {post.author?.name} <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Calendar size={14} className="text-primary" /> {date}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-4">
                <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl border-border/50 shadow-sm transition-all hover:bg-primary hover:text-white hover:border-primary">
                  <Share2 size={22} />
                </Button>
                <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl border-border/50 shadow-sm transition-all hover:bg-primary hover:text-white hover:border-primary">
                  <Bookmark size={22} />
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Hero Image with Parallax-like effect */}
        <ScrollReveal>
          <div className="container max-w-6xl mb-24">
            <div className="group relative aspect-[21/9] overflow-hidden rounded-[3rem] shadow-2xl ring-1 ring-black/5">
              <Image
                src={urlFor(post.mainImage).url() || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80'}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-[10s] group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            {post.mainImage?.caption && (
              <p className="mt-6 text-center text-sm font-medium text-muted-foreground italic">
                — {post.mainImage.caption}
              </p>
            )}
          </div>
        </ScrollReveal>

        {/* Article Body */}
        <div className="container max-w-3xl">
          <ScrollReveal>
            <div className="prose prose-xl prose-slate dark:prose-invert max-w-none serif leading-relaxed text-slate-700 dark:text-slate-300">
              {post.body ? (
                <PortableText value={post.body} />
              ) : (
                <div className="space-y-6">
                  <p className="text-2xl font-light italic text-primary">
                    Breaking news is currently being updated by our editorial team.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </article>
    </PageWrapper>
  );
}
