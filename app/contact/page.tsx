'use client';
import { useState } from 'react';
import { Mail, Disc as Discord } from 'lucide-react';

export default function ContactPage() {
  // Initialize state with empty strings to prevent the "uncontrolled to controlled" warning
  const [form, setForm] = useState({ 
    name: '', 
    email: '', 
    title: '', 
    message: '' 
  });

  // Centralized handler for all input types
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const recipient = "rahimudiin18@gmail.com";
    const subject = encodeURIComponent(`[Contact Form] ${form.title}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\n` +
      `Email: ${form.email}\n\n` +
      `Message:\n${form.message}`
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <header>
        <h1 className="text-4xl font-bold text-white mb-2">
          <span className="text-[#C778DD]">/</span>contacts
        </h1>
        <p className="text-[#ABB2BF]">Who am I?</p>
      </header>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Info Sidebar */}
        <div className="space-y-6">
          <p className="text-[#ABB2BF]">
            I’m interested in freelance opportunities. However, if you have
            other request or question, don’t hesitate to contact me.
          </p>

          <div className="border border-[#ABB2BF] p-4 inline-block space-y-4">
            <h3 className="text-white font-bold font-mono">Message me here</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-sm">
                <Discord size={18} className="text-[#C778DD]" />
                <a 
                  href="https://discordapp.com/users/911886821208752148" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-[#ABB2BF] hover:text-white transition-colors font-mono"
                >            
                  0xRahim#1234
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail size={18} className="text-[#C778DD]" />
                <a 
                  href="mailto:rahimudiin18@gmail.com" 
                  className="text-[#ABB2BF] hover:text-white transition-colors font-mono"
                >
                  rahimudiin18@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="bg-[#282C33] border border-[#ABB2BF]/20 p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              className="bg-transparent border border-[#ABB2BF] p-2 outline-none focus:border-[#C778DD] text-white placeholder:text-[#ABB2BF] transition-all"
              placeholder="Name"
            />
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="bg-transparent border border-[#ABB2BF] p-2 outline-none focus:border-[#C778DD] text-white placeholder:text-[#ABB2BF] transition-all"
              placeholder="Email"
            />
          </div>
          <input
            required
            name="title"
            value={form.title}
            onChange={handleChange}
            className="w-full bg-transparent border border-[#ABB2BF] p-2 outline-none focus:border-[#C778DD] text-white placeholder:text-[#ABB2BF] transition-all"
            placeholder="Subject / Title"
          />
          <textarea
            required
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            className="w-full bg-transparent border border-[#ABB2BF] p-2 outline-none focus:border-[#C778DD] text-white placeholder:text-[#ABB2BF] transition-all resize-none"
            placeholder="Message"
          />
          <button 
            type="submit" 
            className="border border-[#C778DD] px-8 py-2 hover:bg-[#C778DD]/10 transition-colors text-white font-mono active:scale-95"
          >
            Send !!
          </button>
        </form>
      </div>
    </div>
  );
}