'use client';

import Image from 'next/image';
import Link from 'next/link';
import { urlFor } from '@/lib/sanity/image';
import { Clock, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ArticleCardProps {
  post: {
    title: string;
    slug: { current: string };
    mainImage: any;
    excerpt: string;
    publishedAt: string;
    author: { name: string; image: any };
    categories: { title: string }[];
  };
  index: number;
}

export default function ArticleCard({ post, index }: ArticleCardProps) {
  const date = new Date(post.publishedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="group overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm transition-all hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1">
        <Link href={`/article/${post.slug.current}`} className="relative block aspect-[16/9] overflow-hidden">
          <Image
            src={urlFor(post.mainImage).url() || 'https://via.placeholder.com/800x450'}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            {post.categories?.map((cat) => (
              <Badge key={cat.title} variant="secondary" className="bg-background/80 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-primary">
                {cat.title}
              </Badge>
            ))}
          </div>
          <div className="absolute bottom-4 right-4 translate-y-8 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <div className="rounded-full bg-primary p-2 text-white">
              <ArrowUpRight size={20} />
            </div>
          </div>
        </Link>
        
        <CardHeader className="space-y-3 p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            <Clock size={14} className="text-primary" />
            <span>{date}</span>
          </div>
          <Link href={`/article/${post.slug.current}`}>
            <h3 className="line-clamp-2 text-xl font-bold leading-tight tracking-tight decoration-primary/30 underline-offset-4 transition-all hover:text-primary hover:underline">
              {post.title}
            </h3>
          </Link>
        </CardHeader>

        <CardContent className="px-6 pb-6">
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
        </CardContent>
        
        <CardFooter className="border-t border-border/50 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="relative h-8 w-8 overflow-hidden rounded-full border border-primary/20">
              <Image
                src={urlFor(post.author?.image).url() || 'https://via.placeholder.com/32'}
                alt={post.author?.name}
                fill
                className="object-cover"
              />
            </div>
            <span className="text-xs font-bold tracking-tight">{post.author?.name}</span>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
