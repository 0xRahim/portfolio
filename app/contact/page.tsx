'use client';
import { useState } from 'react';
import { Mail, Disc as Discord } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', title: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Sending message...", form);
    alert("Message sent! (Check console for payload)");
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">
          <span className="text-[#C778DD]">/</span>contacts
        </h1>
        <p>Who am I?</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <p>
            I’m interested in freelance opportunities. However, if you have 
            other request or question, don’t hesitate to contact me
          </p>
          
          <div className="border border-[#ABB2BF] p-4 inline-block space-y-4">
            <h3 className="text-white font-bold">Message me here</h3>
            <div className="flex items-center gap-3 text-sm">
              <Discord size={18} className="text-[#C778DD]" /> 
              <span>0xRahim#1234</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail size={18} className="text-[#C778DD]" /> 
              <span>rahimudiin18@gmail.com</span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="bg-[#282C33] border border-[#ABB2BF]/20 p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input 
              className="bg-transparent border border-[#ABB2BF] p-2 outline-none focus:border-[#C778DD]"
              placeholder="Name"
              onChange={(e) => setForm({...form, name: e.target.value})}
            />
            <input 
              className="bg-transparent border border-[#ABB2BF] p-2 outline-none focus:border-[#C778DD]"
              placeholder="Email"
              onChange={(e) => setForm({...form, email: e.target.value})}
            />
          </div>
          <input 
            className="w-full bg-transparent border border-[#ABB2BF] p-2 outline-none focus:border-[#C778DD]"
            placeholder="Title"
            onChange={(e) => setForm({...form, title: e.target.value})}
          />
          <textarea 
            rows={5}
            className="w-full bg-transparent border border-[#ABB2BF] p-2 outline-none focus:border-[#C778DD]"
            placeholder="Message"
            onChange={(e) => setForm({...form, message: e.target.value})}
          />
          <button type="submit" className="border border-[#C778DD] px-8 py-2 hover:bg-[#C778DD]/10 transition-colors text-white">
            Send
          </button>
        </form>
      </div>
    </div>
  );
}