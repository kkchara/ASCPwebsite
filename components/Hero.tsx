
import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown, Share2, Clock } from 'lucide-react';

const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const phrases = [
    "生存是权利，生活是自由",
    "告别打工时代，迎接股东纪元",
    "建立数字主权社会"
  ];
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showCursor, setShowCursor] = useState(true);
  const [timeString, setTimeString] = useState('');

  // Typing effect
  useEffect(() => {
    const typeSpeed = isDeleting ? 50 : 100;
    const currentFullText = phrases[phraseIndex];

    const typeInterval = setTimeout(() => {
      if (!isDeleting) {
        setText(currentFullText.slice(0, text.length + 1));
        if (text.length === currentFullText.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setText(currentFullText.slice(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
        }
      }
    }, typeSpeed);

    return () => clearTimeout(typeInterval);
  }, [text, isDeleting, phraseIndex]);

  // Cursor Blink
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  // Real-time Clock (UTC+8)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat('zh-CN', {
        timeZone: 'Asia/Shanghai', // UTC+8
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      setTimeString(formatter.format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center z-10">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-medium mb-8 animate-fade-in-up font-mono">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          UTC+8 {timeString}
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          全民持股<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">生产党</span>
        </h1>

        <div className="h-12 md:h-16 mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <p className="text-2xl md:text-4xl font-mono text-slate-300">
            {text}
            <span className={`${showCursor ? 'opacity-100' : 'opacity-0'} text-cyan-400`}>_</span>
          </p>
        </div>

        <p className="max-w-2xl text-lg text-slate-400 mb-10 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          机器劳动，全民分红。
          <br/>
          我们拒绝虚假的乌托邦，致力于建立以科技为基石、以公平为原则的自动化社会。
        </p>

        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <a 
            href="#manifesto" 
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-cyan-600 hover:bg-cyan-700 md:text-lg transition-all shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40"
          >
            阅读宣言 <Share2 className="ml-2 h-5 w-5" />
          </a>
          <a 
            href="#skills" 
            className="inline-flex items-center justify-center px-8 py-3 border border-slate-700 text-base font-medium rounded-lg text-slate-300 bg-slate-900/50 hover:bg-slate-800 md:text-lg transition-all backdrop-blur-sm"
          >
            查看架构 <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-500">
        <ChevronDown className="h-8 w-8" />
      </div>
    </section>
  );
};

export default Hero;