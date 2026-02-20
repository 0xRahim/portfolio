import SectionHeader from '@/components/SectionHeader';
import ProjectCard from '@/components/ProjectCard';

export default function Projects() {
  const completeApps = [
    {
      title: "ChertNodes",
      tags: ["HTML", "SCSS", "Python", "Flask"],
      desc: "Minecraft servers hosting pads",
      link: "#"
    },
    {
      title: "ProtectX",
      tags: ["React", "Express", "Discord.js"],
      desc: "Discord anti-crash bot",
      link: "#"
    },
    {
      title: "Kahoot Answers",
      tags: ["CSS", "Express", "Node.js"],
      desc: "Get answers to your kahoot quiz",
      link: "#"
    },
    {
      title: "Kotik Bot",
      tags: ["HTML", "CSS", "JS"],
      desc: "Multi-functional discord bot",
      link: "#"
    },
    {
      title: "Portfolio",
      tags: ["Vue", "SCSS"],
      desc: "You’re using it right now",
      link: "#"
    }
  ];

  return (
    <div className="space-y-16 animate-in">
      <header>
        <SectionHeader title="projects" type="page" />
        <p className="mt-[-25px] text-[#ABB2BF]">List of my projects</p>
      </header>
      
      {/* --- COMPLETE APPS --- */}
      <section>
        <h3 className="text-2xl text-white mb-8 font-medium">
          <span className="text-[#C778DD]">#</span>complete-apps
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {completeApps.map((project, index) => (
            <ProjectCard 
              key={index}
              title={project.title}
              tags={project.tags}
              desc={project.desc}
            />
          ))}
        </div>
      </section>

      {/* --- SMALL PROJECTS --- */}
      <section>
        <h3 className="text-2xl text-white mb-8 font-medium">
          <span className="text-[#C778DD]">#</span>small-projects
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="border border-[#ABB2BF] p-4 space-y-4 hover:border-[#C778DD] transition-colors">
             <div className="text-xs text-[#ABB2BF]">Discord.js TS JS</div>
             <h4 className="text-xl text-white font-medium">Bot boilerplate</h4>
             <p className="text-sm text-[#ABB2BF]">Start creating scalable discord.js bot in seconds</p>
             <button className="border border-[#C778DD] px-4 py-1 text-sm text-white hover:bg-[#C778DD]/10">
                Github {"<~>"}
             </button>
          </div>

          <div className="border border-[#ABB2BF] p-4 space-y-4 hover:border-[#C778DD] transition-colors">
             <div className="text-xs text-[#ABB2BF]">VUE CSS JS</div>
             <h4 className="text-xl text-white font-medium">My blog</h4>
             <p className="text-sm text-[#ABB2BF]">Front-end of my personal blog</p>
             <button className="border border-[#C778DD] px-4 py-1 text-sm text-white hover:bg-[#C778DD]/10">
                Github {"<~>"}
             </button>
          </div>

          <div className="border border-[#ABB2BF] p-4 space-y-4 hover:border-[#C778DD] transition-colors">
             <div className="text-xs text-[#ABB2BF]">Figma</div>
             <h4 className="text-xl text-white font-medium">Chess.com</h4>
             <p className="text-sm text-[#ABB2BF]">Redesign of chess.com landing page</p>
             <button className="border border-[#C778DD] px-4 py-1 text-sm text-white hover:bg-[#C778DD]/10">
                Figma {"<~>"}
             </button>
          </div>
        </div>
      </section>
    </div>
  );
}