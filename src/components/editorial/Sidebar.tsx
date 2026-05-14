import Link from 'next/link';

interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
}

export function Sidebar({ posts }: { posts: Post[] }) {
  return (
    <aside className="w-full">
      <h3 className="section-title text-accent border-accent">Trending Now</h3>
      <div className="flex flex-col gap-4">
        {posts.map((post, idx) => (
          <Link key={post._id} href={`/article/${post.slug.current}`} className="group flex gap-3 editorial-border pb-4">
            <div className="text-4xl font-black text-border group-hover:text-primary transition-colors">
              {idx + 1}
            </div>
            <div className="flex flex-col justify-center">
              <h4 className="font-bold leading-tight group-hover:text-primary transition-colors">
                {post.title}
              </h4>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 bg-surface-muted p-6 border-t-4 border-primary">
        <h3 className="font-black text-xl mb-4">Newsletter</h3>
        <p className="text-sm mb-4 font-editorial text-foreground/80">Get the latest breaking news delivered straight to your inbox.</p>
        <input type="email" placeholder="Email address" className="w-full p-3 border border-border mb-3 font-sans text-sm focus:outline-none focus:border-primary" />
        <button className="w-full bg-primary text-white font-bold py-3 uppercase tracking-wider text-sm hover:bg-foreground transition-colors">Subscribe</button>
      </div>
    </aside>
  );
}
