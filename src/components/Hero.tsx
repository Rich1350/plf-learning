import { motion } from 'framer-motion';
import { Rocket, Target, Users, TrendingUp } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-brand-dark">
      {/* Background shapes */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-purple/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-purple/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-block px-4 py-1 mb-6 rounded-full border border-brand-purple/50 bg-brand-purple/10 text-brand-purple font-medium tracking-wide text-sm"
        >
          富老板实战特训营
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
        >
          <span className="text-glow">浪潮式发售</span>
          <br/>
          <span className="text-3xl md:text-5xl text-gray-300 font-light mt-4 block">
            让你卖什么都秒杀的发售公式
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl text-center"
        >
          告别传统大声叫卖的“希望营销法”。用好莱坞电影般的悬念与价值叠加，将一次产品上线变成一场万众瞩目的重大活动。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a href="#stages" className="px-8 py-4 rounded-lg bg-brand-gold text-black font-bold text-lg hover:bg-yellow-400 transition-all shadow-[0_0_20px_rgba(255,215,0,0.4)] flex items-center justify-center gap-2">
            <Rocket className="w-5 h-5" />
            立即探索完整的发售流程
          </a>
        </motion.div>
        
        {/* Features Row */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left w-full max-w-3xl"
        >
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="w-12 h-12 rounded-full bg-brand-purple/20 flex items-center justify-center mb-4 text-brand-purple">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">建立信任</h3>
            <p className="text-gray-400 text-sm">提供巨大价值，将“快来买”变成客户主动说“我要买”。</p>
          </div>
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="w-12 h-12 rounded-full bg-brand-purple/20 flex items-center justify-center mb-4 text-brand-purple">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">激发渴望</h3>
            <p className="text-gray-400 text-sm">像连载大片一样，通过预售内容一层层叠加客户的好奇心。</p>
          </div>
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="w-12 h-12 rounded-full bg-brand-purple/20 flex items-center justify-center mb-4 text-brand-purple">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">引爆销售</h3>
            <p className="text-gray-400 text-sm">巧妙利用社会认同与稀缺性，形成最后时刻的抢购狂潮。</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
