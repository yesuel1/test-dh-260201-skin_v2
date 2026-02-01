import { Answer, SkinType } from '../types';
import { questions } from '../data/questions';
import { skinTypes } from '../data/skinTypes';

export function calculateResult(answers: Answer[]): SkinType {
  // スコアを初期化
  const scores: { [key: string]: number } = {
    dry_sensitive: 0,
    oily_trouble: 0,
    combination: 0,
    aging_care: 0,
    clear_glow: 0,
    calm_hydration: 0,
  };

  // 各回答のスコアを合計
  answers.forEach((answer) => {
    const question = questions.find((q) => q.id === answer.questionId);
    if (!question) return;

    const option = question.options.find((opt) => opt.id === answer.optionId);
    if (!option) return;

    // オプションのスコアを加算
    Object.keys(option.scores).forEach((skinTypeId) => {
      scores[skinTypeId] += option.scores[skinTypeId];
    });
  });

  // 最高スコアの肌タイプを見つける
  let maxScore = 0;
  let resultId = 'clear_glow'; // デフォルト

  Object.keys(scores).forEach((skinTypeId) => {
    if (scores[skinTypeId] > maxScore) {
      maxScore = scores[skinTypeId];
      resultId = skinTypeId;
    }
  });

  // 結果の肌タイプを返す
  const result = skinTypes.find((type) => type.id === resultId);
  return result || skinTypes[4]; // デフォルトで透明ツヤ型を返す
}
