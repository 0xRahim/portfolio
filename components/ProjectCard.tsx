
'use client';
import { useState } from 'react';

export default function ProjectCard({ title, desc, tags, links, banner }: any) {
  return (
    <div className="border border-[#ABB2BF] hover:border-[#C778DD] transition-colors group">
      <div className="h-40 bg-[#333] border-b border-[#ABB2BF] overflow-hidden">
        {/* Placeholder for project image */}
        <div className="w-full h-full bg-gradient-to-br from-[#C778DD]/20 to-transparent flex items-center justify-center text-xs opacity-50">
          <img
            src={banner}
            alt="Project Banner"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div className="p-2 border-b border-[#ABB2BF] text-xs text-[#ABB2BF]">
        {tags.join(' ')}
      </div>
      <div className="p-4">
        <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
        <p className="text-sm mb-6">{desc}</p>
        <div className="flex gap-4">
          <button className="border border-[#C778DD] px-4 py-1 text-sm hover:bg-[#C778DD]/10 transition-colors" onClick={() => window.open(links, '_blank')}>
            Link {"<~>"}
          </button>
        </div>
      </div>
    </div>
  );
}