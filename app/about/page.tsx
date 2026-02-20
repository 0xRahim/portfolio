
import SectionHeader from '@/components/SectionHeader';

export default function About() {
  const facts = [
    "I hunt bugs like digital prey.",
    "OAuth flows fear my curiosity.",
    "Android apps aren’t safe around me.",
    "I break smart contracts for sport.",
    "Golang APIs get audited deeply.",
    "I build tools to hack smarter.",
    "Research mode is my default state."
  ];

  return (
    <div className="space-y-16">
      <SectionHeader title="about-me" type="page" />

      <div className="grid lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <p>Hello, i'm 0xRahim!</p>
          <p className="text-[#ABB2BF]">
            I'm a developer and security researcher who builds robust, accessible interfaces and performs pragmatic security assessments of Android, web, and desktop applications. I began focused security research in 2024 and regularly participate in bug bounty programs targeting mature, production systems.
          </p>
          <p className="text-[#ABB2BF]">
          I audit client-side logic, review APIs, and hunt for practical vulnerabilities in OAuth flows, mobile apps, and smart contracts — balancing production engineering with vulnerability research.
          </p>
        </div>
        <div className="relative">
          <img src="/about-hero.png" className="w-64 mx-auto grayscale" />
        </div>
      </div>

      <div className="space-y-8">
        <h3 className="text-2xl text-white font-medium">
          <span className="text-[#C778DD]">#</span>my-fun-facts
        </h3>
        <div className="flex flex-wrap gap-4">
          {facts.map(fact => (
            <div key={fact} className="border border-[#ABB2BF] p-2 text-[#ABB2BF] text-sm">
              {fact}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}