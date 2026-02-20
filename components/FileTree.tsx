'use client';
import { useRouter, useSearchParams } from 'next/navigation';

interface TreeItem {
  name: string;
  path: string;
  type: 'file' | 'folder';
  children?: TreeItem[];
}

export default function FileTree({ 
  items, 
  slug, 
  prefix = "" 
}: { 
  items: TreeItem[], 
  slug: string, 
  prefix?: string 
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeFile = searchParams.get('file');

  return (
    <div className="font-mono text-sm leading-none">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        // The character for the current line
        const connector = isLast ? "└── " : "├── ";
        // The prefix to pass down to children
        const childPrefix = prefix + (isLast ? "    " : "│   ");

        const isActive = activeFile === item.path;

        return (
          <div key={item.path} className="flex flex-col">
            {/* Row Item */}
            <div className="flex items-center whitespace-pre group">
              {/* The Tree Lines */}
              <span className="text-[#ABB2BF] opacity-50">{prefix}{connector}</span>
              
              {/* Clickable Name */}
              <button
                onClick={() => {
                  if (item.type === 'file') {
                    router.push(`/methodology/${slug}?file=${item.path}`);
                  }
                }}
                className={`hover:underline transition-colors py-1 ${
                  item.type === 'folder' 
                    ? 'text-[#61AFEF] font-bold cursor-default' // Blue for folders
                    : isActive 
                      ? 'text-[#C778DD] bg-[#C778DD]/10 px-1' // Purple for active file
                      : 'text-[#ABB2BF] group-hover:text-white'
                }`}
              >
                {item.name}
                {item.type === 'file' && ".md"}
              </button>
            </div>

            {/* Recursive Children */}
            {item.children && item.children.length > 0 && (
              <FileTree 
                items={item.children} 
                slug={slug} 
                prefix={childPrefix} 
              />
            )}
          </div>
        );
      })}
    </div>
  );
}