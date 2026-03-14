import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import ProjectCard from '@/components/ProjectCard';
import { SkillBox } from '@/components/SkillBox';

// Reusable Dots component for the background accents
const Dots = ({ className }: { className?: string }) => (
  <div className={`grid grid-cols-5 gap-4 w-fit ${className}`}>
    {[...Array(20)].map((_, i) => (
      <div key={i} className="w-1 h-1 bg-[#ABB2BF] rounded-full" />
    ))}
  </div>
);

export default function Home() {
  return (
    <div className="space-y-24 pb-20">

      {/* --- HERO SECTION --- */}
      <section className="grid lg:grid-cols-2 items-center gap-12 pt-10 relative">
        <div className="space-y-8 z-10">
          <h1 className="text-4xl md:text-5xl font-semibold text-white leading-tight">
            I'm a <span className="text-[#C778DD]">cyber security researcher</span> and <span className="text-[#C778DD]">developer</span>
          </h1>
          <p className="text-[#ABB2BF] text-lg max-w-md">
            Exploring the world of code, one vulnerability at a time.
          </p>
          <Link href="/hof" className="inline-block border border-[#C778DD] px-5 py-2 text-white hover:bg-[#C778DD]/10 transition-colors">
            My HOF !
          </Link>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          {/* Decorative Logo Background and Dots */}
          <div className="absolute top-10 left-0 text-[#C778DD] opacity-20 z-0">
            {/* Logo silhouette placeholder */}
            <svg width="150" height="150" viewBox="0 0 100 100" fill="currentColor"><path d="M50 0 L100 50 L50 100 L0 50 Z" /></svg>
          </div>
          <Dots className="absolute bottom-20 right-0 opacity-40" />

          <div className="relative z-10 w-full max-w-sm">
            <img
              src="./images/hero-image.png" // Replace with your image
              alt="0xRahim"
              className="w-full border-b border-[#C778DD]" // className="w-full grayscale filter border-b border-[#C778DD]" 
            />

            <div className="border border-[#ABB2BF] p-2 mt-[-1px] flex items-center gap-2 text-sm bg-[#282C33]">
              <div className="w-4 h-4 bg-[#C778DD]" />
              <span className="text-[#ABB2BF]">Currently working on <span className="text-white font-medium">Phrase</span></span>
            </div>
          </div>
        </div>
      </section>

      {/* --- QUOTE SECTION --- */}
      <section className="max-w-3xl mx-auto py-10 relative group">
        <div className="border border-[#ABB2BF] p-8 text-2xl text-white relative">
          <span className="absolute -top-4 left-4 bg-[#282C33] px-2 text-4xl text-[#ABB2BF]">“</span>
          I would love to change the world, but they won’t give me the source code.
          <span className="absolute -bottom-8 right-4 bg-[#282C33] px-2 text-4xl text-[#ABB2BF]">”</span>
        </div>
        <div className="border border-[#ABB2BF] border-t-0 p-4 text-xl text-white w-fit ml-auto">
          - Dr. Who
        </div>
      </section>

      {/* --- PROJECTS PREVIEW --- */}
      <section>
        <SectionHeader title="projects" link="#projects" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <ProjectCard
            title="Phrase"
            tags={['Python', 'Shell', 'SQLite']}
            desc="Phrase CLI Password Manager"
            links="http://github.com/0xRahim/phrase"
            banner="./images/phrase-banner.png"
          />
          <ProjectCard
            title="Argus"
            tags={['HTML', 'Javascript', 'Firebase']}
            desc="Detect OOB SSRF , BXX with ARGUS"
            links="http://github.com/0xRahim/argus"
            banner="./images/argus-banner.png"
          />
          <ProjectCard
            title="MOCHA"
            tags={['Electron', 'NextJs', 'Aria2']}
            desc="Torrent video organizer and streamer"
            links="http://github.com/0xRahim/mocha"
            banner="./images/mocha-image.png"
          />
        </div>
      </section>

      {/* --- SKILLS SECTION --- */}
      <section className="relative">
        <SectionHeader title="skills" />
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          {/* Decorative shapes on the left side */}
          <div className="hidden lg:block relative h-full">
            <Dots className="absolute top-0 left-0" />
            <div className="absolute top-20 right-10 w-16 h-16 border border-[#ABB2BF]" />
            <div className="absolute bottom-0 left-10 w-12 h-12 border border-[#C778DD]" />
          </div>

          <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-4">
            <SkillBox title="Languages" items={['Rust', 'Javascript', 'Python']} />
            <SkillBox title="Databases" items={['SQLite', 'PostgreSQL', 'Mongo']} />
            <SkillBox title="Security" items={['Web', 'Web3/Solidity', 'Android']} />
            <SkillBox title="Frameworks" items={['NextJs', 'Tauri', 'Electron', 'Flask', 'Express']} />
          </div>
        </div>
      </section>

      {/* --- ABOUT PREVIEW --- */}
      <section id="about">
        <SectionHeader title="about-me" />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-[#ABB2BF]">
              Hello — I'm <span className="text-white font-medium">Rahim (0xRahim)</span>.
            </p>

            <p className="text-[#ABB2BF]">
              I'm a developer and security researcher who builds robust, accessible
              interfaces and performs pragmatic security assessments of Android, web, and desktop
              applications. I began focused security research in 2024 and regularly participate in
              bug bounty programs targeting mature, production systems.
            </p>

            <p className="text-[#ABB2BF]">
              I audit client-side logic, review APIs, and hunt for practical vulnerabilities in OAuth flows, mobile apps, and smart contracts — balancing production engineering with vulnerability research.
            </p>

            <div className="flex flex-wrap gap-2">
              {[
                "Rust",
                "Javascript",
                "Python",
                "Next.js",
                "TypeScript",
                "Android (Java)",
                "Burp Suite",
                "OAuth",
              ].map((skill) => (
                <span
                  key={skill}
                  className="text-xs border border-[#C778DD] px-2 py-1 rounded-md text-white"
                >
                  {skill}
                </span>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-block border border-[#C778DD] px-4 py-2 text-white hover:bg-[#C778DD]/10 transition-colors"
            >
              Read more {"->"}
            </Link>
          </div>

          <div className="relative flex justify-center">
            <img
              src="./images/about-preview.png"
              alt="Rahim (0xRahim) portrait"
              className="w-72 border-b border-[#C778DD]"
            />

            <Dots className="absolute top-10 right-0" />
          </div>
        </div>
      </section>

      {/* --- CONTACTS PREVIEW --- */}
      <section>
        <SectionHeader title="contacts" />
        <div className="grid lg:grid-cols-2 gap-12">
          <p className="text-[#ABB2BF]">
            I’m open to collaboration, security research discussions, and development work. If you
            have a project, an idea, or a potential vulnerability to discuss — feel free to reach
            out.
          </p>
          <div className="border border-[#ABB2BF] p-4 space-y-4 h-fit w-full max-w-sm ml-auto">
            <h3 className="text-white font-semibold">Message me here</h3>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-[#C778DD]">Discord</span>
              <a href="https://discordapp.com/users/911886821208752148"><span>0xRahim</span></a>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-[#C778DD]">Email</span>
              <a href="mailto:rahimudiin18@gmail.com"><span>rahimudiin18@gmail.com</span></a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}