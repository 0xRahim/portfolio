import { getPostBySlug, getAllPosts } from '@/lib/blogs';
import ReactMarkdown from 'react-markdown';
import SectionHeader from '@/components/SectionHeader';
import Link from 'next/link';
import rehypeRaw from 'rehype-raw';
export const dynamic = 'force-static'
// Generate static params for lightning fast performance
export async function generateStaticParams() {
  const posts = getAllPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function BlogPost({ params }: Props) {
  const { slug } = await params; // ✅ unwrap params
  console.log(slug);

  const post = getPostBySlug(slug);

  if (!post) {
    return <div className="py-10 text-center text-red-500">Post not found</div>;
  }

  return (
    <article className="animate-in space-y-8 max-w-4xl mx-auto py-10">
      <div className="text-sm text-[#ABB2BF]">
        <Link href="/blog" className="hover:text-[#C778DD]">
          #blog
        </Link>{" "}
        / {post.slug}
      </div>

      <header className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white">
          {post.title}
        </h1>

        <div className="flex gap-4 text-sm text-[#ABB2BF]">
          <span>{post.date}</span>
          <div className="flex gap-2">
            {post.tags.map((tag:any) => (
              <span key={tag} className="text-[#C778DD]">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Hero Image Section */}
      <div className="border border-[#ABB2BF] aspect-video relative bg-[#333] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#282C33] to-transparent z-10 opacity-60" />
        <img
          src={post.thumbnail}
          alt={post.title}
          className="w-full h-full object-cover   transition-all duration-500"
        />
      </div>

      {/* Content Rendering */}
      <div
        className="prose prose-invert max-w-none
        prose-h1:text-[#C778DD]
        prose-h2:border-b prose-h2:border-[#ABB2BF] prose-h2:pb-2
        prose-code:text-[#C778DD] prose-code:bg-[#ABB2BF]/10 prose-code:p-1
        prose-pre:border prose-pre:border-[#ABB2BF] prose-pre:bg-[#1e2127]"
      >
        <ReactMarkdown  rehypePlugins={[rehypeRaw]}>{post.content}</ReactMarkdown>
      </div>
    </article>
  );
}
