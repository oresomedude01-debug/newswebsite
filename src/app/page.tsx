import { client } from '@/lib/sanity/client';
import { ALL_POSTS_QUERY } from '@/lib/sanity/queries';
import PageWrapper from '@/components/shared/PageWrapper';
import { TopNav, Footer } from '@/components/editorial/Navigation';
import { HeroNews } from '@/components/editorial/HeroNews';
import { Sidebar } from '@/components/editorial/Sidebar';
import { NewsGrid } from '@/components/editorial/NewsGrid';
import type { Metadata } from 'next';

export const revalidate = 60;

export const metadata: Metadata = {
  title: "ChronoNews | Breaking News, Latest News and Videos",
  description: "Breaking news, latest news and current news from ChronoNews. Breaking news and video. Latest Current News: U.S., World, Entertainment, Health, Business, Technology, Politics, Sports.",
};

export default async function HomePage() {
  const posts = await client.fetch(ALL_POSTS_QUERY);
  
  const mainHeroPost = posts?.[0];
  const supportingHeroPosts = posts?.slice(1, 4) || [];
  const trendingPosts = posts?.slice(4, 9) || [];
  const latestGridPosts = posts?.slice(0, 4) || [];
  const politicsPosts = posts?.slice(1, 5) || [];

  return (
    <PageWrapper>
      <TopNav />
      
      <main className="container max-w-7xl mx-auto px-4 mt-6 animate-reveal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Content Area (8 cols) */}
          <div className="lg:col-span-9">
            {/* Top Breaking Hero Section */}
            {mainHeroPost && (
              <div className="mb-12">
                <HeroNews mainPost={mainHeroPost} supportingPosts={supportingHeroPosts} />
              </div>
            )}
            
            {/* Latest News Multi-Column */}
            <NewsGrid title="Latest News" posts={latestGridPosts} />
            <NewsGrid title="Politics & Policy" posts={politicsPosts} />
          </div>

          {/* Right Sidebar (4 cols) */}
          <div className="lg:col-span-3">
            <Sidebar posts={trendingPosts} />
          </div>
          
        </div>
      </main>

      <Footer />
    </PageWrapper>
  );
}
