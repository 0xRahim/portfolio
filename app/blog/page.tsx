import { getAllPosts } from '@/lib/blogs';
import SectionHeader from '@/components/SectionHeader';
import BlogListContent from '@/components/BlogListContent';

export default async function BlogPage() {
  // Fetch dynamic data from content/blogs/*.md
  const posts = getAllPosts();

  return (
    <div className="space-y-12 animate-in">
      <header>
        <SectionHeader title="blog" type="page" />
        <p className="mt-[-25px] text-[#ABB2BF]">My thoughts and tutorials</p>
      </header>

      {/* Pass the data to the interactive client component */}
      <BlogListContent initialPosts={posts} />
    </div>
  );
}