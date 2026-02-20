'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { Folder, FileText, ChevronRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { TreeItem } from '@/lib/methodologies';

export default function FileTree({ items, slug, level = 0 }: { items: TreeItem[], slug: string, level?: number }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentFile = searchParams.get('file');
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({});

  const toggleFolder = (path: string) => {
    setOpenFolders(prev => ({ ...prev, [path]: !prev[path] }));
  };

  return (
    <div className={`space-y-1 ${level > 0 ? 'ml-4 border-l border-[#ABB2BF]/30' : ''}`}>
      {items.map((item) => (
        <div key={item.path}>
          {item.type === 'folder' ? (
            <div>
              <button 
                onClick={() => toggleFolder(item.path)}
                className="flex items-center gap-2 w-full text-left p-1 hover:bg-[#ABB2BF]/10 text-white text-sm"
              >
                {openFolders[item.path] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                <Folder size={14} className="text-[#C778DD]" />
                {item.name}
              </button>
              {openFolders[item.path] && item.children && (
                <FileTree items={item.children} slug={slug} level={level + 1} />
              )}
            </div>
          ) : (
            <button
              onClick={() => router.push(`/methodology/${slug}?file=${item.path}`)}
              className={`flex items-center gap-2 w-full text-left p-1 pl-5 text-sm transition-colors ${
                currentFile === item.path ? 'bg-[#C778DD]/20 text-white border-r-2 border-[#C778DD]' : 'text-[#ABB2BF] hover:text-white'
              }`}
            >
              <FileText size={14} />
              {item.name}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}