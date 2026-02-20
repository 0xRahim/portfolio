import { getAllMethodologies } from '@/lib/methodologies';
import SectionHeader from '@/components/SectionHeader';
import Link from 'next/link';
import { Folder } from 'lucide-react';

export default function MethodologyListPage() {
  const methodologies = getAllMethodologies();

  return (
    <div className="space-y-12 animate-in">
      <header>
        <SectionHeader title="methodologies" type="page" />
        <p className="mt-[-25px] text-[#ABB2BF]">Structured security research frameworks</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {methodologies.map((item) => (
          <Link 
            key={item.slug} 
            href={`/methodology/${item.slug}`}
            className="group border border-[#ABB2BF] bg-[#282C33] hover:border-[#C778DD] transition-all"
          >
            {/* Thumbnail Header */}
            <div className="aspect-video relative overflow-hidden border-b border-[#ABB2BF]">
              <img 
                src={item.thumbnail} 
                alt={item.title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute top-2 left-2 bg-[#282C33]/80 border border-[#ABB2BF] px-2 py-1 flex items-center gap-2">
                <Folder size={12} className="text-[#C778DD]" />
                <span className="text-[10px] text-white font-mono uppercase">DIR: /{item.slug}</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 space-y-2">
              <div className="text-xs text-[#C778DD] font-mono">{item.date}</div>
              <h2 className="text-xl font-bold text-white group-hover:text-[#C778DD] transition-colors">
                {item.title}
              </h2>
              <p className="text-sm text-[#ABB2BF] line-clamp-2">
                {item.description}
              </p>
              
              <div className="pt-4 flex items-center text-xs text-white font-bold uppercase tracking-widest">
                Explore <span className="ml-2 group-hover:translate-x-1 transition-transform">{"->"}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {methodologies.length === 0 && (
        <div className="py-20 text-center border border-dashed border-[#ABB2BF]">
          <p className="text-[#ABB2BF]">No methodologies indexed in /content/methodologies/</p>
        </div>
      )}
    </div>
  );
}