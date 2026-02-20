import Link from 'next/link';

interface BlogCardProps {
  title: string;
  date: string;
  description: string;
  tags: string[];
  slug: string;
}

export default function BlogCard({ title, date, description, tags, slug }: BlogCardProps) {
  return (
    <div className="border border-[#ABB2BF] hover:border-[#C778DD] transition-colors bg-[#282C33] flex flex-col h-full">
      <div className="p-2 border-b border-[#ABB2BF] text-xs text-[#ABB2BF] flex flex-wrap gap-2">
        {tags.map(tag => (
          <span key={tag} className="before:content-['#']">{tag}</span>
        ))}
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <span className="text-xs text-[#ABB2BF] mb-2">{date}</span>
        <h3 className="text-xl font-medium text-white mb-2">{title}</h3>
        <p className="text-sm text-[#ABB2BF] mb-6 flex-grow">{description}</p>
        <Link 
          href={`/blog/${slug}`} 
          className="border border-[#C778DD] px-4 py-2 text-sm text-white hover:bg-[#C778DD]/10 w-fit transition-colors"
        >
          Read more {"->"}
        </Link>
      </div>
    </div>
  );
}