import React from 'react';
import { HeartHandshake, Cpu, Scale, Globe } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: HeartHandshake,
      title: '尊严线保障',
      desc: '确保每位国民拥有独立现代化居所、营养均衡食物及终身免费的教育与医疗。'
    },
    {
      icon: Cpu,
      title: '科技临界点',
      desc: '以自动化临界点指数 (ATPI) 为唯一科学指标，不贸然启动社会转型。'
    },
    {
      icon: Scale,
      title: '国民红利',
      desc: '国有自动化体系的所有净盈余，作为“国民红利”定期平均发放给每一位国民。'
    },
    {
      icon: Globe,
      title: '数字主权',
      desc: '每位公民拥有生物学身份认证私钥 (BIK)，参与链上直接民主与分红接收。'
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">时代的终结与新纪元</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
            两百年来，人类被困在“为生存而劳动”的循环中。
            然而，科技之光已至。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative glass-panel p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-white mb-4">告别打工时代</h3>
              <p className="text-slate-300 leading-relaxed mb-6 font-light text-lg">
                我们站在人类历史上最伟大的转折点前。人工智能与自动化正在从根本上终结劳动力的稀缺性。
                <span className="text-cyan-400 font-semibold">全产党</span> 应时代召唤而生。
              </p>
              <p className="text-slate-300 leading-relaxed font-light text-lg">
                我们的使命是建立一个 <span className="text-purple-400 font-semibold">数字主权社会</span>。
                在此社会中，“生存是权利，生活是自由”。每一个公民出生即获得“特权股”，不可转让，去世收回。
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="p-6 rounded-xl bg-slate-800/40 border border-slate-700 hover:border-cyan-500/50 transition-colors duration-300 group">
                <feature.icon className="h-8 w-8 text-cyan-500 mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;