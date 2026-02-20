import SectionHeader from '@/components/SectionHeader';
import { Award, ShieldCheck, Target, ExternalLink } from 'lucide-react';

const HOF_TARGETS = [
  { name: "Google", date: "2024-05", severity: "Medium", type: "VDP" },
  { name: "Microsoft", date: "2024-03", severity: "High", type: "Bounty" },
  { name: "Twitter / X", date: "2023-11", severity: "Low", type: "VDP" },
  { name: "Meta", date: "2023-08", severity: "Critical", type: "Bounty" },
  { name: "GitHub", date: "2023-05", severity: "High", type: "Bounty" },
  { name: "Uber", date: "2023-02", severity: "Medium", type: "VDP" },
];

export default function HallOfFame() {
  return (
    <div className="space-y-16 animate-in">
      {/* --- PAGE HEADER --- */}
      <header>
        <SectionHeader title="hall-of-fame" type="page" />
        <p className="mt-[-25px] text-[#ABB2BF]">My bug bounty acknowledgments and security contributions</p>
      </header>

      {/* --- QUICK STATS TERMINAL --- */}
      <section className="border border-[#ABB2BF] bg-[#282C33]">
        <div className="bg-[#ABB2BF]/10 p-2 border-b border-[#ABB2BF] flex items-center justify-between">
          <span className="text-xs font-mono text-white">system_stats.sh</span>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-[#ABB2BF]/30" />
            <div className="w-2 h-2 rounded-full bg-[#ABB2BF]/30" />
          </div>
        </div>
        <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-1">
            <div className="text-[#C778DD] flex items-center gap-2"><Target size={16}/> <span className="text-xs uppercase">Targets</span></div>
            <div className="text-2xl font-bold text-white">42</div>
          </div>
          <div className="space-y-1">
            <div className="text-[#C778DD] flex items-center gap-2"><ShieldCheck size={16}/> <span className="text-xs uppercase">Secured</span></div>
            <div className="text-2xl font-bold text-white">12</div>
          </div>
          <div className="space-y-1">
            <div className="text-[#C778DD] flex items-center gap-2"><Award size={16}/> <span className="text-xs uppercase">Rank</span></div>
            <div className="text-2xl font-bold text-white">#1337</div>
          </div>
          <div className="space-y-1">
            <div className="text-[#C778DD] flex items-center gap-2 font-mono text-xs uppercase">Uptime</div>
            <div className="text-2xl font-bold text-white">365d</div>
          </div>
        </div>
      </section>

      {/* --- TARGETS GRID --- */}
      <section>
        <h3 className="text-2xl text-white mb-8 font-medium">
          <span className="text-[#C778DD]">#</span>secured-companies
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {HOF_TARGETS.map((company, index) => (
            <div key={index} className="border border-[#ABB2BF] group hover:border-[#C778DD] transition-all">
              {/* Header mimics the 'Skills' category box style */}
              <div className="p-2 border-b border-[#ABB2BF] bg-[#ABB2BF]/5 flex justify-between items-center">
                <span className="text-xs text-[#ABB2BF] font-mono">{company.date}</span>
                <span className={`text-[10px] px-1.5 py-0.5 border ${
                  company.severity === 'Critical' ? 'border-red-500 text-red-500' :
                  company.severity === 'High' ? 'border-orange-500 text-orange-500' :
                  'border-[#C778DD] text-[#C778DD]'
                }`}>
                  {company.severity}
                </span>
              </div>
              
              <div className="p-4 flex justify-between items-center">
                <div>
                  <h4 className="text-xl text-white font-medium">{company.name}</h4>
                  <p className="text-sm text-[#ABB2BF]">{company.type} Program</p>
                </div>
                <button className="p-2 border border-transparent hover:border-[#C778DD] text-[#ABB2BF] hover:text-white transition-colors">
                  <ExternalLink size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- HONORABLE MENTIONS --- */}
      <section>
        <h3 className="text-2xl text-white mb-8 font-medium">
          <span className="text-[#C778DD]">#</span>honorable-mentions
        </h3>
        <div className="border border-[#ABB2BF] p-6 text-[#ABB2BF] font-mono text-sm leading-relaxed">
           $ cat mentions.txt
           <br /><br />
           - Local Government Portals (XSS, IDOR)
           <br />
           - Various Open Source Repositories (RCE, SQLi)
           <br />
           - Educational Platforms (Logic Flaws)
        </div>
      </section>
    </div>
  );
}