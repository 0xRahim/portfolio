'use client';

import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import BlogCard from '@/components/BlogCard';

interface Post {
  title: string;
  date: string;
  description: string;
  tags: string[];
  slug: string;
  thumbnail: string;
}

const POSTS_PER_PAGE = 6;

export default function BlogListContent({ initialPosts }: { initialPosts: Post[] }) {
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const allTags = ['all', ...Array.from(new Set(initialPosts.flatMap(p => p.tags)))];

  const filteredPosts = useMemo(() => {
    return initialPosts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) || 
                            post.description.toLowerCase().includes(search.toLowerCase());
      const matchesTag = selectedTag === 'all' || post.tags.includes(selectedTag);
      return matchesSearch && matchesTag;
    });
  }, [search, selectedTag, initialPosts]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const displayedPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  return (
    <>
      {/* Search and Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between border border-[#ABB2BF] p-4">
        <div className="relative w-full md:w-64">
          <input 
            type="text"
            placeholder="Search posts..."
            className="w-full bg-transparent border border-[#ABB2BF] p-2 pl-10 outline-none focus:border-[#C778DD] text-sm"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
          />
          <Search className="absolute left-3 top-2.5 text-[#ABB2BF]" size={16} />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => { setSelectedTag(tag); setCurrentPage(1); }}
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
          <p className="text-[#ABB2BF]">No posts found matching your query.</p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-6 mt-8 font-mono text-sm">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => p - 1)}
            className="border border-[#ABB2BF] px-4 py-1 text-[#ABB2BF] disabled:opacity-30 hover:border-[#C778DD] hover:text-white transition-colors"
          >
            {"<"} PREV
          </button>
          <div className="text-[#ABB2BF]">
            PAGE {currentPage} / {totalPages}
          </div>
          <button 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(p => p + 1)}
            className="border border-[#ABB2BF] px-4 py-1 text-[#ABB2BF] disabled:opacity-30 hover:border-[#C778DD] hover:text-white transition-colors"
          >
            NEXT {">"}
          </button>
        </div>
      )}
    </>
  );
}