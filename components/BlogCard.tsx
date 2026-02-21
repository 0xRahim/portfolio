interface BlogCardProps {
    title: string;
    date: string;
    description: string;
    tags: string[];
    slug: string;
  }
  
  export default function BlogCard({ title, date, description, tags, slug }: BlogCardProps) {
    return (
      <div className="border border-[#ABB2BF] hover:border-[#C778DD] transition-colors group bg-[#282C33] flex flex-col h-full">
        {/* 1. Image Preview Section */}
        <div className="h-40 bg-[#333] border-b border-[#ABB2BF] overflow-hidden">
          <div className="w-full h-full bg-gradient-to-br from-[#C778DD]/20 to-transparent flex items-center justify-center text-xs opacity-100 group-hover:opacity-80 transition-opacity">
            {/* You can replace this with an <img> tag later */}
            <img src={`/images/blog/${slug}.png`} alt="Project Banner" className="w-full h-full object-cover" />
          </div>
        </div>
  
        {/* 2. Tags Section (Horizontal Row) */}
        <div className="p-2 border-b border-[#ABB2BF] text-xs text-[#ABB2BF] flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
  
        {/* 3. Content Section */}
        <div className="p-4 flex flex-col flex-grow">
          <div className="text-xs text-[#ABB2BF] mb-2">{date}</div>
          <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
          <p className="text-sm text-[#ABB2BF] mb-6 flex-grow">{description}</p>
          
          <div className="flex">
            <button className="border border-[#C778DD] px-4 py-1 text-sm text-white hover:bg-[#C778DD]/10 transition-colors" onClick={() => window.location.href = `/blog/${slug}`}>
              Read more {"<~>"}
            </button>
          </div>
        </div>
      </div>
    );
  }