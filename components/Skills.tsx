import React from 'react';
import { Skill } from '../types';

const skills: Skill[] = [
  { name: '尊严线生活保障覆盖率', level: 100, category: '核心指标' },
  { name: '基础产业自动化率', level: 98, category: '核心指标' },
  { name: '国民持股覆盖率', level: 100, category: '经济' },
  { name: '个人所得税率', level: 0, category: '经济' },
  { name: 'Tier 2 市场活力指数', level: 95, category: '经济' },
  { name: '链上决策透明度', level: 100, category: '政治' },
  { name: '公投参与便捷度', level: 90, category: '政治' },
  { name: 'QCB 货币流通速度', level: 85, category: '社会' },
  { name: '国家公链节点分布', level: 92, category: '社会' },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-slate-900/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">社会架构指标</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-400">基于 ATPI 指数与智能合约的实时治理监控</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {skills.map((skill) => (
            <div key={skill.name} className="group">
              <div className="flex justify-between mb-2">
                <span className="text-slate-200 font-medium flex items-center">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 mr-2 group-hover:animate-pulse"></span>
                  {skill.name}
                </span>
                <span className="text-cyan-400 font-mono text-sm">
                   {skill.level === 0 ? '0%' : (skill.level === 100 ? '100%' : `${skill.level}%`)}
                </span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 h-2.5 rounded-full relative"
                  style={{ width: `${skill.level === 0 ? 0 : skill.level}%` }}
                >
                   {skill.level > 0 && <div className="absolute top-0 right-0 bottom-0 w-full bg-white/20 animate-[shimmer_2s_infinite]"></div>}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 flex flex-wrap justify-center gap-4">
            {['ATPI指数', '智能合约法院', '生物学身份认证', '国家公链', 'QCB货币', '流动民主', '转型补偿债券'].map((tag) => (
                <span key={tag} className="px-4 py-2 rounded-full bg-slate-800 text-slate-400 border border-slate-700 text-sm hover:text-white hover:border-cyan-500 transition-colors cursor-default">
                    {tag}
                </span>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;