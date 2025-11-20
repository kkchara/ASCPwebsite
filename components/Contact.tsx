
import React, { useState } from 'react';
import { Fingerprint, Link, Users, Globe, Radio, ArrowRight, CheckCircle } from 'lucide-react';
import { SocialLink } from '../types';

const socialLinks: SocialLink[] = [
  { platform: 'Public Chain', url: '#', icon: Link },
  { platform: 'Forum', url: '#', icon: Users },
  { platform: 'Global', url: '#', icon: Globe },
  { platform: 'Signal', url: '#', icon: Radio },
];

const Contact: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setEmail('');
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <footer id="contact" className="pt-20 pb-8 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-cyan-500/5 filter blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <div className="mb-8 animate-pulse-slow">
           <Fingerprint className="w-20 h-20 text-cyan-500 mx-auto mb-4 opacity-80" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">加入数字主权公链</h2>
        <p className="text-slate-400 mb-10 max-w-lg mx-auto leading-relaxed">
          你的 BIK 密钥即是你的选票与分红凭证。
          <br/>
          输入邮箱，立即申请生成您的生物学身份认证私钥。
        </p>

        {/* Join Form */}
        <div className="max-w-md mx-auto mb-16">
          <form onSubmit={handleSubmit} className="relative">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-200"></div>
              <div className="relative flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="输入您的电子邮箱地址..."
                  disabled={submitted}
                  className="block w-full py-4 px-6 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  required
                />
                <button
                  type="submit"
                  disabled={submitted}
                  className={`absolute right-2 top-2 bottom-2 px-6 rounded-md font-medium transition-all flex items-center ${
                    submitted 
                      ? 'bg-green-500 text-white' 
                      : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-500/20'
                  }`}
                >
                  {submitted ? (
                    <>
                      <CheckCircle className="w-5 h-5 mr-2" />
                      已加入
                    </>
                  ) : (
                    <>
                      生成私钥
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </button>
              </div>
            </div>
            {submitted && (
               <p className="absolute -bottom-8 left-0 right-0 text-green-400 text-sm animate-fade-in-up">
                  欢迎加入全产党。身份验证链接已发送至您的邮箱。
               </p>
            )}
          </form>
        </div>

        <div className="flex justify-center gap-6 mb-12">
          {socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              className="p-4 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <link.icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </a>
          ))}
        </div>

        <div className="flex flex-col items-center justify-center text-slate-600 text-sm">
          <p className="flex items-center mb-2">
            Powered by National Public Chain (NPC) & Artificial General Intelligence
          </p>
          <p>
            © 2025 全民持股生产党. 核心代码已开源.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
