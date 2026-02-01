import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface HomePageProps {
  onStart: () => void;
}

export default function HomePage({ onStart }: HomePageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <div className="max-w-2xl w-full text-center">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-sakura-300 to-sakura-400 rounded-full mb-6 overflow-hidden">
            <img
              src="/picture/다나쌤숙제4937a30db4774a25a3489621a6cbdb9b_PicCopilot_656ba.png"
              alt="Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-sakura-600 to-sakura-400 bg-clip-text text-transparent">
            あなたの肌タイプを診断
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-2">
            12の質問であなたに最適なスキンケアを見つけましょう
          </p>
          <p className="text-sm md:text-base text-gray-500">
            診断結果に基づいておすすめの製品をご紹介します
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="card max-w-md mx-auto mb-8"
        >
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold text-sakura-600 mb-1">12</div>
              <div className="text-xs text-gray-500">質問</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-sakura-600 mb-1">6</div>
              <div className="text-xs text-gray-500">肌タイプ</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-sakura-600 mb-1">2分</div>
              <div className="text-xs text-gray-500">所要時間</div>
            </div>
          </div>
        </motion.div>

        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          onClick={onStart}
          className="btn-primary inline-flex items-center gap-2 text-lg"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          診断をはじめる
          <ArrowRight className="w-5 h-5" />
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 text-sm text-gray-400"
        >
          診断結果は保存され、いつでも見返すことができます
        </motion.p>
      </div>
    </motion.div>
  );
}
