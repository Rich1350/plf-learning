import Hero from './components/Hero';
import CoreConcepts from './components/CoreConcepts';
import LaunchStages from './components/LaunchStages';

function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-purple selection:text-white pb-10 font-sans">
      <Hero />
      <CoreConcepts />
      <LaunchStages />

      {/* Footer */}
      <footer className="w-full bg-gray-950 py-12 border-t border-gray-900 mt-12 text-center">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-gray-500 mb-4 text-sm font-medium tracking-wide text-glow">
            —— 基于《浪潮式发售》（Product Launch Formula）核心理念提取构建 ——
          </p>
          <div className="flex justify-center gap-6 text-gray-600 mb-6">
            <span className="hover:text-brand-purple transition-all cursor-pointer">破局思维</span>
            <span className="hover:text-brand-purple transition-all cursor-pointer">发售战术</span>
            <span className="hover:text-brand-purple transition-all cursor-pointer">资产建立</span>
            <span className="hover:text-brand-purple transition-all cursor-pointer">人生经营</span>
          </div>
          <p className="text-gray-600 text-xs mt-8">
            © {new Date().getFullYear()} 富老板实战特训营 | 仅供学习参考
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
