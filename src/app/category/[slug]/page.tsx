import { client } from '@/lib/sanity/client';
import { groq } from 'next-sanity';
import ArticleCard from '@/components/articles/ArticleCard';
import Header from '@/components/layout/Header';
import { Badge } from '@/components/ui/badge';

export const revalidate = 60;

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const query = groq`{
    "category": *[_type == "category" && slug.current == $slug][0],
    "posts": *[_type == "post" && references(*[_type == "category" && slug.current == $slug]._id)] | order(publishedAt desc) {
      _id,
      title,
      slug,
      mainImage,
      excerpt,
      publishedAt,
      author-> { name, image },
      categories[]-> { title }
    }
  }`;

  const { category, posts } = await client.fetch(query, { slug: params.slug });

  if (!category) {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="container pt-40 text-center">
          <h1 className="text-4xl font-black">Category Not Found</h1>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pb-20">
      <Header />
      
      {/* Category Header */}
      <section className="bg-muted/30 pt-40 pb-20">
        <div className="container">
          <Badge className="mb-4 text-xs font-bold uppercase tracking-widest px-4 py-1">
            Category
          </Badge>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
            {category.title}
          </h1>
          <p className="max-w-2xl text-xl text-muted-foreground font-light leading-relaxed">
            {category.description || `Exploring the latest insights and stories in ${category.title}.`}
          </p>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="container py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts && posts.length > 0 ? (
            posts.map((post: any, index: number) => (
              <ArticleCard key={post._id} post={post} index={index} />
            ))
          ) : (
            <div className="col-span-full py-40 text-center text-muted-foreground">
              No articles found in this category.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
