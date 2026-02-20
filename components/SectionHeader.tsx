import Link from 'next/link';
export default function SectionHeader({ title, type = "section", link }: { title: string, type?: "section" | "page", link?: string }) {
    const prefix = type === "section" ? "#" : "/";
    return (
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-3xl font-medium text-white">
          <span className="text-[#C778DD]">{prefix}</span>{title}
        </h2>
        {type === "section" && <div className="h-[1px] bg-[#C778DD] flex-grow max-w-[300px]" />}
        {link && <Link href={link} className="ml-auto text-sm hover:underline">View all ~~{">"}</Link>}
      </div>
    );
  }