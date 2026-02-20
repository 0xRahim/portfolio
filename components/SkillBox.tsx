export function SkillBox({ title, items }: { title: string, items: string[] }) {
    return (
      <div className="border border-[#ABB2BF] h-fit">
        <div className="p-2 border-b border-[#ABB2BF] font-bold text-white">{title}</div>
        <div className="p-2 text-[#ABB2BF] flex flex-wrap gap-2 text-sm">
          {items.map(item => <span key={item}>{item}</span>)}
        </div>
      </div>
    );
  }