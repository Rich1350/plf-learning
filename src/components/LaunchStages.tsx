import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquarePlus, Film, ShoppingCart, Award, Target } from 'lucide-react';

const stages = [
  {
    id: 'stage1',
    title: '一、预售造势',
    subtitle: 'Pre-Pre-Launch',
    icon: <MessageSquarePlus className="w-8 h-8" />,
    description: '整个发售流程中悄无声息的火种阶段，也是最容易被忽略但极其关键的一环。',
    aim: [
      '在不留销售痕迹的前提下，调动潜在客户的积极性并激发他们的好奇心',
      '摸底测试市场，收集反对意见和真实需求进行微调',
      '邀请客户参与共同创造，触发“拥有感”'
    ],
    steps: [
      '发送简短的“声明及求助”邮件',
      '抛出黄金提问：关于[你的主题]，你们心目中最大的两个疑问是什么？',
      '梳理反馈，提取原话作为后期文案',
      '利用社交媒体（投票、幕后故事）互动造势'
    ]
  },
  {
    id: 'stage2',
    title: '二、预售序列',
    subtitle: 'Pre-Launch',
    icon: <Film className="w-8 h-8" />,
    description: '发售序列的核心与灵魂！用极其丰富的高质量内容来渲染市场。',
    aim: [
      '实现从“快来买”到“我要买”的心理反转',
      '通过免费给予巨大价值，触发客户互惠心理、权威感和信任感'
    ],
    steps: [
      '第1段视频 (为什么/机遇)：扣人心弦，展示可能性，建立权威。',
      '第2段视频 (做什么/转变)：侧重教学，提供实用技巧，解答反对意见，展示案例。',
      '第3段视频 (如何做/所有权)：描绘拥有后的愿景，末尾自然软着陆并释放“稀缺性”信号，引流至发售邮件。'
    ]
  },
  {
    id: 'stage3',
    title: '三、开通购物车',
    subtitle: 'Open Cart',
    icon: <ShoppingCart className="w-8 h-8" />,
    description: '真正把产品或服务推向世界，开始接收订单。客户参与和转化是重中之重。',
    aim: [
      '引导客户为自己的未来买单',
      '利用稀缺性与社会认同感，战胜客户的拖延症'
    ],
    steps: [
      '发售首日：发两封邮件，开售邮件（直奔主题）和4小时后通知运转正常的邮件。',
      '发售中期（第2-3天）：发社会认同邮件，解答常见疑虑，分享买家成功案例，甚至开直播。',
      '发售末期：引入真实稀缺性（涨价/取消赠品/彻底下架）。',
      '最后一天的抢购：连发3封催单邮件（清晨、结束前6-8小时、2-3小时），掀起狂潮。'
    ]
  },
  {
    id: 'stage4',
    title: '四、发售跟进',
    subtitle: 'Post-Launch',
    icon: <Award className="w-8 h-8" />,
    description: '发售结束是长线经营业务和建立品牌形象的新开始，不是终点。',
    aim: [
      '给新客户创造超预期体验，转化为狂热粉丝',
      '与未购买产品的潜在客户保持联系，为下次打基础'
    ],
    steps: [
      '对买家超额交付：兑现承诺，在购物车关闭后提供未曾提及的“额外奖励（小惊喜）”。',
      '顶级客户服务：解决退换货及上手问题。',
      '对未购买者持续培育：在发售结束后继续提供有价值的内容，让他们期待下一次发售。'
    ]
  }
];

export default function LaunchStages() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section id="stages" className="w-full py-24 bg-brand-dark overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4"><span className="text-brand-purple">四大发售</span>核心阶段</h2>
          <p className="text-xl text-gray-400">循序渐进地建立信任、激发渴望，最后彻底引爆。</p>
        </div>

        {/* Desktop Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {stages.map((stage, index) => (
            <button
              key={stage.id}
              onClick={() => setActiveStage(index)}
              className={`p-6 rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-300 border ${
                activeStage === index
                  ? 'bg-brand-purple border-brand-purple text-white shadow-[0_0_30px_rgba(124,58,237,0.4)] transform -translate-y-2'
                  : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <div className="mb-4">{stage.icon}</div>
              <h3 className="text-xl font-bold">{stage.title}</h3>
              <p className="text-sm opacity-80 mt-1">{stage.subtitle}</p>
            </button>
          ))}
        </div>

        {/* Stage Presentation - Detailed View */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-800/50 border border-gray-700 rounded-3xl p-8 md:p-12 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 text-brand-gold">
                {stages[activeStage].icon}
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
                <div>
                  <h3 className="text-4xl font-bold text-white mb-2">{stages[activeStage].title}</h3>
                  <p className="text-xl text-brand-purple mb-6">{stages[activeStage].subtitle}</p>
                  <p className="text-gray-300 text-lg leading-relaxed mb-8">
                    {stages[activeStage].description}
                  </p>

                  <h4 className="text-brand-gold font-bold text-lg mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    核心目的
                  </h4>
                  <ul className="space-y-3 mb-8">
                    {stages[activeStage].aim.map((item, i) => (
                      <li key={i} className="flex items-start text-gray-300">
                        <span className="text-brand-purple mr-2 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gray-900 rounded-2xl p-6 md:p-8 border border-gray-800 shadow-inner">
                  <h4 className="text-brand-gold font-bold text-lg mb-6 border-b border-gray-800 pb-4">
                    具体操作步骤指导
                  </h4>
                  <ol className="space-y-6">
                    {stages[activeStage].steps.map((step, i) => (
                      <li key={i} className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-purple/20 text-brand-purple flex items-center justify-center font-bold">
                          {i + 1}
                        </div>
                        <p className="text-gray-300 pt-1 leading-relaxed">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
