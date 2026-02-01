# 肌タイプ診断 Web Application

日本女性（20-40代）を対象とした、インタラクティブな肌診断テストアプリケーションです。

## 🌸 特徴

- **12の質問**で肌タイプを診断
- **6種類の肌タイプ**結果
- 日本のブランド製品推奨
- LINE相談機能
- レスポンシブデザイン
- 診断結果の保存機能

## 🚀 技術スタック

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React Icons

## 📦 インストール

```bash
npm install
```

## 🛠️ 開発

```bash
npm run dev
```

## 🏗️ ビルド

```bash
npm run build
```

## 📱 肌タイプ

1. **乾燥敏感型** - 乾燥しやすく、刺激に敏感な肌
2. **脂性トラブル型** - 皮脂分泌が活発で、毛穴やニキビが気になる肌
3. **混合バランス型** - Tゾーンはテカリ、Uゾーンは乾燥する混合肌
4. **エイジングケア型** - シワやたるみが気になる肌
5. **透明ツヤ型** - 健やかで、より透明感を目指す肌
6. **鎮静保湿型** - 環境変化で揺らぎやすい肌

## 🌐 デプロイ

Cloudflare Pagesへのデプロイを推奨します。

```bash
npm run build
# distフォルダをCloudflare Pagesにアップロード
```

## 📝 カスタマイズ

### LINE公式アカウントの設定

`src/pages/ResultPage.tsx`の`handleLINEConsult`関数内のLINE IDを変更してください：

```typescript
window.open('https://line.me/R/ti/p/@YOUR_LINE_ID', '_blank');
```

## 📄 ライセンス

MIT
