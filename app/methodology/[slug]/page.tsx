import { getMethodologyTree, getMethodologyContent, getAllMethodologySlugs } from '@/lib/methodologies';
import ReactMarkdown from 'react-markdown';
import FileTree from '@/components/FileTree';
import SectionHeader from '@/components/SectionHeader';

// 1. ADD THIS: Tell Next.js which slugs to pre-render
export async function generateStaticParams() {
  const slugs = getAllMethodologySlugs(); // Implementation should return string[]
  return slugs.map((slug: any) => ({
    slug: slug,
  }));
}

// 2. CONFIG: Disable dynamic params since we're in "export" mode
export const dynamicParams = false;

const MarkdownTheme = {
    h1: ({children}: any) => <h1 className="text-2xl font-bold text-white mb-4 border-b border-[#ABB2BF] pb-2">{children}</h1>,
    p: ({children}: any) => <p className="text-[#ABB2BF] mb-4 leading-relaxed">{children}</p>,
    code: ({children}: any) => <code className="bg-[#ABB2BF]/10 text-[#C778DD] px-1 rounded">{children}</code>,
    pre: ({children}: any) => <pre className="bg-[#1e2127] border border-[#ABB2BF] p-4 overflow-x-auto my-4 text-sm">{children}</pre>,
};

export default async function MethodologyPage({ 
  params, 
}: { 
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params;
  
  // NOTE: searchParams is removed here. 
  // For static export, use a Client Component with useSearchParams 
  // to handle the "file" selection logic instead.
  
  const tree = getMethodologyTree(slug);
  const defaultFile = tree[0]?.type === 'file' ? tree[0].path : '';
  const doc = defaultFile ? getMethodologyContent(slug, defaultFile) : null;

  return (
    <div className="flex flex-col lg:flex-row gap-8 min-h-[70vh] animate-in">
      <main className="flex-grow lg:w-3/4">
        <header className="mb-8">
           <SectionHeader title={`methodology / ${slug}`} type="page" />
           <p className="text-sm text-[#ABB2BF] mt-[-25px]">Viewing: <span className="text-[#C778DD]">{defaultFile || 'Select a file'}</span></p>
        </header>

        {doc ? (
          <div className="bg-[#282C33] border border-[#ABB2BF]/20 p-6 md:p-10">
            <ReactMarkdown components={MarkdownTheme}>{doc.content}</ReactMarkdown>
          </div>
        ) : (
          <div className="border border-dashed border-[#ABB2BF] p-20 text-center">
            <p>Select a document from the explorer to begin.</p>
          </div>
        )}
      </main>

      <aside className="lg:w-1/4">
        <div className="sticky top-24 border border-[#ABB2BF] bg-[#282C33]">
          <div className="bg-[#21252b] p-2 border-b border-[#ABB2BF] flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#C778DD]" />
            </div>
            <span className="text-[10px] text-[#ABB2BF] font-mono ml-2 truncate">
              {slug} — tree
            </span>
          </div>
          <div className="p-4 overflow-x-auto">
            <FileTree items={tree} slug={slug} />
          </div>
        </div>
      </aside>
    </div>
  );
}
