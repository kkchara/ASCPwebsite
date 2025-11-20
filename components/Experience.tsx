
import React from 'react';
import { Experience as ExperienceType } from '../types';
import { Flag, Zap, Activity } from 'lucide-react';

const experiences: ExperienceType[] = [
  {
    id: '3',
    role: '科技临界点 (Now)',
    company: '启动阶段',
    period: '2025',
    description: 'AI 与自动化技术达到临界值 (ATPI 达标)。发布《全产党宣言》，建立国家技术收购与整合委员会 (NTIC)，确立“尊严线”标准。'
  },
  {
    id: '2',
    role: '社会转型期 (Transition)',
    company: '执行阶段',
    period: '2026 - 2030',
    description: '启动《国家基础产业收购法案》。发行转型补偿债券，分阶段完成第一与第二产业的国有化与自动化改造。建立国家公链，测试全民分红机制。'
  },
  {
    id: '1',
    role: '股东纪元 (Future)',
    company: '愿景阶段',
    period: '2030s',
    description: '全民持股体系全面运行。劳动不再是生存的必要条件，而是个人价值实现的途径。人类将从重复性劳动中解放，投身于艺术、科研与星际探索。'
  }
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-slate-900/30 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">文明进程路线图</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-slate-800"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={exp.id} className={`relative flex flex-col md:flex-row items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Icon Node */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 border-2 border-cyan-500 z-10">
                    <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
                </div>

                {/* Content Card */}
                <div className={`ml-20 md:ml-0 w-full md:w-[calc(50%-2rem)] glass-panel p-6 rounded-xl border-l-4 border-cyan-500 hover:bg-slate-800/60 transition-colors`}>
                  <div className="flex items-center mb-2 text-cyan-400">
                    <Activity className="w-4 h-4 mr-2" />
                    <span className="text-sm font-mono font-bold">{exp.period}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                  <h4 className="text-lg text-slate-400 mb-3">{exp.company}</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;