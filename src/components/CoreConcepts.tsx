import { motion } from 'framer-motion';
import { LineChart, BarChart2, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function CoreConcepts() {
  return (
    <section className="py-24 bg-gray-900 border-y border-gray-800 relative z-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            什么是浪潮式发售？
          </motion.h2>
          <p className="max-w-3xl mx-auto text-xl text-gray-400">
            摒弃“希望营销”，转而依靠一套颠覆性的心理战术和价值漏斗进行发售。
            把销售变成一场万众瞩目的节日。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-6 rounded-2xl bg-gray-800/80 border border-gray-700 hover:border-brand-purple transition-all duration-300"
          >
            <LineChart className="w-10 h-10 text-brand-purple mb-4" />
            <h3 className="text-xl font-bold text-white mb-3">W形成交曲线</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              首日和最后一天会贡献75%以上的销量。预售造势带来了首日爆发，最后24小时的真实稀缺性战术击碎了客户的拖延症。
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="p-6 rounded-2xl bg-gray-800/80 border border-gray-700 hover:border-brand-purple transition-all duration-300"
          >
            <ShieldCheck className="w-10 h-10 text-brand-purple mb-4" />
            <h3 className="text-xl font-bold text-white mb-3">极致权威与信任</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              在销售前，先提供巨大价值的预售内容。用时间和专业内容打造专家人设，使得后续成交水到渠成。
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="p-6 rounded-2xl bg-gray-800/80 border border-gray-700 hover:border-brand-purple transition-all duration-300"
          >
            <HeartHandshake className="w-10 h-10 text-brand-purple mb-4" />
            <h3 className="text-xl font-bold text-white mb-3">黄金互惠心理</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              预售免费给予巨额价值换取购买回馈。越不惜代价的超额交付，最后用户回报订单的可能性就越高。
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="p-6 rounded-2xl bg-gray-800/80 border border-gray-700 hover:border-brand-purple transition-all duration-300"
          >
            <BarChart2 className="w-10 h-10 text-brand-purple mb-4" />
            <h3 className="text-xl font-bold text-white mb-3">打破时间魔咒</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              互联网时代的赋能。富老板的终极追求：利用发售杠杆效应，打破传统时间换金钱的死循环。
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
