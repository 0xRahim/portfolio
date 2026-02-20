'use client';

import { useState, useMemo } from 'react';
import SectionHeader from '@/components/SectionHeader';
import BlogCard from '@/components/BlogCard';
import { Search } from 'lucide-react';

const BLOG_POSTS = [
  { title: "Working with Next.js 14", date: "2024-01-15", description: "How to use the new App Router effectively.", tags: ["nextjs", "react"], slug: "nextjs-14" },
  { title: "Tailwind CSS Tips", date: "2024-02-01", description: "Optimization techniques for large projects.", tags: ["css", "tailwind"], slug: "tailwind-tips" },
  { title: "My Arch Linux Setup", date: "2024-02-20", description: "A deep dive into my dotfiles and workflow.", tags: ["linux", "dotfiles"], slug: "arch-setup" },
  { title: "TypeScript Patterns", date: "2024-03-05", description: "Advanced patterns for type safety.", tags: ["typescript"], slug: "ts-patterns" },
  { title: "Designing in Figma", date: "2024-03-12", description: "How I created my portfolio UI design.", tags: ["figma", "design"], slug: "figma-design" },
  // Add more items to test pagination
];

const POSTS_PER_PAGE = 3;

export default function BlogPage() {
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  // Get unique tags
  const allTags = ['all', ...Array.from(new Set(BLOG_POSTS.flatMap(p => p.tags)))];

  // Filter Logic
  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase());
      const matchesTag = selectedTag === 'all' || post.tags.includes(selectedTag);
      return matchesSearch && matchesTag;
    });
  }, [search, selectedTag]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const displayedPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  return (
    <div className="space-y-12 animate-in">
      <header>
        <SectionHeader title="blog" type="page" />
        <p className="mt-[-25px] text-[#ABB2BF]">My thoughts and tutorials</p>
      </header>

      {/* Search and Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between border border-[#ABB2BF] p-4">
        <div className="relative w-full md:w-64">
          <input 
            type="text"
            placeholder="Search posts..."
            className="w-full bg-transparent border border-[#ABB2BF] p-2 pl-10 outline-none focus:border-[#C778DD] text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 text-[#ABB2BF]" size={16} />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => {setSelectedTag(tag); setCurrentPage(1);}}
              className={`px-3 py-1 text-xs border transition-colors ${
                selectedTag === tag 
                ? 'border-[#C778DD] text-white bg-[#C778DD]/10' 
                : 'border-[#ABB2BF] text-[#ABB2BF] hover:border-white hover:text-white'
              }`}
            >
              {tag === 'all' ? 'All' : `#${tag}`}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Grid */}
      {displayedPosts.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedPosts.map((post) => (
            <BlogCard key={post.slug} {...post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 border border-dashed border-[#ABB2BF]">
          <p>No posts found matching your query.</p>
        </div>
      )}

      {/* Pagination Buttons */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-4 mt-8">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => p - 1)}
            className="border border-[#ABB2BF] px-4 py-2 text-[#ABB2BF] disabled:opacity-30 hover:border-[#C778DD] hover:text-white transition-colors"
          >
            {"<"} Previous
          </button>
          <div className="flex items-center text-[#ABB2BF]">
            Page {currentPage} of {totalPages}
          </div>
          <button 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(p => p + 1)}
            className="border border-[#ABB2BF] px-4 py-2 text-[#ABB2BF] disabled:opacity-30 hover:border-[#C778DD] hover:text-white transition-colors"
          >
            Next {">"}
          </button>
        </div>
      )}
    </div>
  );
}