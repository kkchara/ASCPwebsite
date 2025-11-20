
import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Terminal } from 'lucide-react';

const Manifesto: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="manifesto" className="py-20 relative bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-cyan-500/10 rounded-xl mb-4">
            <Terminal className="w-8 h-8 text-cyan-400" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">《全产党宣言》</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-400 font-mono text-sm">
            Version 1.0 // 2025-11-20 // 官方发布
          </p>
        </div>

        <div className={`glass-panel rounded-2xl p-8 md:p-12 border border-slate-800 shadow-2xl relative overflow-hidden transition-all duration-700 ${isExpanded ? 'max-h-none' : 'max-h-[600px]'}`}>
            
            {!isExpanded && (
                <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-slate-950 via-slate-900/90 to-transparent z-20 flex items-end justify-center pb-8">
                    <button 
                        onClick={() => setIsExpanded(true)}
                        className="group flex items-center gap-2 px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-full font-medium transition-all shadow-lg shadow-cyan-500/25 z-30 cursor-pointer"
                    >
                        <BookOpen className="w-4 h-4" />
                        阅读完整宣言
                        <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
                    </button>
                </div>
            )}

            <article className="prose prose-invert prose-cyan max-w-none font-light leading-relaxed text-slate-300">
                
                <div className="mb-12 border-l-4 border-cyan-500 pl-6 py-2 bg-cyan-900/10 rounded-r-lg">
                  <h3 className="text-cyan-400 font-bold text-xl mb-2">核心口号</h3>
                  <p className="italic text-lg text-white">“生存是权利，生活是自由。”</p>
                  <p className="italic text-lg text-white">“机器劳动，全民分红；告别打工时代，迎接股东纪元。”</p>
                </div>

                <h3 className="text-2xl font-bold text-white mb-6 mt-8 flex items-center">
                  <span className="text-cyan-500 mr-2">0.</span> 引言：时代的终结与新纪元的开启
                </h3>
                <p className="mb-4">
                    公民们，朋友们！我们站在人类历史上最伟大的转折点前。两百年来，人类被困在“为生存而劳动”的循环中，社会被少数资本对多数劳动的控制所撕裂。然而，科技之光已至。人工智能与自动化，正在从根本上终结劳动力的稀缺性。
                </p>
                <p className="mb-6">
                    全民持股生产党（简称全产党）应时代召唤而生。我们拒绝虚假的乌托邦，也唾弃陈旧的剥削。我们的宣言，是建立一个以科技为基石、以公平为原则、以全民持股为架构的数字主权社会。
                </p>

                <h3 className="text-2xl font-bold text-white mb-6 mt-12 flex items-center">
                  <span className="text-cyan-500 mr-2">I.</span> 第一章：党之基石与行动前提
                </h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-cyan-200 mb-2">1.1 核心理念：尊严线的承诺</h4>
                    <p>本党承诺，在全产党的治理下，每一位国民都享有<strong>“尊严线及以上”</strong>的基本生活保障。这是每一位公民与生俱来的权利，不取决于其劳动付出。</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-400">
                      <li><strong className="text-slate-200">尊严线保障范围：</strong> 确保每位国民拥有独立现代化居所、营养均衡的食物、终身免费的基础教育和高质量的基础医疗服务。</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-cyan-200 mb-2">1.2 行动前提：科技临界点</h4>
                    <p>本党认知到，宏伟蓝图的实现必须建立在坚实的生产力基础上。</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-400">
                      <li><strong className="text-slate-200">唯一启动条件：</strong> 全产党承诺，在基础产业的生产力与自动化能力达到足以持续、稳定地支撑全体国民“尊严线及以上”的基本生活水平之前，本党不会贸然启动社会转型。</li>
                      <li><strong className="text-slate-200">执政前使命：</strong> 制定<strong>“自动化临界点指数（ATPI）”</strong>作为唯一的科学指标，并致力于推动 AI 算法、自动化技术与国家公链的研发和部署。</li>
                    </ul>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-6 mt-12 flex items-center">
                  <span className="text-cyan-500 mr-2">II.</span> 第二章：经济纲领——三维股权与市场结构
                </h3>
                <p className="mb-4">全产党将建立一个以“尊严线”为保障、以<strong>“三维股权体系”</strong>为架构的混合经济模型。</p>
                <div className="space-y-6">
                  <div>
                     <h4 className="text-lg font-semibold text-cyan-200 mb-2">2.1 第一层：国民红利层（基础保障）</h4>
                     <ul className="list-disc pl-5 space-y-1 text-slate-400">
                        <li><strong>所有权形式：</strong> 国家持有所有保障国民基本生活所需的第一产业和第二产业的生产资料，实行彻底国有化。</li>
                        <li><strong>运营原则：</strong> 彻底的工业生产自动化，目标是成本最小化、效率最大化。</li>
                        <li><strong>分配机制：</strong> 国有自动化体系的所有净盈余，将作为“国民红利”，通过国家公链，定期平均发放给每一位国民。每一个公民出生即获得“特权股”，不可转让，去世收回。</li>
                     </ul>
                  </div>
                  <div>
                     <h4 className="text-lg font-semibold text-cyan-200 mb-2">2.2 第二层：市场活力层（私营竞争）</h4>
                     <ul className="list-disc pl-5 space-y-1 text-slate-400">
                        <li><strong>涵盖范围：</strong> 第三产业、高端制造业、高科技创新等追求个性化和超额利润的领域。</li>
                        <li><strong>强制员工持股制：</strong> 市场层所有公司集体的运营模式，必须采用全体员工持股、全体员工分红的结构。此制度消除传统劳资对立，将劳动者转化为利益共同体。</li>
                     </ul>
                  </div>
                  <div>
                     <h4 className="text-lg font-semibold text-cyan-200 mb-2">2.3 产业吸纳与补偿</h4>
                     <p>设立<strong>国家技术收购与整合委员会（NTIC）</strong>，负责对市场层成熟且具备普及价值的新技术和产业高价收购，并入国民红利层，实现全体国民财富的持续增长。</p>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-6 mt-12 flex items-center">
                  <span className="text-cyan-500 mr-2">III.</span> 第三章：政治纲领——链上直接民主与全民立法
                </h3>
                <div className="space-y-6">
                    <div>
                        <h4 className="text-lg font-semibold text-cyan-200 mb-2">3.1 数字主权与身份锚定</h4>
                        <ul className="list-disc pl-5 space-y-1 text-slate-400">
                            <li><strong>公民身份锚定：</strong> 每个公民拥有一个<strong>“生物学身份认证私钥（BIK）”</strong>，此密钥与公民身份绑定。</li>
                            <li><strong>用途：</strong> BIK 专用于接收国民红利、参与全国性公投与立法。公民可拥有无限的匿名私钥进行日常交易，充分保障隐私。</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold text-cyan-200 mb-2">3.2 链上全民直接民主制度</h4>
                        <ul className="list-disc pl-5 space-y-1 text-slate-400">
                            <li><strong>全民立法：</strong> 所有涉及民生根本、公民权利与基础经济框架的法条变动，皆须从链上发起征集、辩论和投票。</li>
                            <li><strong>流动民主：</strong> 允许公民将复杂事务的投票权委托给信任的专业代表，随时可收回。</li>
                            <li><strong>法律的代码化：</strong> 所有涉及分配和权益保障的法条，将尽可能地被代码化为智能合约，以保障执行的透明度和不可逆转性。</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold text-cyan-200 mb-2">3.3 联邦链式治理结构：地方自治权</h4>
                        <p>地方政府享有除暴力机关外的立法、地方司法、人事调动等自治权，但必须持续接受“地区全民（链上）民主”的监督和授权。</p>
                    </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-6 mt-12 flex items-center">
                  <span className="text-cyan-500 mr-2">IV.</span> 第四章：技术与货币政策
                </h3>
                <div className="space-y-6">
                   <div>
                        <h4 className="text-lg font-semibold text-cyan-200 mb-2">4.1 国家公链与全产币（QCB）</h4>
                        <ul className="list-disc pl-5 space-y-1 text-slate-400">
                            <li><strong>货币形式：</strong> 建立国家公链，发行<strong>“全产币（QCB）”</strong>作为数字主权货币。</li>
                            <li><strong>分配透明：</strong> 国民红利的发放过程，将通过智能合约在公链上实时、永久记录，接受全体国民的公开验证。</li>
                            <li><strong>双轨制流通：</strong> 支持合规加密货币的流通，同时保留可与 QCB 随时兑换的实体货币。</li>
                        </ul>
                   </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-6 mt-12 flex items-center">
                  <span className="text-cyan-500 mr-2">V.</span> 第五章：政策细则与挑战应对
                </h3>
                <div className="space-y-6">
                    <div>
                        <h4 className="text-lg font-semibold text-cyan-200 mb-2">5.1 核心主权机关的治理</h4>
                        <p>国防、公安、外交等机关实行专业精英化与经费透明制。其预算和开支作为独立核算项在公链上公开，接受全民财务审计监督。</p>
                    </div>
                    <div>
                         <h4 className="text-lg font-semibold text-cyan-200 mb-2">5.2 基础服务人员的激励</h4>
                         <p>设立<strong>“全产功勋体系”</strong>。通过链上公投授予顶尖医生、教师等专业人士带有 BIK 锚定的“国家荣誉称号”，提供最高的社会尊重。</p>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold text-cyan-200 mb-2">5.3 市场层（Tier 2）的税收结构</h4>
                        <p><strong>全面废除个人所得税。</strong>国家财政主要依赖：</p>
                        <ul className="list-disc pl-5 space-y-1 text-slate-400">
                            <li><strong>价值提取税（VET）：</strong> 对市场层公司净利润征收单一、极低的税率。</li>
                            <li><strong>资源/土地使用税（LRUT）：</strong> 对私有企业和个人占用的稀缺资源和土地征收。</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold text-cyan-200 mb-2">5.4 转型期对策：国有化法案</h4>
                        <p>通过《国家基础产业收购法案》，以分阶段、有补偿的方式进行国有化。国家公链将发行“转型补偿债券”。</p>
                    </div>
                </div>

            </article>

            {isExpanded && (
                <div className="mt-12 text-center">
                    <button 
                        onClick={() => {
                            setIsExpanded(false);
                            document.getElementById('manifesto')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors"
                    >
                        <ChevronUp className="w-4 h-4" />
                        收起宣言
                    </button>
                </div>
            )}
        </div>
      </div>
    </section>
  );
};

export default Manifesto;
