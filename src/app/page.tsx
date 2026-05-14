import { client } from '@/lib/sanity/client';
import { ALL_POSTS_QUERY } from '@/lib/sanity/queries';
import ArticleCard from '@/components/articles/ArticleCard';
import Header from '@/components/layout/Header';
import PageWrapper from '@/components/shared/PageWrapper';
import ScrollReveal from '@/components/shared/ScrollReveal';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Metadata } from 'next';

export const revalidate = 60;

export const metadata: Metadata = {
  title: "ChronoNews | Breaking World News & Global Analysis",
  description: "Experience the latest stories from around the globe with unparalleled depth and clarity. Built for the modern reader.",
};

export default async function HomePage() {
  const posts = await client.fetch(ALL_POSTS_QUERY);

  return (
    <PageWrapper>
      <main className="min-h-screen pb-20">
        <Header />
        
        {/* Hero Section */}
        <section className="relative flex h-[85vh] items-center overflow-hidden">
          <div className="absolute inset-0 z-10 bg-gradient-to-b from-background/40 via-background/60 to-background" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&q=80')] bg-cover bg-center transition-transform duration-[10s] hover:scale-110" />
          
          <div className="container relative z-20 pt-20">
            <div className="max-w-4xl">
              <ScrollReveal>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary backdrop-blur-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
                  </span>
                  Live Coverage
                </div>
                <h1 className="mb-8 text-6xl font-black leading-[0.95] tracking-tighter md:text-8xl">
                  Truth. Clarity. <br />
                  <span className="text-primary">Impact.</span>
                </h1>
                <p className="mb-10 max-w-2xl text-xl font-light leading-relaxed text-muted-foreground md:text-2xl">
                  Deep-dive reporting on the stories that shape our world. From global politics to local culture.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button size="lg" className="h-16 rounded-2xl px-10 text-lg font-bold shadow-xl shadow-primary/20 transition-all hover:scale-105">
                    Start Reading
                  </Button>
                  <Button size="lg" variant="outline" className="h-16 rounded-2xl border-border/50 bg-background/50 px-10 text-lg font-bold backdrop-blur-sm transition-all hover:bg-background">
                    Browse Topics
                  </Button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Featured Grid */}
        <section className="container relative z-30 -mt-20">
          <ScrollReveal>
            <div className="mb-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-primary p-2.5 text-white shadow-lg shadow-primary/30">
                  <TrendingUp size={24} />
                </div>
                <h2 className="text-4xl font-black tracking-tight">Top Stories</h2>
              </div>
              <Button variant="ghost" className="group font-bold text-primary hover:bg-primary/10">
                View All <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts && posts.length > 0 ? (
              posts.map((post: any, index: number) => (
                <ArticleCard key={post._id} post={post} index={index} />
              ))
            ) : (
              Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-[450px] animate-pulse rounded-3xl bg-muted" />
              ))
            )}
          </div>
        </section>

        {/* Newsletter Section with Scroll Reveal */}
        <ScrollReveal>
          <section className="container mt-40">
            <div className="relative overflow-hidden rounded-[3rem] bg-brand p-12 text-center md:p-32">
              <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-primary/20 blur-[120px]" />
              <div className="absolute -left-20 -bottom-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />
              
              <div className="relative z-10 mx-auto max-w-3xl">
                <h2 className="mb-6 text-5xl font-black tracking-tighter text-white md:text-7xl">
                  The Daily Intel.
                </h2>
                <p className="mb-12 text-xl font-light text-slate-400">
                  Stay informed with curated news delivered daily. No spam, just pure journalism.
                </p>
                <form className="flex flex-col gap-4 md:flex-row">
                  <input 
                    type="email" 
                    placeholder="name@example.com" 
                    className="h-16 flex-1 rounded-2xl border border-white/10 bg-white/5 px-8 text-lg text-white placeholder:text-slate-500 focus:border-primary focus:outline-none transition-all"
                  />
                  <Button className="h-16 rounded-2xl px-12 text-lg font-bold">Subscribe</Button>
                </form>
              </div>
            </div>
          </section>
        </ScrollReveal>
      </main>
    </PageWrapper>
  );
}
