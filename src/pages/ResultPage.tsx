import { motion } from 'framer-motion';
import {
  Sparkles,
  RefreshCw,
  Share2,
  MessageCircle,
  Check,
  AlertCircle,
  Sun,
  Cloud,
  Leaf,
  Snowflake,
} from 'lucide-react';
import { SkinType } from '../types';

interface ResultPageProps {
  result: SkinType;
  onRestart: () => void;
}

export default function ResultPage({ result, onRestart }: ResultPageProps) {
  const handleLINEConsult = () => {
    // LINE公式アカウントへのリンク（実際のLINE IDに置き換えてください）
    window.open('https://line.me/R/ti/p/@example', '_blank');
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: '肌タイプ診断結果',
          text: `私の肌タイプは「${result.nameJa}」でした！`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      // フォールバック: クリップボードにコピー
      navigator.clipboard.writeText(window.location.href);
      alert('URLをコピーしました！');
    }
  };

  const seasonIcons = {
    spring: Leaf,
    summer: Sun,
    autumn: Cloud,
    winter: Snowflake,
  };

  const currentSeason = getCurrentSeason();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen p-4 py-12"
    >
      <div className="max-w-4xl mx-auto">
        {/* Result Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-sakura-300 to-sakura-500 rounded-full mb-6">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-sakura-600 to-sakura-400 bg-clip-text text-transparent">
            {result.nameJa}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {result.description}
          </p>
        </motion.div>

        {/* Characteristics */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="card mb-8"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Check className="w-6 h-6 text-sakura-500" />
            お肌の特徴
          </h3>
          <ul className="space-y-3">
            {result.characteristics.map((char, index) => (
              <motion.li
                key={index}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="flex items-start gap-3"
              >
                <div className="w-2 h-2 bg-sakura-400 rounded-full mt-2 flex-shrink-0" />
                <span className="text-gray-700">{char}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Recommended Routine */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="card mb-8"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-6">
            おすすめのスキンケアルーチン
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-sakura-600 mb-3 flex items-center gap-2">
                <Sun className="w-5 h-5" />
                朝のケア
              </h4>
              <ol className="space-y-2">
                {result.recommendedRoutine.morning.map((step, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700 text-sm">
                    <span className="text-sakura-500 font-semibold min-w-[1.5rem]">
                      {index + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h4 className="font-semibold text-sakura-600 mb-3 flex items-center gap-2">
                <Cloud className="w-5 h-5" />
                夜のケア
              </h4>
              <ol className="space-y-2">
                {result.recommendedRoutine.evening.map((step, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700 text-sm">
                    <span className="text-sakura-500 font-semibold min-w-[1.5rem]">
                      {index + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </motion.div>

        {/* Recommended Products */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="card mb-8"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-6">
            おすすめの製品
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {result.products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="bg-gradient-to-br from-sakura-50 to-white p-4 rounded-soft border border-sakura-100"
              >
                <div className="text-xs text-sakura-600 font-medium mb-1">
                  {product.category}
                </div>
                <div className="font-bold text-gray-800 mb-1">
                  {product.brand}
                </div>
                <div className="text-sm text-gray-700 mb-2">{product.name}</div>
                <div className="text-xs text-gray-600">{product.description}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Seasonal Tip */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="card mb-8 bg-gradient-to-br from-lavender-50 to-white border border-lavender-100"
        >
          <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
            {(() => {
              const Icon = seasonIcons[currentSeason as keyof typeof seasonIcons];
              return <Icon className="w-5 h-5 text-sakura-500" />;
            })()}
            今の季節のアドバイス
          </h3>
          <p className="text-gray-700 leading-relaxed">
            {result.seasonalTips[currentSeason as keyof typeof result.seasonalTips]}
          </p>
        </motion.div>

        {/* Precautions */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="card mb-8"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <AlertCircle className="w-6 h-6 text-sakura-500" />
            注意事項
          </h3>
          <ul className="space-y-2">
            {result.precautions.map((precaution, index) => (
              <li key={index} className="flex items-start gap-3 text-gray-700">
                <div className="w-2 h-2 bg-sakura-400 rounded-full mt-2 flex-shrink-0" />
                <span>{precaution}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* LINE Consultation Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="mb-8"
        >
          <button
            onClick={handleLINEConsult}
            className="w-full bg-[#00B900] hover:bg-[#00A000] text-white font-bold py-4 px-8 rounded-soft shadow-soft hover:shadow-softer transition-all duration-300 flex items-center justify-center gap-3 text-lg"
          >
            <MessageCircle className="w-6 h-6" />
            LINEで美容相談
          </button>
          <p className="text-center text-sm text-gray-500 mt-3">
            専門家があなたの肌の悩みにお答えします
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <button
            onClick={handleShare}
            className="btn-secondary flex-1 inline-flex items-center justify-center gap-2"
          >
            <Share2 className="w-5 h-5" />
            結果をシェア
          </button>
          <button
            onClick={onRestart}
            className="btn-secondary flex-1 inline-flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-5 h-5" />
            もう一度診断する
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}

function getCurrentSeason(): string {
  const month = new Date().getMonth() + 1;
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 8) return 'summer';
  if (month >= 9 && month <= 11) return 'autumn';
  return 'winter';
}
