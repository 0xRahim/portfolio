import type { Metadata } from "next";
import { Fira_Code } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Github, Twitter, Disc as Discord } from "lucide-react";

// Importing the Fira Code font to match the terminal/hacker aesthetic
const firaCode = Fira_Code({ 
  subsets: ["latin"],
  weight: ["400", "500", "700"] 
});

export const metadata: Metadata = {
  title: "0xRahim | Security Researcher and Developer",
  description: "Portfolio of Rahim, a self-taught security researcher and developer based in delhi, India.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${firaCode.className} bg-[#282C33] text-[#ABB2BF] min-h-screen flex flex-col`}>
        
        {/* --- LEFT SIDEBAR (Social Links & Line) --- */}
        <div className="fixed left-8 top-0 hidden lg:flex flex-col items-center gap-4 z-50">
          <div className="h-48 w-[1px] bg-[#ABB2BF]" />
          <Link href="https://github.com/0xRahim" target="_blank" className="hover:text-white transition-colors">
            <Github size={20} />
          </Link>
          <Link href="https://x.com/0xRahim_" target="_blank" className="hover:text-white transition-colors">
            <Twitter size={20} />
          </Link>
          <Link href="https://discordapp.com/users/911886821208752148" target="_blank" className="hover:text-white transition-colors">
            <Discord size={20} />
          </Link>
        </div>

        {/* --- NAVBAR --- */}
        <header className="sticky top-0 z-40 bg-[#282C33]/80 backdrop-blur-md">
          <nav className="mx-auto max-w-6xl px-4 py-8 flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 font-bold text-white hover:text-[#C778DD] transition-colors">
              <span className="text-[#C778DD]">{"<>"}</span> 0xRahim
            </Link>

            {/* Nav Links */}
            <div className="flex items-center gap-8 text-sm md:text-base">
              {[
                { name: 'home', href: '/' },
                { name: 'about-me', href: '/about' },
                { name: 'blog', href: '/blog' },
                { name: 'contact', href: '/contact' },
              ].map((link) => (
                <Link key={link.name} href={link.href} className="hover:text-white transition-colors">
                  <span className="text-[#C778DD]">#</span>{link.name}
                </Link>
              ))}
            </div>
          </nav>
        </header>

        {/* --- MAIN CONTENT --- */}
        <main className="flex-grow mx-auto max-w-6xl w-full px-4 pt-10 pb-20">
          {children}
        </main>

        {/* --- FOOTER --- */}
        <footer className="border-t border-[#ABB2BF]/20 py-12">
          <div className="mx-auto max-w-6xl px-4">
            <div className="flex flex-col md:flex-row justify-between items-start gap-8">
              <div>
                <div className="flex items-center gap-4 mb-4">
                   <Link href="/" className="text-white font-bold flex items-center gap-2">
                     <span className="text-[#C778DD]">{"<>"}</span> 0xRahim
                   </Link>
                   <a href="mailto:rahimudiin18@gmail.com"><span className="text-sm">rahimudiin18@gmail.com</span></a>
                </div>
                <p className="text-sm text-white">Security Researcher and  developer</p>
              </div>
              
              <div className="flex flex-col items-start md:items-end">
                <h3 className="text-white text-xl font-bold mb-4">Profiles</h3>
                <div className="flex gap-4">
                   <Link href="https://github.com/0xRahim" className="hover:text-white transition-colors"><Github size={20} /></Link>
                   <Link href="https://x.com/0xRahim_" className="hover:text-white transition-colors"><Twitter size={20} /></Link>
                   <Link href="https://discordapp.com/users/911886821208752148" className="hover:text-white transition-colors"><Discord size={20} /></Link>
                </div>
              </div>
            </div>
            
            <p className="text-center mt-12 text-sm text-[#ABB2BF]">
              © Copyright 2026. Made by 0xRahim
            </p>
          </div>
        </footer>

      </body>
    </html>
  );
}