
import React, { useState } from 'react';
import { ArrowRight, Network, X, Maximize2, ChevronRight } from 'lucide-react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: '1',
    title: '三维股权体系',
    description: '混合经济模型基石，构建国民红利层与市场活力层双层架构。',
    details: [
      '第一层：国民红利层（基础保障）。国家持有第一、二产业生产资料，实行彻底国有化与自动化。',
      '运营原则：彻底的工业生产自动化，目标是成本最小化、效率最大化。',
      '分配机制：国有体系净盈余作为“国民红利”平分给每一位国民。',
      '第二层：市场活力层（私营竞争）。涵盖第三产业与高科技创新领域。',
      '强制员工持股：消除劳资对立，将劳动者转化为利益共同体，必须采用全员持股结构。'
    ],
    tags: ['经济纲领', '全民分红', '员工持股'],
    imageUrl: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=800',
    repoUrl: '#',
  },
  {
    id: '2',
    title: '链上直接民主',
    description: '基于区块链的政治体制，保障法条变动的透明度与全民参与权。',
    details: [
      '全民立法：涉及民生根本的法条变动须经链上发起征集、辩论和投票。',
      '流动民主机制：允许公民将投票权委托给专业代表，且随时可收回，平衡专业性与参与度。',
      '法律代码化：分配与权益保障法条代码化为智能合约，确保执行不可逆转。',
      '生物学身份锚定 (BIK)：每位公民拥有唯一的身份私钥，用于接收红利与投票，同时保障匿名交易隐私。'
    ],
    tags: ['政治体制', '智能合约', 'BIK身份'],
    imageUrl: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800',
    repoUrl: '#',
  },
  {
    id: '3',
    title: '国家公链与 QCB',
    description: '发行数字主权货币“全产币”，建立透明、不可篡改的财政体系。',
    details: [
      '货币形式：建立国家公链，发行“全产币 (QCB)”作为数字主权货币。',
      '分配透明：国民红利发放通过智能合约实时执行，接受全民公开验证。',
      '双轨制流通：支持合规加密货币流通，保留与实体货币的兑换机制。',
      '预算公开：所有国家机关预算作为独立核算项在公链公开，接受审计。'
    ],
    tags: ['货币政策', '区块链', '透明财政'],
    imageUrl: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&q=80&w=800',
    repoUrl: '#',
  },
  {
    id: '4',
    title: '税收与激励改革',
    description: '全面废除个人所得税，建立新型国家荣誉体系。',
    details: [
      '废除个税：全面废除个人所得税，减轻公民负担。',
      '价值提取税 (VET)：对市场层公司净利润征收单一、极低的税率。',
      '资源/土地使用税 (LRUT)：对占用稀缺资源和土地的私有主体征收，鼓励高效利用。',
      '全产功勋体系：给予顶尖医生、教师等基础服务人员 BIK 锚定的“国家荣誉称号”，享受最高社会礼遇。'
    ],
    tags: ['税收改革', '无所得税', '荣誉体系'],
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800',
    repoUrl: '#',
  },
  {
    id: '5',
    title: '智能合约法院 (CSCC)',
    description: '设立宪法智能合约法院，确保法律执行的绝对程序正义。',
    details: [
      '机构性质：全国性宪法法院，成员为非选举产生的法律代码专家。',
      '核心职能：裁决地方立法与《全产党宪法》之间的冲突。',
      '最终效力：其裁决具有最终司法效力，并将结果写入主链智能合约。',
      '代码即法律：致力于将人为裁量权降至最低，维护宪法代码的纯洁性。'
    ],
    tags: ['司法改革', '代码即法律', '程序正义'],
    imageUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800',
    repoUrl: '#',
  },
  {
    id: '6',
    title: '国有化过渡法案',
    description: '公平、平稳的社会转型方案，保障原资产所有者权益。',
    details: [
      '国家基础产业收购法案：分阶段、有补偿地进行基础产业国有化。',
      '转型补偿债券：国家公链发行专项债券，以公平市场价格补偿原资产所有者。',
      '分期支付：债券利息与本金分期支付，确保经济系统流动性稳定。',
      '平稳过渡：在达成 ATPI 临界点前，不进行强制性社会结构变更。'
    ],
    tags: ['转型政策', '公平补偿', '平稳过渡'],
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    repoUrl: '#',
  }
];

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">政策细则</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-green-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-400">点击卡片查看《全产党宣言》政策实施细节</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id} 
              onClick={() => setSelectedProject(project)}
              className="group relative rounded-xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 hover:-translate-y-1 cursor-pointer flex flex-col h-full"
            >
              
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden flex-shrink-0">
                <div className="absolute inset-0 bg-slate-900/60 group-hover:bg-slate-900/30 transition-all z-10"></div>
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="p-2 bg-black/50 backdrop-blur-sm rounded-full text-cyan-400 border border-cyan-500/30">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-slate-800 rounded-lg text-cyan-400">
                        <Network className="h-5 w-5" />
                    </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-4 leading-relaxed line-clamp-2">{project.description}</p>

                <div className="mt-auto">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-800 text-cyan-300 border border-slate-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center text-cyan-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                    查看详细条款 <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
            <a href="#manifesto" className="inline-flex items-center text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">
                阅读完整《全产党宣言》 <ArrowRight className="ml-1 w-4 h-4" />
            </a>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm transition-opacity" 
            onClick={() => setSelectedProject(null)}
          ></div>
          
          <div className="relative w-full max-w-2xl bg-slate-900 rounded-2xl shadow-2xl border border-cyan-500/30 overflow-hidden flex flex-col max-h-[90vh] animate-blob" style={{ animation: 'none' }}> {/* Reset blob animation, use custom entry if needed */}
            
            {/* Modal Header Image */}
            <div className="relative h-48 sm:h-64 flex-shrink-0">
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10"></div>
               <img 
                 src={selectedProject.imageUrl} 
                 alt={selectedProject.title} 
                 className="w-full h-full object-cover"
               />
               <button 
                 onClick={() => setSelectedProject(null)}
                 className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-red-500/80 rounded-full text-white transition-colors"
               >
                 <X className="w-6 h-6" />
               </button>
               <div className="absolute bottom-4 left-6 z-20">
                 <div className="flex gap-2 mb-2">
                    {selectedProject.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs rounded">
                            {tag}
                        </span>
                    ))}
                 </div>
                 <h3 className="text-3xl font-bold text-white text-glow">{selectedProject.title}</h3>
               </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 overflow-y-auto custom-scrollbar">
               <p className="text-lg text-slate-300 mb-6 font-light leading-relaxed border-l-2 border-cyan-500 pl-4">
                 {selectedProject.description}
               </p>
               
               <div className="space-y-4">
                 <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">政策实施细则</h4>
                 {selectedProject.details.map((detail, idx) => (
                   <div key={idx} className="flex items-start group">
                      <div className="flex-shrink-0 mt-1.5 w-2 h-2 rounded-full bg-cyan-500/50 group-hover:bg-cyan-400 transition-colors mr-4"></div>
                      <p className="text-slate-300 leading-7 group-hover:text-slate-200 transition-colors">
                        {detail}
                      </p>
                   </div>
                 ))}
               </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-slate-800 bg-slate-900/50 flex justify-between items-center">
                <span className="text-xs text-slate-500 font-mono">ID: ASCP-POLICY-{selectedProject.id.padStart(3, '0')}</span>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors font-medium text-sm"
                >
                  关闭窗口
                </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
